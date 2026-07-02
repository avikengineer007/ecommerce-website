'use client';

import React from 'react';
import Link from 'next/link';
import { Star } from 'lucide-react';
import { IMAGE_PLACEHOLDER } from '@/lib/mockProducts';

interface ProductCardProps {
  product: {
    id: string;
    name: string;
    brand: string;
    price: number;
    mrp: number;
    rating: number;
    images: string[];
  };
}

export function ProductCard({ product }: ProductCardProps) {
  const discount = Math.round(((product.mrp - product.price) / product.mrp) * 100);

  return (
    <div className="group relative rounded-2xl border border-border-color bg-card-bg p-4 shadow-sm hover:shadow-md hover:border-[#1A3E8C]/20 dark:hover:border-[#FFC107]/20 transition-all duration-300 flex flex-col justify-between">
      <div>
        <div className="relative h-[200px] w-full rounded-xl overflow-hidden bg-slate-100 mb-4">
          <img
            src={product.images[0]}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            loading="lazy"
            onError={(e) => {
              e.currentTarget.src = IMAGE_PLACEHOLDER;
            }}
          />
          {discount > 0 && (
            <span className="absolute top-3 left-3 rounded-md bg-[#FFC107] px-2 py-0.5 text-[10px] font-bold text-[#1A3E8C] shadow-sm">
              {discount}% OFF
            </span>
          )}
        </div>
        <div className="space-y-1">
          <span className="text-[10px] uppercase font-semibold text-slate-400 tracking-wider">
            {product.brand}
          </span>
          <h3 className="font-bold text-sm line-clamp-2 text-slate-800 dark:text-slate-200 group-hover:text-[#1A3E8C] dark:group-hover:text-[#FFC107] transition-colors">
            <Link href={`/products/${product.id}`}>
              {product.name}
            </Link>
          </h3>
          <div className="flex items-center space-x-1">
            <Star className="h-3 w-3 fill-[#FFC107] text-[#FFC107]" />
            <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">{product.rating}★</span>
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <div className="flex items-baseline space-x-1.5">
          <span className="text-base font-extrabold text-slate-900 dark:text-white">
            ₹{product.price.toLocaleString('en-IN')}
          </span>
          <span className="text-xs text-slate-400 line-through">
            ₹{product.mrp.toLocaleString('en-IN')}
          </span>
        </div>
        <Link
          href={`/products/${product.id}`}
          className="rounded-full bg-slate-100 hover:bg-[#1A3E8C] hover:text-white dark:bg-slate-800 dark:hover:bg-[#FFC107] dark:hover:text-[#1A3E8C] px-3.5 py-1.5 text-xs font-bold transition-colors"
        >
          View details
        </Link>
      </div>
    </div>
  );
}
export default ProductCard;
