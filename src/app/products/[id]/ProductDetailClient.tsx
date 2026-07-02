'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { 
  Star, 
  ShoppingCart, 
  Heart, 
  Sparkles, 
  Truck, 
  ShieldCheck, 
  RefreshCw, 
  Info,
  ChevronRight,
  Plus,
  Minus
} from 'lucide-react';
import { MockProduct, IMAGE_PLACEHOLDER } from '@/lib/mockProducts';
import { useCartStore } from '@/store/useCartStore';
import { useWishlistStore } from '@/store/useWishlistStore';

interface ProductDetailClientProps {
  product: MockProduct;
  similarProducts: MockProduct[];
}

export function ProductDetailClient({ product, similarProducts }: ProductDetailClientProps) {
  const router = useRouter();

  // Selected state options
  const [activeImage, setActiveImage] = useState(product.images[0]);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);

  // AI Summary state
  const [aiSummary, setAiSummary] = useState('');
  const [loadingSummary, setLoadingSummary] = useState(true);

  // Zustand Store integrations
  const addItem = useCartStore((state) => state.addItem);
  const toggleWishlist = useWishlistStore((state) => state.toggleWishlist);
  const isInWishlist = useWishlistStore((state) => state.isInWishlist);

  const discount = Math.round(((product.mrp - product.price) / product.mrp) * 100);
  const wishlisted = isInWishlist(product.id);

  // Fetch AI Product Summary from Gemini
  useEffect(() => {
    const fetchSummary = async () => {
      setLoadingSummary(true);
      try {
        const response = await fetch('/api/gemini/summarize', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: product.name,
            description: product.description,
            specs: product.specs
          })
        });
        const data = await response.json();
        if (response.ok && data.summary) {
          setAiSummary(data.summary);
        } else {
          setAiSummary("Could not generate summary at this time.");
        }
      } catch (err) {
        console.error("AI Summary API error:", err);
        setAiSummary("Unable to load AI summary. Please check your internet connection.");
      } finally {
        setLoadingSummary(false);
      }
    };

    fetchSummary();
  }, [product]);

  // Set default variants based on categories
  useEffect(() => {
    if (product.category === 'fashion') {
      setSelectedSize('M');
      setSelectedColor('Navy Blue');
    } else if (product.category === 'electronics') {
      setSelectedColor('Charcoal Black');
    }
  }, [product]);

  // Calculations for mock ratings breakdown
  const ratingBreakdown = [
    { stars: 5, percentage: 72 },
    { stars: 4, percentage: 18 },
    { stars: 3, percentage: 6 },
    { stars: 2, percentage: 3 },
    { stars: 1, percentage: 1 },
  ];

  // Mock Reviews List
  const mockReviews = [
    { id: 1, name: "Rahul Sharma", rating: 5, date: "12 May 2026", comment: "Outstanding product! The build quality is superb and it works exactly as described. Best purchase I have made in a while." },
    { id: 2, name: "Priya Patel", rating: 4, date: "02 June 2026", comment: "Very good value for money. Looks neat and feels high-quality. Shipping was fast (received within 2 days in Mumbai)." },
    { id: 3, name: "Anish K.", rating: 4, date: "24 June 2026", comment: "Really nice design and fits perfectly. Highly recommend it if you are looking for this range." },
  ];

  // Actions
  const handleAddToCart = () => {
    addItem(product, quantity, selectedSize || undefined, selectedColor || undefined);
  };

  const handleBuyNow = () => {
    addItem(product, quantity, selectedSize || undefined, selectedColor || undefined);
    router.push('/checkout');
  };

  return (
    <div className="space-y-12">
      
      {/* Breadcrumbs */}
      <nav className="flex items-center space-x-1.5 text-xs text-slate-400 font-light">
        <Link href="/" className="hover:text-slate-600">Home</Link>
        <ChevronRight className="h-3 w-3" />
        <Link href={`/products?category=${product.category}`} className="hover:text-slate-600 capitalize">{product.category}</Link>
        <ChevronRight className="h-3 w-3" />
        <span className="text-slate-600 truncate max-w-[200px] font-normal">{product.name}</span>
      </nav>

      {/* Product Hero block (Grid split: images / specs details) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        
        {/* Left Column: Images Gallery */}
        <div className="space-y-4">
          {/* Active Image container */}
          <div className="relative h-[300px] sm:h-[450px] w-full rounded-2xl overflow-hidden border border-border-color bg-white">
            <img
              src={activeImage}
              alt={product.name}
              className="h-full w-full object-cover"
              onError={(e) => { e.currentTarget.src = IMAGE_PLACEHOLDER; }}
            />
            {discount > 0 && (
              <span className="absolute top-4 left-4 rounded-md bg-red-600 px-3 py-1 text-xs font-bold text-white shadow-sm">
                {discount}% OFF
              </span>
            )}
            
            {/* Wishlist toggle */}
            <button
              onClick={() => toggleWishlist(product)}
              className={`absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 dark:bg-slate-800/90 shadow-md backdrop-blur-sm transition-colors ${
                wishlisted ? 'text-red-500' : 'text-slate-400 hover:text-red-400'
              }`}
            >
              <Heart className="h-5 w-5" fill={wishlisted ? "currentColor" : "none"} />
            </button>
          </div>

          {/* Thumbnails */}
          {product.images.length > 1 && (
            <div className="flex space-x-3">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(img)}
                  className={`h-16 w-16 sm:h-20 sm:w-20 rounded-xl overflow-hidden border-2 bg-white transition-all ${
                    activeImage === img ? 'border-[#1A3E8C] dark:border-[#FFC107]' : 'border-border-color hover:border-slate-400'
                  }`}
                >
                  <img src={img} alt="" className="h-full w-full object-cover" onError={(e) => { e.currentTarget.src = IMAGE_PLACEHOLDER; }} />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Configurations and Details */}
        <div className="space-y-6">
          <div className="space-y-2">
            <span className="inline-block text-xs uppercase font-extrabold text-slate-400 tracking-wider">
              {product.brand}
            </span>
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white leading-tight">
              {product.name}
            </h1>
            <div className="flex items-center space-x-2">
              <div className="flex items-center space-x-0.5 rounded bg-emerald-500 px-2 py-0.5 text-xs font-semibold text-white">
                <span>{product.rating}</span>
                <Star className="h-3 w-3 fill-white text-white" />
              </div>
              <span className="text-xs text-slate-400 font-light">| 134 Ratings & 48 Reviews</span>
            </div>
          </div>

          {/* Pricing */}
          <div className="p-4 bg-slate-50 dark:bg-slate-900/30 rounded-2xl border border-border-color space-y-2">
            <div className="flex items-baseline space-x-2.5">
              <span className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                ₹{product.price.toLocaleString('en-IN')}
              </span>
              <span className="text-sm text-slate-400 line-through">
                MRP: ₹{product.mrp.toLocaleString('en-IN')}
              </span>
              <span className="text-sm font-bold text-emerald-500">
                ({discount}% OFF)
              </span>
            </div>
            <p className="text-xs text-slate-400 font-light">
              Inclusive of all taxes. EMI starts at ₹{Math.round(product.price / 12)}/month.
            </p>
            
            {/* Stock status indicator */}
            <div className="pt-2 flex items-center space-x-2">
              <span className={`h-2.5 w-2.5 rounded-full ${product.stock > 0 ? 'bg-emerald-500' : 'bg-red-500'}`}></span>
              <span className="text-xs font-semibold">
                {product.stock > 0 ? `In Stock (${product.stock} units left)` : 'Out of Stock'}
              </span>
            </div>
          </div>

          {/* Varian Selectors (Conditioned on Category) */}
          <div className="space-y-4">
            
            {/* Color Selector */}
            {product.category === 'fashion' || product.category === 'electronics' ? (
              <div className="space-y-2">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wide">Select Color:</span>
                <div className="flex flex-wrap gap-2">
                  {['Charcoal Black', 'Navy Blue', 'Silver Grey'].map((col) => (
                    <button
                      key={col}
                      onClick={() => setSelectedColor(col)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-semibold border transition-all ${
                        selectedColor === col 
                          ? 'border-[#1A3E8C] bg-[#1A3E8C]/5 text-[#1A3E8C] dark:border-[#FFC107] dark:bg-[#FFC107]/5 dark:text-[#FFC107]' 
                          : 'border-border-color hover:border-slate-400'
                      }`}
                    >
                      {col}
                    </button>
                  ))}
                </div>
              </div>
            ) : null}

            {/* Size Selector */}
            {product.category === 'fashion' && (
              <div className="space-y-2">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wide">Select Size:</span>
                <div className="flex gap-2">
                  {['S', 'M', 'L', 'XL'].map((sz) => (
                    <button
                      key={sz}
                      onClick={() => setSelectedSize(sz)}
                      className={`h-9 w-9 flex items-center justify-center rounded-lg text-xs font-bold border transition-all ${
                        selectedSize === sz 
                          ? 'border-[#1A3E8C] bg-[#1A3E8C] text-white dark:border-[#FFC107] dark:bg-[#FFC107] dark:text-[#1A3E8C]' 
                          : 'border-border-color hover:border-slate-400'
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity Stepper */}
            <div className="space-y-2">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wide">Quantity:</span>
              <div className="flex items-center space-x-3">
                <div className="flex items-center rounded-lg border border-border-color">
                  <button 
                    onClick={() => setQuantity(q => Math.max(1, q - 1))}
                    className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="px-4 text-sm font-bold">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(q => Math.min(product.stock, q + 1))}
                    className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>

          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              onClick={handleAddToCart}
              className="flex-1 flex items-center justify-center space-x-2 rounded-xl border-2 border-[#1A3E8C] text-[#1A3E8C] dark:border-[#FFC107] dark:text-[#FFC107] py-3.5 text-sm font-extrabold hover:bg-slate-100 dark:hover:bg-slate-900/50 transition-colors shadow-sm"
            >
              <ShoppingCart className="h-4.5 w-4.5" />
              <span>Add to Cart</span>
            </button>
            <button
              onClick={handleBuyNow}
              className="flex-1 flex items-center justify-center space-x-2 rounded-xl bg-[#1A3E8C] text-white hover:bg-[#132E6B] dark:bg-[#FFC107] dark:text-[#1A3E8C] dark:hover:bg-[#E0A800] py-3.5 text-sm font-extrabold transition-colors shadow-sm"
            >
              Buy Now
            </button>
          </div>

          {/* Security & Support Tags */}
          <div className="grid grid-cols-3 gap-2 py-4 border-y border-border-color text-center">
            <div className="flex flex-col items-center justify-center space-y-1">
              <Truck className="h-5 w-5 text-slate-500" />
              <span className="text-[10px] text-slate-600 dark:text-slate-400 font-semibold leading-tight">Free Delivery above ₹499</span>
            </div>
            <div className="flex flex-col items-center justify-center space-y-1">
              <RefreshCw className="h-5 w-5 text-slate-500" />
              <span className="text-[10px] text-slate-600 dark:text-slate-400 font-semibold leading-tight">7-Day Easy Returns</span>
            </div>
            <div className="flex flex-col items-center justify-center space-y-1">
              <ShieldCheck className="h-5 w-5 text-slate-500" />
              <span className="text-[10px] text-slate-600 dark:text-slate-400 font-semibold leading-tight">1 Year Warranty</span>
            </div>
          </div>

        </div>

      </div>

      {/* GEMINI AI PRODUCT SMART SUMMARY */}
      <section className="rounded-2xl border border-purple-200 bg-gradient-to-br from-purple-50 via-white to-indigo-50 dark:from-purple-950/20 dark:via-slate-950/20 dark:to-indigo-950/20 dark:border-purple-900/50 p-6 space-y-3 relative overflow-hidden shadow-sm">
        
        {/* Sparkles background effect */}
        <div className="absolute right-4 top-4 text-purple-200 dark:text-purple-900/50 pointer-events-none">
          <Sparkles className="h-10 w-10" />
        </div>

        <div className="flex items-center space-x-2">
          <Sparkles className="h-5 w-5 text-purple-600 dark:text-purple-400" />
          <h3 className="font-extrabold text-sm text-purple-950 dark:text-purple-300 uppercase tracking-wider">
            AI Smart Summary
          </h3>
          <span className="rounded-full bg-purple-100 dark:bg-purple-950 px-2 py-0.5 text-[9px] font-bold text-purple-700 dark:text-purple-300">
            Powered by Gemini
          </span>
        </div>

        {loadingSummary ? (
          /* Loading Summary Skeleton */
          <div className="space-y-2 animate-pulse pt-1">
            <div className="h-4 w-full bg-purple-200/50 dark:bg-purple-900/40 rounded"></div>
            <div className="h-4 w-[90%] bg-purple-200/50 dark:bg-purple-900/40 rounded"></div>
            <div className="h-4 w-[60%] bg-purple-200/50 dark:bg-purple-900/40 rounded"></div>
          </div>
        ) : (
          <p className="text-sm text-slate-700 dark:text-slate-300 font-light leading-relaxed pt-1">
            {aiSummary}
          </p>
        )}
      </section>

      {/* PRODUCT HIGHLIGHTS & TECHNICAL SPECIFICATIONS */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-6">
        
        {/* Highlights */}
        <div className="space-y-4">
          <h3 className="text-lg font-extrabold">Product Description</h3>
          <p className="text-sm text-slate-600 dark:text-slate-400 font-light leading-relaxed">
            {product.description}
          </p>
        </div>

        {/* Specifications */}
        <div className="space-y-4">
          <h3 className="text-lg font-extrabold">Specifications</h3>
          <div className="rounded-2xl border border-border-color overflow-hidden">
            <table className="w-full text-left border-collapse">
              <tbody>
                {Object.entries(product.specs).map(([key, val], idx) => (
                  <tr 
                    key={idx} 
                    className="border-b border-border-color text-xs md:text-sm even:bg-slate-50 dark:even:bg-slate-900/20"
                  >
                    <td className="px-4 py-3 font-bold text-slate-400 uppercase tracking-wide w-1/3 shrink-0">{key}</td>
                    <td className="px-4 py-3 text-slate-700 dark:text-slate-300 font-light">{val}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </section>

      {/* RATINGS & REVIEWS SECTION */}
      <section className="space-y-6 pt-6 border-t border-border-color">
        <h3 className="text-lg font-extrabold">Ratings & Reviews</h3>
        
        <div className="flex flex-col md:flex-row gap-8">
          
          {/* Big number ratings overview */}
          <div className="flex flex-col justify-center items-center rounded-2xl border border-border-color p-6 text-center w-full md:w-[220px] bg-slate-50/50 dark:bg-slate-900/10 gap-1 shrink-0">
            <span className="text-4xl font-extrabold">{product.rating}</span>
            <div className="flex items-center space-x-0.5 text-[#FFC107]">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star 
                  key={s} 
                  className={`h-4.5 w-4.5 ${s <= Math.round(product.rating) ? 'fill-current' : 'text-slate-300'}`} 
                />
              ))}
            </div>
            <span className="text-xs text-slate-400 font-light mt-1">134 reviews</span>
          </div>

          {/* Progress Bars */}
          <div className="flex-grow space-y-2.5">
            {ratingBreakdown.map((row) => (
              <div key={row.stars} className="flex items-center text-xs sm:text-sm text-slate-500">
                <span className="w-8 shrink-0 font-medium">{row.stars} ★</span>
                <div className="mx-3 h-2.5 flex-1 rounded-full bg-slate-100 dark:bg-slate-800">
                  <div 
                    className="h-full rounded-full bg-emerald-500" 
                    style={{ width: `${row.percentage}%` }}
                  ></div>
                </div>
                <span className="w-10 text-right shrink-0 text-slate-400 font-light">{row.percentage}%</span>
              </div>
            ))}
          </div>

        </div>

        {/* Customer Comments list */}
        <div className="mt-8 space-y-6">
          <h4 className="font-bold text-sm text-slate-400 uppercase tracking-wider">Top Customer Reviews</h4>
          <div className="divide-y divide-border-color">
            {mockReviews.map((rev) => (
              <div key={rev.id} className="py-4 space-y-2">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <div className="flex items-center space-x-2">
                    <span className="font-bold text-slate-700 dark:text-slate-300">{rev.name}</span>
                    <div className="flex text-[#FFC107]">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star key={s} className={`h-3 w-3 ${s <= rev.rating ? 'fill-current' : 'text-slate-300'}`} />
                      ))}
                    </div>
                  </div>
                  <span className="font-light">{rev.date}</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 font-light leading-relaxed">
                  {rev.comment}
                </p>
              </div>
            ))}
          </div>
        </div>

      </section>

      {/* SIMILAR PRODUCTS SECTION */}
      {similarProducts.length > 0 && (
        <section className="space-y-6 pt-6 border-t border-border-color">
          <h3 className="text-lg font-extrabold flex items-center space-x-2">
            <span>Similar Products</span>
          </h3>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {similarProducts.map((p) => {
              const pDiscount = Math.round(((p.mrp - p.price) / p.mrp) * 100);
              return (
                <div 
                  key={p.id}
                  className="group relative rounded-2xl border border-border-color bg-card-bg p-4 shadow-sm hover:shadow-md hover:border-[#1A3E8C]/20 dark:hover:border-[#FFC107]/20 transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="relative h-[160px] w-full rounded-xl overflow-hidden bg-slate-100 mb-4">
                      <img
                        src={p.images[0]}
                        alt={p.name}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        onError={(e) => { e.currentTarget.src = IMAGE_PLACEHOLDER; }}
                      />
                      {pDiscount > 0 && (
                        <span className="absolute top-3 left-3 rounded-md bg-[#FFC107] px-2 py-0.5 text-[10px] font-bold text-[#1A3E8C] shadow-sm">
                          {pDiscount}% OFF
                        </span>
                      )}
                    </div>
                    <div className="space-y-1">
                      <span className="text-[10px] uppercase font-semibold text-slate-400 tracking-wider">
                        {p.brand}
                      </span>
                      <h4 className="font-bold text-xs line-clamp-2 text-slate-800 dark:text-slate-200 group-hover:text-[#1A3E8C] dark:group-hover:text-[#FFC107] transition-colors">
                        <Link href={`/products/${p.id}`}>
                          {p.name}
                        </Link>
                      </h4>
                      <div className="flex items-center space-x-1">
                        <Star className="h-3 w-3 fill-[#FFC107] text-[#FFC107]" />
                        <span className="text-xs font-semibold">{p.rating}★</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-sm font-extrabold text-slate-900 dark:text-white">
                      ₹{p.price.toLocaleString('en-IN')}
                    </span>
                    <Link
                      href={`/products/${p.id}`}
                      className="rounded-full bg-slate-100 hover:bg-[#1A3E8C] hover:text-white dark:bg-slate-800 dark:hover:bg-[#FFC107] dark:hover:text-[#1A3E8C] px-3 py-1 text-[11px] font-bold transition-colors"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

    </div>
  );
}
export default ProductDetailClient;
