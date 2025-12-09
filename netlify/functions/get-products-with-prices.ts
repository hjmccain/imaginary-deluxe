import { Handler } from "@netlify/functions";
import { readdir, readFile } from "fs/promises";
import { join } from "path";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "", {
  apiVersion: "2025-11-17.clover",
});

interface ProductData {
  id: string;
  name: string;
  description?: string;
  imageUrl?: string;
  price?: number;
  currency?: string;
}

export const handler: Handler = async (event, context) => {
  try {
    // Path to products directory relative to the serverless function
    const productsDir = join(process.cwd(), "content", "shop");

    // Read all files in the products directory
    const files = await readdir(productsDir);
    const productFiles = files.filter(
      (file) => file.startsWith("prod_") && file.endsWith(".json")
    );

    // Load all products from local JSON files
    const localProducts = await Promise.all(
      productFiles.map(async (file) => {
        const filePath = join(productsDir, file);
        const content = await readFile(filePath, "utf-8");
        return JSON.parse(content) as ProductData;
      })
    );

    // Fetch Stripe data for each product and merge with local data
    const productsWithPrices = await Promise.all(
      localProducts.map(async (localProduct) => {
        try {
          // Fetch the product from Stripe
          const stripeProduct = await stripe.products.retrieve(localProduct.id);

          // Get the default price
          if (!stripeProduct.default_price) {
            console.warn(
              `Product ${localProduct.id} does not have a default price in Stripe`
            );
            return localProduct; // Return local data without Stripe pricing
          }

          // Fetch the price details
          const priceId =
            typeof stripeProduct.default_price === "string"
              ? stripeProduct.default_price
              : stripeProduct.default_price.id;

          const priceData = await stripe.prices.retrieve(priceId);

          // Merge local product data with Stripe pricing
          return {
            ...localProduct,
            name: localProduct.name || stripeProduct.name, // Prefer local name
            description:
              localProduct.description || stripeProduct.description || "",
            price: priceData.unit_amount || 0, // Price in cents
            currency: priceData.currency.toUpperCase(),
          };
        } catch (error) {
          console.error(
            `Error fetching Stripe data for product ${localProduct.id}:`,
            error
          );
          // Return local product data if Stripe fetch fails
          return localProduct;
        }
      })
    );

    return {
      statusCode: 200,
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
        "Cache-Control": "public, max-age=300, s-maxage=600", // Cache for 5 min client, 10 min CDN
      },
      body: JSON.stringify(productsWithPrices),
    };
  } catch (error) {
    console.error("Error loading products:", error);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: "Failed to fetch products" }),
    };
  }
};
