import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Product } from "../types";
import { getProducts } from "../lib/contentLoader";

const Shop: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const data = await getProducts();
        setProducts(data);
      } catch (error) {
        console.error("Failed to load products:", error);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  const formatPrice = (amount: number, currency: string) => {
    if (!amount) {
      return "";
    }

    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: currency || "USD",
    }).format(amount / 100);
  };

  return (
    <div className="mx-auto px-4 sm:px-6 lg:px-8 py-12 font-canela-light-italic">
      <h2 className="sr-only">Shop</h2>

      {loading ? (
        <div className="columns-1 sm:columns-2 lg:columns-3 2xl:columns-4 gap-2">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="break-inside-avoid block mb-2 animate-pulse">
              <div className="bg-zinc-100 aspect-3/4 w-full"></div>
              <div className="bg-white p-2">
                <div className="h-4 bg-zinc-100 w-2/3 mb-2"></div>
                <div className="h-3 bg-zinc-100 w-1/4"></div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="columns-1 sm:columns-2 lg:columns-3 2xl:columns-4 gap-2">
          {products.map((product) => (
            <Link
              to={`/shop/${product.id}`}
              key={product.id}
              className="break-inside-avoid block group mb-2">
              <div className="overflow-hidden">
                <div className="relative overflow-hidden">
                  <img
                    src={product.imageUrls?.[0] || product.imageUrl}
                    alt={product.name}
                    className="w-full h-auto object-cover"
                  />
                </div>
                <div className="bg-white p-2">
                  <h3 className="text-md text-zinc-900 leading-snug">
                    {product.name && product.name.toUpperCase()}
                  </h3>
                  {/* {product.description && (
                    <p className="text-sm text-zinc-600 mt-1">
                      {product.description}
                    </p>
                  )} */}
                  <p className="text-md font-mono text-zinc-900 mt-2">
                    {formatPrice(product.price, product.currency)}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default Shop;
