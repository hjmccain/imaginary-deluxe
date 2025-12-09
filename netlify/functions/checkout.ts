import { Handler } from "@netlify/functions";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "", {
  apiVersion: "2025-11-17.clover",
});

export const handler: Handler = async (event, context) => {
  // Only allow POST requests
  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      body: JSON.stringify({ error: "Method not allowed" }),
    };
  }

  try {
    const { lineItems } = JSON.parse(event.body || "{}");

    if (!lineItems || !Array.isArray(lineItems) || lineItems.length === 0) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: "No line items provided" }),
      };
    }

    // Convert product IDs to price IDs by fetching default prices
    const processedLineItems = await Promise.all(
      lineItems.map(async (item: { price: string; quantity: number }) => {
        // If it's already a price ID (starts with 'price_'), use it directly
        if (item.price.startsWith("price_")) {
          return item;
        }

        // Otherwise, assume it's a product ID (starts with 'prod_')
        // Retrieve the product and get its default price
        try {
          const product = await stripe.products.retrieve(item.price);

          if (!product.default_price) {
            throw new Error(
              `Product ${item.price} does not have a default price`
            );
          }

          // default_price can be a string ID or a Price object
          const priceId =
            typeof product.default_price === "string"
              ? product.default_price
              : product.default_price.id;

          return {
            price: priceId,
            quantity: item.quantity,
          };
        } catch (err) {
          throw new Error(
            `Failed to get price for product ${item.price}: ${
              err instanceof Error ? err.message : "Unknown error"
            }`
          );
        }
      })
    );

    // Create Stripe checkout session
    const session = await stripe.checkout.sessions.create({
      line_items: processedLineItems,
      shipping_options: [
        {
          shipping_rate_data: {
            type: "fixed_amount",
            fixed_amount: { amount: 0, currency: "usd" },
            display_name: "Free shipping",
          },
        },
      ],
      shipping_address_collection: {
        allowed_countries: ["US", "CA"],
      },
      mode: "payment",
      success_url: `${
        process.env.URL || event.headers.origin
      }/#/shop?success=true`,
      cancel_url: `${
        process.env.URL || event.headers.origin
      }/#/cart?canceled=true`,
    });

    if (!session.url) {
      throw new Error("Failed to create checkout session URL");
    }

    return {
      statusCode: 200,
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
      },
      body: JSON.stringify(session.url),
    };
  } catch (error) {
    console.error("Error creating checkout session:", error);
    return {
      statusCode: 500,
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
      },
      body: JSON.stringify({
        error: "Failed to create checkout session",
        details: error instanceof Error ? error.message : "Unknown error",
      }),
    };
  }
};
