# Stripe Checkout Setup Guide

This guide explains how to integrate Stripe checkout with your shop.

## Setup Steps

### 1. Install Dependencies
Stripe and required types are already installed in `package.json`:
```json
"stripe": "^20.0.0"
"@types/stripe": "^8.0.416"
```

### 2. Configure Environment Variables

Add your Stripe secret key to your `.env` or `.env.local` file:
```bash
STRIPE_SECRET_KEY=sk_test_your_actual_stripe_secret_key_here
```

**Important:** Never commit your actual secret key to git! The `.env` file should be in `.gitignore`.

For Netlify deployment, add the environment variable in your Netlify dashboard:
1. Go to Site settings → Environment variables
2. Add `STRIPE_SECRET_KEY` with your secret key

### 3. Product Data Structure

Your products must use **Stripe Product IDs** as the product `id` field. The checkout function will automatically retrieve the default price for each product.

Update your product JSON files to use Stripe Product IDs:

```json
{
  "id": "prod_ABC123XYZ456",
  "name": "Raw Linen Shirt",
  "price": 8500,
  "currency": "USD",
  "description": "Unbleached, organic linen cut for a relaxed fit.",
  "imageUrl": "https://example.com/shirt.jpg"
}
```

**How to get your Stripe Product ID:**
1. Go to https://dashboard.stripe.com/products
2. Create or select a product
3. At the top of the product page, you'll see the Product ID (starts with `prod_`)
4. Make sure your product has a default price set
5. Use the Product ID as your product's `id` field

**Note:** The `price` and `currency` fields in your JSON are optional and will be overwritten by the actual price from Stripe. The app automatically fetches the default price from your Stripe product to ensure pricing is always accurate and up-to-date.

### 4. Create Products in Stripe Dashboard

For each product you want to sell:

1. Go to https://dashboard.stripe.com/products
2. Click "Add product"
3. Fill in:
   - **Name**: Product name (e.g., "Raw Linen Shirt")
   - **Description**: Product description
   - **Pricing**: Set your price (e.g., $85.00) and select currency
   - **Image**: Upload product image (optional, you can use your own imageUrl in the JSON)
4. Click "Save product"
5. Copy the **Product ID** from the top of the page (starts with `prod_`)
6. Update your product JSON file with this Product ID

**Example:**
If your Stripe Product ID is `prod_ABC123XYZ456`, your JSON should look like:
```json
{
  "id": "prod_ABC123XYZ456",
  "name": "Raw Linen Shirt",
  "price": 8500,
  "currency": "USD",
  "description": "Unbleached, organic linen cut for a relaxed fit.",
  "imageUrl": "https://example.com/shirt.jpg"
}
```

### 5. Testing the Checkout

#### Test Mode
Use Stripe test mode keys (start with `sk_test_` and `pk_test_`):

**Test Card Numbers:**
- Success: `4242 4242 4242 4242`
- Decline: `4000 0000 0000 0002`
- Use any future expiry date, any 3-digit CVC, and any ZIP code

#### Local Development
```bash
npm run dev:netlify
```

This starts both Vite and Netlify Functions locally.

#### Production
When you're ready for real payments:
1. Switch to live mode in Stripe dashboard
2. Replace test keys with live keys in Netlify environment variables
3. Live keys start with `sk_live_` and `pk_live_`

### 6. Checkout Flow

The current setup:
1. User adds items to cart
2. User clicks "CHECKOUT" button
3. `Cart.tsx` sends cart items to `/.netlify/functions/checkout`
4. Netlify function creates a Stripe Checkout Session
5. User is redirected to Stripe's hosted checkout page
6. After payment:
   - Success: Redirected to `/#/shop?success=true`
   - Cancel: Redirected to `/#/cart?canceled=true`

### 7. Handling Success/Cancel States

You may want to add URL parameter handling in your Shop and Cart pages:

```typescript
// In Shop.tsx
useEffect(() => {
  const params = new URLSearchParams(window.location.search);
  if (params.get('success')) {
    alert('Order placed! You will receive an email confirmation.');
    // Clear cart here
  }
}, []);

// In Cart.tsx
useEffect(() => {
  const params = new URLSearchParams(window.location.search);
  if (params.get('canceled')) {
    alert('Checkout canceled. Your items are still in your cart.');
  }
}, []);
```

## How Pricing Works

The app uses a two-step process to ensure accurate pricing:

1. **Product Data Storage**: Your local JSON files store basic product information (id, name, description, imageUrl)
2. **Price Fetching**: When the shop page loads, the app calls `/.netlify/functions/get-products-with-prices` which:
   - Reads your local product JSON files
   - For each product, fetches the default price from Stripe using the Product ID
   - Merges the local data with the Stripe pricing data
   - Returns complete product information with accurate, up-to-date prices

This approach ensures that:
- Prices displayed in the shop always match what will be charged
- You can update prices in Stripe Dashboard and they'll reflect immediately
- Product information (name, description, images) can be customized in your JSON files
- The app gracefully falls back to local data if Stripe is unavailable

## Files Modified for Stripe Integration

- **`/netlify/functions/checkout.ts`**: Creates Stripe checkout sessions, converts product IDs to price IDs
- **`/netlify/functions/get-products-with-prices.ts`**: Fetches products and merges with Stripe pricing data
- **`/pages/Cart.tsx`**: Updated to call the checkout function
- **`/lib/contentLoader.ts`**: Updated to fetch products with Stripe prices
- **`/types.ts`**: Added comments about Stripe Product IDs and pricing
- **`.env.example`**: Added Stripe environment variables

## Webhook Setup (Optional but Recommended)

For production, set up a webhook to handle post-payment events:

1. Create `/netlify/functions/stripe-webhook.ts` to handle events
2. Configure webhook endpoint in Stripe dashboard
3. Handle events like `checkout.session.completed` to fulfill orders

## Troubleshooting

**"Invalid price ID" or "Product not found" error:**
- Make sure you're using the correct Stripe Product ID (starts with `prod_`)
- Verify the product exists in your Stripe dashboard
- Check that your product has a default price set
- Check that you're using the correct mode (test vs. live)

**"Failed to initiate checkout" error:**
- Check that `STRIPE_SECRET_KEY` is set in your environment
- Verify the Netlify function is deployed and accessible
- Check browser console and Netlify function logs for details

**Redirect not working:**
- Verify URLs in `checkout.ts` match your deployment URL
- For local development, URLs should use `http://localhost:8888`

## Resources

- [Stripe Dashboard](https://dashboard.stripe.com/)
- [Stripe API Documentation](https://stripe.com/docs/api)
- [Stripe Checkout Documentation](https://stripe.com/docs/payments/checkout)
- [Test Card Numbers](https://stripe.com/docs/testing)
