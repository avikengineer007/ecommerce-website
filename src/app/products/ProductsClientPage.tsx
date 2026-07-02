'use client';

import React, { useState, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { 
  Sparkles, 
  Star, 
  ShoppingCart, 
  Heart, 
  SlidersHorizontal, 
  Check, 
  AlertCircle,
  HelpCircle
} from 'lucide-react';
import { MockProduct, IMAGE_PLACEHOLDER } from '@/lib/mockProducts';
import { useCartStore } from '@/store/useCartStore';
import { useWishlistStore } from '@/store/useWishlistStore';

export function ProductsClientPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  // Params from URL
  const urlCategory = searchParams.get('category') || '';
  const urlSearch = searchParams.get('search') || '';
  const urlAI = searchParams.get('ai') === 'true';

  // Component States
  const [products, setProducts] = useState<MockProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [aiFilters, setAiFilters] = useState<any>(null);

  // Sidebar Filter States
  const [selectedCategories, setSelectedCategories] = useState<string[]>(
    urlCategory && urlCategory !== 'all' ? [urlCategory] : []
  );
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [selectedRating, setSelectedRating] = useState<number | null>(null);
  const [selectedDiscount, setSelectedDiscount] = useState<number | null>(null);
  const [sortBy, setSortBy] = useState('popularity');

  // Zustand Store integrations
  const addItem = useCartStore((state) => state.addItem);
  const wishlistItems = useWishlistStore((state) => state.items);
  const toggleWishlist = useWishlistStore((state) => state.toggleWishlist);
  const isInWishlist = useWishlistStore((state) => state.isInWishlist);

  // Sync state with URL category updates
  useEffect(() => {
    if (urlCategory && urlCategory !== 'all') {
      setSelectedCategories([urlCategory]);
    } else {
      setSelectedCategories([]);
    }
  }, [urlCategory]);

  // Main Product Fetching & NLP parsing
  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        if (urlAI && urlSearch) {
          // NLP AI Search
          const res = await fetch(`/api/gemini/search?q=${encodeURIComponent(urlSearch)}`);
          if (res.ok) {
            const data = await res.json();
            setProducts(data.products || []);
            setAiFilters(data.filters);
            
            // Automatically set form fields to match AI parsed parameters if they exist
            if (data.filters) {
              if (data.filters.category) setSelectedCategories([data.filters.category]);
              if (data.filters.minPrice !== null) setMinPrice(String(data.filters.minPrice));
              if (data.filters.maxPrice !== null) setMaxPrice(String(data.filters.maxPrice));
              if (data.filters.minRating !== null) setSelectedRating(data.filters.minRating);
            }
          }
        } else {
          // Standard Search / Listings API
          const queryParts = [];
          if (urlCategory) queryParts.push(`category=${urlCategory}`);
          if (urlSearch) queryParts.push(`search=${encodeURIComponent(urlSearch)}`);
          
          const res = await fetch(`/api/products?${queryParts.join('&')}`);
          if (res.ok) {
            const data = await res.json();
            setProducts(data.products || []);
            setAiFilters(null);
          }
        }
      } catch (err) {
        console.error("Failed to load products:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [urlCategory, urlSearch, urlAI]);

  // Handle local changes to filters
  const handleCategoryChange = (cat: string) => {
    setSelectedCategories(prev => 
      prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]
    );
  };

  const handleClearFilters = () => {
    setSelectedCategories([]);
    setMinPrice('');
    setMaxPrice('');
    setSelectedRating(null);
    setSelectedDiscount(null);
    setSortBy('popularity');
    router.push('/products');
  };

  // Client-side filtering wrapper based on sidebar filters
  const filteredProducts = products.filter((product) => {
    // 1. Category Filter
    if (selectedCategories.length > 0 && !selectedCategories.includes(product.category)) {
      return false;
    }
    // 2. Price Min Filter
    if (minPrice && product.price < parseFloat(minPrice)) {
      return false;
    }
    // 3. Price Max Filter
    if (maxPrice && product.price > parseFloat(maxPrice)) {
      return false;
    }
    // 4. Rating Filter
    if (selectedRating !== null && product.rating < selectedRating) {
      return false;
    }
    // 5. Discount Filter
    if (selectedDiscount !== null) {
      const discount = ((product.mrp - product.price) / product.mrp) * 100;
      if (discount < selectedDiscount) {
        return false;
      }
    }
    return true;
  });

  // Client-side sorting
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price_asc') {
      return a.price - b.price;
    }
    if (sortBy === 'price_desc') {
      return b.price - a.price;
    }
    if (sortBy === 'rating_desc') {
      return b.rating - a.rating;
    }
    if (sortBy === 'newest') {
      return b.id.localeCompare(a.id);
    }
    return 0; // Default popularity / natural ordering
  });

  const categoriesList = ['electronics', 'fashion', 'home', 'grocery', 'beauty', 'sports'];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      
      {/* AI NLP Query Banner */}
      {urlAI && urlSearch && (
        <div className="rounded-2xl bg-gradient-to-r from-purple-700 via-indigo-700 to-blue-700 p-6 text-white shadow-md">
          <div className="flex items-center space-x-3">
            <div className="rounded-full bg-white/20 p-2 backdrop-blur-md">
              <Sparkles className="h-6 w-6 text-[#FFC107] animate-pulse" />
            </div>
            <div>
              <h2 className="text-lg font-bold tracking-tight">AI Smart Search Active</h2>
              <p className="text-xs text-indigo-100 font-light mt-0.5">
                We've processed your natural query using Gemini to build custom parameter filters.
              </p>
            </div>
          </div>
          
          <div className="mt-4 flex flex-wrap gap-2 text-xs">
            <span className="rounded-md bg-white/10 px-2.5 py-1 font-medium">
              Query: <span className="font-bold text-[#FFC107]">"{urlSearch}"</span>
            </span>
            {aiFilters && (
              <>
                {aiFilters.category && (
                  <span className="rounded-md bg-white/15 px-2.5 py-1 capitalize">
                    Category: <strong>{aiFilters.category}</strong>
                  </span>
                )}
                {aiFilters.maxPrice && (
                  <span className="rounded-md bg-white/15 px-2.5 py-1">
                    Max Price: <strong>₹{aiFilters.maxPrice}</strong>
                  </span>
                )}
                {aiFilters.minRating && (
                  <span className="rounded-md bg-white/15 px-2.5 py-1">
                    Rating: <strong>&gt; {aiFilters.minRating}★</strong>
                  </span>
                )}
                {aiFilters.textQuery && aiFilters.textQuery !== urlSearch && (
                  <span className="rounded-md bg-white/15 px-2.5 py-1">
                    Keywords: <strong>{aiFilters.textQuery}</strong>
                  </span>
                )}
              </>
            )}
          </div>
        </div>
      )}

      {/* Main Container Layout */}
      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* SIDEBAR FILTERS (Left) */}
        <aside className="w-full lg:w-[260px] shrink-0 space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-border-color">
            <h3 className="font-bold text-base flex items-center space-x-2">
              <SlidersHorizontal className="h-4.5 w-4.5" />
              <span>Filters</span>
            </h3>
            <button 
              onClick={handleClearFilters}
              className="text-xs font-semibold text-[#1A3E8C] dark:text-[#FFC107] hover:underline"
            >
              Clear All
            </button>
          </div>

          {/* Categories Filter */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200">Categories</h4>
            <div className="space-y-2">
              {categoriesList.map((cat) => (
                <label key={cat} className="flex items-center space-x-2 text-sm text-slate-600 dark:text-slate-400 capitalize cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedCategories.includes(cat)}
                    onChange={() => handleCategoryChange(cat)}
                    className="rounded border-gray-300 text-[#1A3E8C] focus:ring-[#1A3E8C] dark:border-gray-700"
                  />
                  <span>{cat}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Price Range Filter */}
          <div className="space-y-3 pt-4 border-t border-border-color">
            <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200">Price Range (₹)</h4>
            <div className="flex items-center space-x-2">
              <input
                type="number"
                placeholder="Min"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                className="w-full rounded-lg border border-gray-300 bg-background px-3 py-1.5 text-sm focus:outline-none dark:border-gray-700"
              />
              <span className="text-slate-400 text-xs">to</span>
              <input
                type="number"
                placeholder="Max"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                className="w-full rounded-lg border border-gray-300 bg-background px-3 py-1.5 text-sm focus:outline-none dark:border-gray-700"
              />
            </div>
          </div>

          {/* Ratings Filter */}
          <div className="space-y-3 pt-4 border-t border-border-color">
            <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200">Customer Ratings</h4>
            <div className="space-y-2">
              {[4, 3, 2].map((stars) => (
                <label key={stars} className="flex items-center space-x-2 text-sm text-slate-600 dark:text-slate-400 cursor-pointer">
                  <input
                    type="radio"
                    name="rating-filter"
                    checked={selectedRating === stars}
                    onChange={() => setSelectedRating(stars)}
                    className="border-gray-300 text-[#1A3E8C] focus:ring-[#1A3E8C] dark:border-gray-700"
                  />
                  <span className="flex items-center space-x-1">
                    <span>{stars}★ & above</span>
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Discount Percentage Filter */}
          <div className="space-y-3 pt-4 border-t border-border-color">
            <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200">Discounts</h4>
            <div className="space-y-2">
              {[50, 25, 10].map((discount) => (
                <label key={discount} className="flex items-center space-x-2 text-sm text-slate-600 dark:text-slate-400 cursor-pointer">
                  <input
                    type="radio"
                    name="discount-filter"
                    checked={selectedDiscount === discount}
                    onChange={() => setSelectedDiscount(discount)}
                    className="border-gray-300 text-[#1A3E8C] focus:ring-[#1A3E8C] dark:border-gray-700"
                  />
                  <span>{discount}% off & more</span>
                </label>
              ))}
            </div>
          </div>

        </aside>

        {/* PRODUCTS RESULTS (Right) */}
        <main className="flex-grow space-y-6">
          
          {/* Top Bar Sort & Count */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-border-color">
            <div className="text-sm text-slate-500 font-light">
              Showing <span className="font-semibold text-slate-800 dark:text-slate-200">{sortedProducts.length}</span> products
            </div>
            
            <div className="flex items-center space-x-2 shrink-0">
              <span className="text-xs text-slate-400">Sort By:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="rounded-lg border border-gray-300 bg-background px-3 py-1.5 text-xs font-semibold focus:outline-none dark:border-gray-700"
              >
                <option value="popularity">Popularity</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
                <option value="rating_desc">Top Rated</option>
                <option value="newest">New Arrivals</option>
              </select>
            </div>
          </div>

          {/* Skeletons Loading Mode */}
          {loading ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="animate-pulse rounded-2xl border border-border-color p-4 space-y-4">
                  <div className="h-[200px] w-full rounded-xl bg-slate-200 dark:bg-slate-800"></div>
                  <div className="h-4 w-1/3 bg-slate-200 dark:bg-slate-800 rounded"></div>
                  <div className="h-6 w-3/4 bg-slate-200 dark:bg-slate-800 rounded"></div>
                  <div className="h-4 w-1/4 bg-slate-200 dark:bg-slate-800 rounded"></div>
                  <div className="flex justify-between items-center pt-2">
                    <div className="h-6 w-1/3 bg-slate-200 dark:bg-slate-800 rounded"></div>
                    <div className="h-8 w-1/3 bg-slate-200 dark:bg-slate-800 rounded-full"></div>
                  </div>
                </div>
              ))}
            </div>
          ) : sortedProducts.length === 0 ? (
            /* Empty Results View */
            <div className="rounded-2xl border border-dashed border-border-color p-12 text-center space-y-4">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500">
                <AlertCircle className="h-6 w-6" />
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-base">No Products Found</h4>
                <p className="text-sm text-slate-500 max-w-sm mx-auto font-light">
                  We couldn't find matches for your selection. Try clearing filters or revising your query in standard search.
                </p>
              </div>
              <button 
                onClick={handleClearFilters}
                className="rounded-full bg-[#1A3E8C] px-5 py-2 text-xs font-bold text-white hover:bg-[#132E6B] dark:bg-[#FFC107] dark:text-[#1A3E8C]"
              >
                Clear All Filters
              </button>
            </div>
          ) : (
            /* Product Cards Grid */
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {sortedProducts.map((product) => {
                const discount = Math.round(((product.mrp - product.price) / product.mrp) * 100);
                const wishlisted = isInWishlist(product.id);

                return (
                  <div 
                    key={product.id}
                    className="group relative rounded-2xl border border-border-color bg-card-bg p-4 shadow-sm hover:shadow-md hover:border-[#1A3E8C]/20 dark:hover:border-[#FFC107]/20 transition-all duration-300 flex flex-col justify-between"
                  >
                    {/* Wishlist Button */}
                    <button
                      onClick={() => toggleWishlist(product)}
                      className={`absolute top-6 right-6 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm shadow-sm transition-transform duration-200 active:scale-90 ${
                        wishlisted ? 'text-red-500' : 'text-slate-400 hover:text-red-400'
                      }`}
                    >
                      <Heart className="h-4.5 w-4.5" fill={wishlisted ? "currentColor" : "none"} />
                    </button>

                    <div>
                      {/* Product Image */}
                      <Link href={`/products/${product.id}`} className="block relative h-[200px] w-full rounded-xl overflow-hidden bg-slate-100 mb-4">
                        <img
                          src={product.images[0]}
                          alt={product.name}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                          loading="lazy"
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
                        <h3 className="font-bold text-sm line-clamp-2 text-slate-800 dark:text-slate-200 group-hover:text-[#1A3E8C] dark:group-hover:text-[#FFC107] transition-colors">
                          <Link href={`/products/${product.id}`}>
                            {product.name}
                          </Link>
                        </h3>
                        
                        <div className="flex items-center space-x-1 pt-0.5">
                          <Star className="h-3 w-3 fill-[#FFC107] text-[#FFC107]" />
                          <span className="text-xs font-semibold">{product.rating}</span>
                        </div>
                      </div>
                    </div>

                    {/* Actions and Price */}
                    <div className="mt-4 flex items-center justify-between">
                      <div className="flex flex-col">
                        <div className="flex items-baseline space-x-1.5">
                          <span className="text-base font-extrabold text-slate-900 dark:text-white">
                            ₹{product.price.toLocaleString('en-IN')}
                          </span>
                          {discount > 0 && (
                            <span className="text-xs text-slate-400 line-through">
                              ₹{product.mrp.toLocaleString('en-IN')}
                            </span>
                          )}
                        </div>
                        <span className="text-[9px] text-[#1A3E8C] dark:text-[#FFC107] font-semibold tracking-wide">
                          {product.price >= 499 ? 'Free Delivery' : '+₹49 Delivery'}
                        </span>
                      </div>

                      <button
                        onClick={() => addItem(product, 1)}
                        className="flex items-center space-x-1 rounded-full bg-[#1A3E8C] px-3.5 py-2 text-xs font-bold text-white shadow-sm hover:bg-[#132E6B] dark:bg-[#FFC107] dark:text-[#1A3E8C] dark:hover:bg-[#E0A800] transition-colors"
                      >
                        <ShoppingCart className="h-3.5 w-3.5" />
                        <span>Add</span>
                      </button>
                    </div>

                  </div>
                );
              })}
            </div>
          )}

        </main>
      </div>

    </div>
  );
}
export default ProductsClientPage;
