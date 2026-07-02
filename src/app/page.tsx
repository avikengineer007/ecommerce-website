import React from 'react';
import Link from 'next/link';
import { db } from '@/lib/db';
import { HeroCarousel } from '@/components/HeroCarousel';
import { DealsOfTheDay } from '@/components/DealsOfTheDay';
import { ProductCard } from '@/components/ProductCard';
import { 
  Laptop, 
  Shirt, 
  ChefHat, 
  Apple, 
  Sparkles, 
  Dumbbell, 
  Star, 
  ArrowRight,
  TrendingUp
} from 'lucide-react';

export const dynamic = 'force-dynamic';

const CATEGORY_TILES = [
  {
    name: "electronics",
    label: "Electronics",
    description: "Laptops, Mobiles, Audio",
    icon: Laptop,
    bgGradient: "from-blue-500 to-indigo-600 shadow-blue-500/10",
  },
  {
    name: "fashion",
    label: "Fashion Apparel",
    description: "Jeans, Shirts, Sneakers",
    icon: Shirt,
    bgGradient: "from-rose-500 to-pink-600 shadow-rose-500/10",
  },
  {
    name: "home",
    label: "Home & Kitchen",
    description: "Blenders, Coffee, Decor",
    icon: ChefHat,
    bgGradient: "from-amber-500 to-orange-600 shadow-amber-500/10",
  },
  {
    name: "grocery",
    label: "Groceries",
    description: "Rice, Olive Oil, Honey",
    icon: Apple,
    bgGradient: "from-emerald-500 to-teal-600 shadow-emerald-500/10",
  },
  {
    name: "beauty",
    label: "Beauty Care",
    description: "Serums, Fragrance, UV protection",
    icon: Sparkles,
    bgGradient: "from-purple-500 to-fuchsia-600 shadow-purple-500/10",
  },
  {
    name: "sports",
    label: "Sports & Gym",
    description: "Yoga Mats, Dumbbells",
    icon: Dumbbell,
    bgGradient: "from-cyan-500 to-sky-600 shadow-cyan-500/10",
  }
];

export default async function Home() {
  // Fetch products from database / fallback store
  const allProducts = (await db.product.findMany()) as any[];

  // Helper to slice products by category
  const getCategoryProducts = (cat: string, limit = 4) => {
    return allProducts.filter(p => p.category === cat).slice(0, limit);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-12">
      
      {/* 1. HERO CAROUSEL */}
      <HeroCarousel />

      {/* 2. CATEGORY TILES GRID */}
      <section className="space-y-6">
        <div className="flex items-center space-x-2">
          <TrendingUp className="h-5 w-5 text-[#1A3E8C] dark:text-[#FFC107]" />
          <h2 className="text-xl font-extrabold tracking-tight">Explore Categories</h2>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {CATEGORY_TILES.map((cat, idx) => {
            const Icon = cat.icon;
            return (
              <Link
                key={idx}
                href={`/products?category=${cat.name}`}
                className="group relative overflow-hidden rounded-2xl border border-border-color bg-card-bg p-5 shadow-sm hover:shadow-md hover:border-[#1A3E8C]/20 dark:hover:border-[#FFC107]/20 transition-all duration-300 flex flex-col justify-between h-[150px]"
              >
                <div className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${cat.bgGradient} text-white shadow-sm transition-transform duration-300 group-hover:scale-110`}>
                  <Icon className="h-5.5 w-5.5" />
                </div>
                <div className="space-y-0.5">
                  <h3 className="font-bold text-sm text-slate-800 dark:text-slate-200 group-hover:text-[#1A3E8C] dark:group-hover:text-[#FFC107] transition-colors duration-200 capitalize">
                    {cat.label}
                  </h3>
                  <p className="text-[10px] text-slate-400 font-light truncate">
                    {cat.description}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 3. DEALS OF THE DAY */}
      <DealsOfTheDay products={allProducts} />

      {/* 4. FEATURED PRODUCTS BY CATEGORY */}
      
      {/* Electronics Showcase */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-extrabold tracking-tight flex items-center space-x-2">
            <span className="h-1.5 w-3.5 rounded-full bg-[#1A3E8C] dark:bg-[#FFC107]"></span>
            <span>Premium Electronics</span>
          </h2>
          <Link 
            href="/products?category=electronics" 
            className="group flex items-center space-x-1 text-sm font-semibold text-[#1A3E8C] dark:text-[#FFC107] hover:underline"
          >
            <span>View All</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {getCategoryProducts('electronics').map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Fashion Showcase */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-extrabold tracking-tight flex items-center space-x-2">
            <span className="h-1.5 w-3.5 rounded-full bg-rose-500"></span>
            <span>Voguish Fashion</span>
          </h2>
          <Link 
            href="/products?category=fashion" 
            className="group flex items-center space-x-1 text-sm font-semibold text-[#1A3E8C] dark:text-[#FFC107] hover:underline"
          >
            <span>View All</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {getCategoryProducts('fashion').map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Sports Showcase */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-extrabold tracking-tight flex items-center space-x-2">
            <span className="h-1.5 w-3.5 rounded-full bg-emerald-500"></span>
            <span>Sports & Health Fit</span>
          </h2>
          <Link 
            href="/products?category=sports" 
            className="group flex items-center space-x-1 text-sm font-semibold text-[#1A3E8C] dark:text-[#FFC107] hover:underline"
          >
            <span>View All</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {getCategoryProducts('sports').map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

    </div>
  );
}

