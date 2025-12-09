import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { Product } from "../types";
import { getProducts } from "../lib/contentLoader";
import { useCart } from "../context/CartContext";

const ShopItem: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [product, setProduct] = useState<Product | null>(null);
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [addedToCart, setAddedToCart] = useState<boolean>(false);
  const [currentImageIndex, setCurrentImageIndex] = useState<number>(0);

  useEffect(() => {
    const loadProduct = async () => {
      try {
        const products = await getProducts();
        setAllProducts(products);
        const currentProduct = products.find((p) => p.id === id);
        setProduct(currentProduct || null);
      } catch (error) {
        console.error("Failed to load product:", error);
      } finally {
        setLoading(false);
      }
    };

    loadProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="mx-auto px-4 sm:px-6 lg:px-8 py-12 font-canela-light">
        <div className="animate-pulse">
          <div className="h-6 bg-zinc-100 w-32 mb-8"></div>
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-zinc-100 aspect-[3/4] w-full"></div>
            <div>
              <div className="h-8 bg-zinc-100 w-3/4 mb-4"></div>
              <div className="h-4 bg-zinc-100 w-1/4 mb-6"></div>
              <div className="h-4 bg-zinc-100 w-full mb-2"></div>
              <div className="h-4 bg-zinc-100 w-2/3 mb-8"></div>
              <div className="h-12 bg-zinc-100 w-full"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] font-canela-light">
        <p className="text-zinc-500 mb-4">Product not found.</p>
        <Link to="/shop" className="text-black underline">
          Back to Shop
        </Link>
      </div>
    );
  }

  const formatPrice = (amount: number, currency: string) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: currency,
    }).format(amount / 100);
  };

  const currentIndex = allProducts.findIndex((p) => p.id === id);
  const prevProduct = currentIndex > 0 ? allProducts[currentIndex - 1] : null;
  const nextProduct =
    currentIndex < allProducts.length - 1
      ? allProducts[currentIndex + 1]
      : null;

  return (
    <div className="mx-auto px-4 sm:px-6 lg:px-8 py-12 font-canela-light">
      {/* Navigation */}
      <div className="flex justify-between items-center mb-8 text-xs font-mono">
        <Link
          to="/shop"
          className="text-zinc-400 hover:text-black transition-colors">
          &larr; Back to shop
        </Link>
        <div className="flex space-x-6">
          <button
            onClick={() => prevProduct && navigate(`/shop/${prevProduct.id}`)}
            disabled={!prevProduct}
            className={`transition-colors ${
              prevProduct
                ? "hover:text-black cursor-pointer"
                : "text-zinc-300 cursor-not-allowed"
            }`}>
            Previous
          </button>
          <span className="text-zinc-200">|</span>
          <button
            onClick={() => nextProduct && navigate(`/shop/${nextProduct.id}`)}
            disabled={!nextProduct}
            className={`transition-colors ${
              nextProduct
                ? "hover:text-black cursor-pointer"
                : "text-zinc-300 cursor-not-allowed"
            }`}>
            Next
          </button>
        </div>
      </div>

      {/* Product Detail */}
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16">
          {/* Images - Scrolling column on desktop, click-to-rotate on mobile */}
          <div className="relative">
            <div
              className="cursor-pointer"
              onClick={() => {
                const images =
                  product.imageUrls || [product.imageUrl].filter(Boolean);
                setCurrentImageIndex((prev) => (prev + 1) % images.length);
              }}>
              <img
                src={
                  (product.imageUrls || [product.imageUrl])[currentImageIndex]
                }
                alt={`${product.name} - Image ${currentImageIndex + 1}`}
                className="w-full h-auto object-cover"
              />
              {/* Image counter for mobile */}
              {product.imageUrls && product.imageUrls.length > 1 && (
                <div className="text-center text-xs text-zinc-400 mt-2">
                  {currentImageIndex + 1} / {product.imageUrls.length}
                </div>
              )}
            </div>
          </div>

          {/* Details - Sticky on desktop */}
          <div className="md:sticky md:top-18 md:self-start flex flex-col justify-center">
            <h1 className="text-2xl sm:text-4xl tracking-tight text-zinc-900 mb-4 font-canela-light-italic">
              {product.name.toUpperCase()}
            </h1>
            <p className="text-xl text-zinc-900 mb-6">
              {formatPrice(product.price, product.currency)}
            </p>
            {product.description && (
              <p className="text-zinc-600 leading-relaxed mb-8">
                {product.description}
              </p>
            )}
            <button
              onClick={() => {
                addToCart(product);
                setAddedToCart(true);
                setTimeout(() => setAddedToCart(false), 2000);
              }}
              className="w-full bg-black text-white py-4 px-6 text-sm font-canela-light-italic hover:bg-zinc-800 transition-colors">
              {addedToCart ? "ADDED TO CART ✓" : "ADD TO CART"}
            </button>
            {addedToCart && (
              <Link
                to="/cart"
                className="block text-center mt-4 text-sm text-zinc-600 hover:text-black transition-colors underline">
                View cart
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShopItem;
