import React, { useEffect, useState } from 'react';
import { Product } from '../types';
import { getProducts } from '../lib/contentLoader';

const Shop: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const data = await getProducts();
        setProducts(data);
      } catch (error) {
        console.error('Failed to load products:', error);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  const formatPrice = (amount: number, currency: string) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency,
    }).format(amount / 100);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex justify-between items-baseline mb-12">
        <h2 className="text-2xl font-bold text-zinc-900 tracking-tight">Shop</h2>
        <span className="text-xs text-zinc-400 uppercase tracking-widest">FW24 Collection</span>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {[1, 2, 3].map((i) => (
            <div key={i} className="animate-pulse">
              <div className="bg-zinc-100 aspect-[3/4] w-full mb-4"></div>
              <div className="h-4 bg-zinc-100 w-2/3 mb-2"></div>
              <div className="h-4 bg-zinc-100 w-1/4"></div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {products.map((product) => (
            <div key={product.id} className="group cursor-pointer">
              <div className="aspect-[3/4] w-full overflow-hidden bg-zinc-100 relative mb-4">
                 <img
                  src={product.imageUrl}
                  alt={product.name}
                  className="h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <button className="absolute bottom-4 right-4 bg-white text-black text-xs font-bold px-4 py-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-lg">
                  ADD TO CART
                </button>
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-base text-zinc-900 font-medium">
                    {product.name}
                  </h3>
                  <p className="mt-1 text-sm text-zinc-500 max-w-[200px]">{product.description}</p>
                </div>
                <p className="text-sm font-mono text-zinc-600">
                  {formatPrice(product.price, product.currency)}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Shop;