'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  Heart, 
  Trash2, 
  ShoppingCart, 
  ArrowRight,
  Sparkles 
} from 'lucide-react';
import { useWishlistStore } from '@/store/useWishlistStore';
import { useCartStore } from '@/store/useCartStore';
import { IMAGE_PLACEHOLDER } from '@/lib/mockProducts';

export default function WishlistPage() {
  const [mounted, setMounted] = useState(false);

  // Zustand Store
  const { items, toggleWishlist, clearWishlist } = useWishlistStore();
  const addItemToCart = useCartStore((state) => state.addItem);

  // Hydration fix
  useEffect(() => {
    setMounted(true);
  }, []);

  const handleMoveToCart = (product: any) => {
    addItemToCart(product, 1);
    toggleWishlist(product); // Remove from wishlist after moving to cart
  };

  if (!mounted) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-20 text-center space-y-4">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-slate-300 border-t-[#1A3E8C] mx-auto"></div>
        <p className="text-slate-500 font-medium font-sans">Loading wishlist...</p>
      </div>
    );
  }

  // Empty wishlist view
  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-20 text-center space-y-6">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-slate-400">
          <Heart className="h-8 w-8" />
        </div>
        <div className="space-y-2">
          <h2 className="text-xl font-extrabold tracking-tight">Your Wishlist is Empty</h2>
          <p className="text-sm text-slate-500 font-light max-w-sm mx-auto">
            You haven't saved any items yet. Start exploring our collections and click the heart icon to save products here!
          </p>
        </div>
        <Link
          href="/products"
          className="inline-flex items-center space-x-2 rounded-full bg-[#1A3E8C] px-6 py-3 text-sm font-bold text-white shadow hover:bg-[#132E6B] dark:bg-[#FFC107] dark:text-[#1A3E8C] dark:hover:bg-[#E0A800] transition-colors"
        >
          <span>Discover Products</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      
      {/* Header */}
      <div className="flex items-center justify-between border-b border-border-color pb-4">
        <h1 className="text-2xl font-extrabold tracking-tight">My Wishlist ({items.length} items)</h1>
        <button
          onClick={clearWishlist}
          className="text-xs font-semibold text-red-500 hover:underline"
        >
          Clear All
        </button>
      </div>

      {/* Grid List */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((product) => {
          const discount = Math.round(((product.mrp - product.price) / product.mrp) * 100);

          return (
            <div 
              key={product.id}
              className="group relative rounded-2xl border border-border-color bg-card-bg p-4 shadow-sm hover:shadow-md hover:border-[#1A3E8C]/20 dark:hover:border-[#FFC107]/20 transition-all duration-300 flex flex-col justify-between"
            >
              {/* Delete Button */}
              <button
                onClick={() => toggleWishlist(product)}
                className="absolute top-6 right-6 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 dark:bg-slate-800/90 shadow-sm backdrop-blur-sm text-slate-400 hover:text-red-500 transition-colors"
                title="Remove from wishlist"
              >
                <Trash2 className="h-4 w-4" />
              </button>

              <div>
                {/* Product Image */}
                <Link href={`/products/${product.id}`} className="block relative h-[180px] w-full rounded-xl overflow-hidden bg-slate-100 mb-4">
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    onError={(e) => { e.currentTarget.src = IMAGE_PLACEHOLDER; }}
                  />
                  {discount > 0 && (
                    <span className="absolute top-3 left-3 rounded-md bg-[#FFC107] px-2 py-0.5 text-[10px] font-bold text-[#1A3E8C] shadow-sm">
                      {discount}% OFF
                    </span>
                  )}
                </Link>

                {/* Info details */}
                <div className="space-y-1">
                  <span className="text-[10px] uppercase font-semibold text-slate-400 tracking-wider">
                    {product.brand}
                  </span>
                  <h3 className="font-bold text-xs line-clamp-2 text-slate-800 dark:text-slate-200 group-hover:text-[#1A3E8C] dark:group-hover:text-[#FFC107] transition-colors">
                    <Link href={`/products/${product.id}`}>
                      {product.name}
                    </Link>
                  </h3>
                </div>
              </div>

              {/* Action row pricing and add to cart */}
              <div className="mt-4 space-y-3">
                <div className="flex items-baseline space-x-1.5 pt-1">
                  <span className="text-sm font-extrabold text-slate-900 dark:text-white">
                    ₹{product.price.toLocaleString('en-IN')}
                  </span>
                  {discount > 0 && (
                    <span className="text-xs text-slate-400 line-through">
                      ₹{product.mrp.toLocaleString('en-IN')}
                    </span>
                  )}
                </div>

                <button
                  onClick={() => handleMoveToCart(product)}
                  className="w-full flex items-center justify-center space-x-1.5 rounded-xl bg-[#1A3E8C] py-2 text-xs font-bold text-white hover:bg-[#132E6B] dark:bg-[#FFC107] dark:text-[#1A3E8C] dark:hover:bg-[#E0A800] transition-colors"
                >
                  <ShoppingCart className="h-3.5 w-3.5" />
                  <span>Move to Cart</span>
                </button>
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
}
