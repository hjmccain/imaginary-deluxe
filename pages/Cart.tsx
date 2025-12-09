import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useCart, CartItem } from "../context/CartContext";

async function handleCheckout(cartItems: CartItem[]) {
  try {
    // Convert cart items to Stripe line items format
    // Using product.id which should be the Stripe product ID (e.g., prod_xxx)
    // The backend will retrieve the default price for each product
    const lineItems = cartItems.map((item) => ({
      price: item.id,
      quantity: item.quantity,
    }));

    const res = await fetch("/.netlify/functions/checkout", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ lineItems }),
    });

    if (res.ok) {
      const url = await res.json();
      window.location.href = url;
    } else {
      const error = await res.json();
      console.error("Checkout error:", error);
      alert("Failed to initiate checkout. Please try again.");
    }
  } catch (error) {
    console.error("Error during checkout:", error);
    alert("Failed to initiate checkout. Please try again.");
  }
}

const Cart: React.FC = () => {
  const { cartItems, removeFromCart, updateQuantity, cartTotal, clearCart } =
    useCart();
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  const formatPrice = (amount: number, currency: string) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: currency,
    }).format(amount / 100);
  };

  if (cartItems.length === 0) {
    return (
      <div className="mx-auto px-4 sm:px-6 lg:px-8 py-12 font-canela-light">
        <div className="flex flex-col items-center justify-center min-h-[50vh]">
          <p className="text-zinc-500 mb-4 font-canela-light-italic text-lg">
            Your cart is empty
          </p>
          <Link
            to="/shop"
            className="text-black underline hover:text-zinc-600 transition-colors">
            Continue shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto px-4 sm:px-6 lg:px-8 py-12 font-canela-light">
      <div className="flex justify-between items-baseline mb-12">
        <Link
          to="/shop"
          className="text-xs font-mono text-zinc-400 hover:text-black transition-colors">
          &larr; Back to shop
        </Link>
        <button
          onClick={clearCart}
          className="text-xs font-mono text-zinc-400 hover:text-black transition-colors">
          Clear cart
        </button>
      </div>

      <h1 className="text-2xl sm:text-4xl tracking-tight text-zinc-900 mb-8 font-canela-light-italic">
        YOUR CART
      </h1>

      <div className="max-w-4xl">
        {/* Cart Items */}
        <div className="space-y-6 mb-12">
          {cartItems.map((item) => (
            <div
              key={item.id}
              className="flex gap-6 border-b border-zinc-200 pb-6">
              {/* Image */}
              <Link to={`/shop/${item.id}`} className="flex-shrink-0">
                <img
                  src={item.imageUrl}
                  alt={item.name}
                  className="w-24 h-32 object-cover"
                />
              </Link>

              {/* Details */}
              <div className="flex-grow">
                <Link to={`/shop/${item.id}`}>
                  <h3 className="text-lg text-zinc-900 font-canela-light-italic hover:text-zinc-600 transition-colors">
                    {item.name.toUpperCase()}
                  </h3>
                </Link>
                {item.description && (
                  <p className="text-sm text-zinc-600 mt-1">
                    {item.description}
                  </p>
                )}
                <p className="text-sm text-zinc-900 mt-2">
                  {formatPrice(item.price, item.currency)}
                </p>

                {/* Quantity Controls */}
                <div className="flex items-center gap-4 mt-4">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="w-8 h-8 flex items-center justify-center border border-zinc-300 hover:border-zinc-900 transition-colors text-sm">
                      −
                    </button>
                    <span className="w-8 text-center text-sm">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="w-8 h-8 flex items-center justify-center border border-zinc-300 hover:border-zinc-900 transition-colors text-sm">
                      +
                    </button>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-xs text-zinc-400 hover:text-zinc-900 transition-colors">
                    Remove
                  </button>
                </div>
              </div>

              {/* Item Total */}
              <div className="flex-shrink-0 text-right">
                <p className="text-sm text-zinc-900">
                  {formatPrice(item.price * item.quantity, item.currency)}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Cart Summary */}
        <div className="border-t border-zinc-900 pt-6">
          <div className="flex justify-between items-baseline mb-6">
            <span className="text-lg font-canela-light-italic">TOTAL</span>
            <span className="text-2xl text-zinc-900">
              {formatPrice(cartTotal, cartItems[0]?.currency || "USD")}
            </span>
          </div>
          <button
            onClick={async () => {
              setIsCheckingOut(true);
              await handleCheckout(cartItems);
              setIsCheckingOut(false);
            }}
            disabled={isCheckingOut}
            className="w-full bg-black text-white py-4 px-6 text-sm font-canela-light-italic hover:bg-zinc-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
            {isCheckingOut ? "PROCESSING..." : "CHECKOUT"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;
