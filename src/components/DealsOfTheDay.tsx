'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Clock, Star, ChevronRight } from 'lucide-react';
import { MockProduct, IMAGE_PLACEHOLDER } from '@/lib/mockProducts';

interface DealsProps {
  products: MockProduct[];
}

export function DealsOfTheDay({ products }: DealsProps) {
  const [timeLeft, setTimeLeft] = useState({ hours: 8, minutes: 0, seconds: 0 });

  // Countdown timer to midnight
  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date();
      const target = new Date();
      target.setHours(24, 0, 0, 0); // Tonight at midnight
      const difference = target.getTime() - now.getTime();

      if (difference <= 0) {
        return { hours: 0, minutes: 0, seconds: 0 };
      }

      return {
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    };

    setTimeLeft(calculateTimeLeft());

    const interval = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const formatNumber = (num: number) => num.toString().padStart(2, '0');

  // Filter products that have at least 25% discount, or just sort by discount percentage and take the top 5
  const dealProducts = [...products]
    .map(p => ({
      ...p,
      discount: Math.round(((p.mrp - p.price) / p.mrp) * 100)
    }))
    .sort((a, b) => b.discount - a.discount)
    .slice(0, 5);

  return (
    <section className="bg-card-bg border border-border-color rounded-2xl p-6 shadow-sm">
      
      {/* Header and Countdown */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-border-color gap-4">
        <div className="flex items-center space-x-3">
          <div className="h-2 w-2 rounded-full bg-red-500 animate-ping"></div>
          <h2 className="text-xl font-extrabold tracking-tight">Deals of the Day</h2>
          <div className="flex items-center space-x-1.5 rounded-lg bg-red-50 dark:bg-red-950/20 px-2.5 py-1 text-xs font-semibold text-red-600 dark:text-red-400">
            <Clock className="h-3.5 w-3.5" />
            <span className="font-mono">
              {formatNumber(timeLeft.hours)}h : {formatNumber(timeLeft.minutes)}m : {formatNumber(timeLeft.seconds)}s left
            </span>
          </div>
        </div>
        <Link 
          href="/products" 
          className="inline-flex items-center text-sm font-semibold text-[#1A3E8C] dark:text-[#FFC107] hover:underline"
        >
          <span>View All Deals</span>
          <ChevronRight className="h-4 w-4" />
        </Link>
      </div>

      {/* Horizontal Scroll Strip */}
      <div className="mt-6 flex space-x-6 overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-gray-200">
        {dealProducts.map((product) => (
          <Link
            key={product.id}
            href={`/products/${product.id}`}
            className="flex-shrink-0 w-[180px] sm:w-[220px] group block rounded-xl p-3 border border-transparent hover:border-border-color hover:bg-slate-50/50 dark:hover:bg-slate-900/10 transition-all duration-300"
          >
            {/* Image Wrap */}
            <div className="relative h-[150px] sm:h-[180px] w-full rounded-lg overflow-hidden bg-slate-100">
              <img
                src={product.images[0]}
                alt={product.name}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                loading="lazy"
                onError={(e) => { e.currentTarget.src = IMAGE_PLACEHOLDER; }}
              />
              <span className="absolute top-2 left-2 rounded-md bg-red-600 px-2 py-0.5 text-[10px] font-bold text-white uppercase shadow-sm">
                {product.discount}% OFF
              </span>
            </div>

            {/* Content */}
            <div className="mt-3 space-y-1">
              <span className="text-[10px] uppercase tracking-wider font-semibold text-slate-400">
                {product.brand}
              </span>
              <h3 className="text-sm font-bold truncate text-slate-800 dark:text-slate-200 group-hover:text-[#1A3E8C] dark:group-hover:text-[#FFC107] transition-colors">
                {product.name}
              </h3>
              
              {/* Rating */}
              <div className="flex items-center space-x-1">
                <Star className="h-3 w-3 fill-[#FFC107] text-[#FFC107]" />
                <span className="text-xs font-semibold">{product.rating}</span>
              </div>

              {/* Price */}
              <div className="flex items-baseline space-x-1.5 pt-1">
                <span className="text-base font-extrabold text-slate-900 dark:text-white">
                  ₹{product.price.toLocaleString('en-IN')}
                </span>
                <span className="text-xs text-slate-400 line-through">
                  ₹{product.mrp.toLocaleString('en-IN')}
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>

    </section>
  );
}
export default DealsOfTheDay;
