'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  Trash2, 
  Minus, 
  Plus, 
  ShoppingCart, 
  ArrowRight, 
  Tag, 
  Info,
  CheckCircle,
  HelpCircle
} from 'lucide-react';
import { IMAGE_PLACEHOLDER } from '@/lib/mockProducts';
import { useCartStore } from '@/store/useCartStore';

export default function CartPage() {
  const [mounted, setMounted] = useState(false);
  const [couponInput, setCouponInput] = useState('');
  const [couponFeedback, setCouponFeedback] = useState<{ success: boolean; message: string } | null>(null);

  // Zustand Store
  const { 
    items, 
    coupon, 
    updateQuantity, 
    removeItem, 
    applyCoupon, 
    removeCoupon,
    getSubtotal, 
    getDiscount, 
    getDeliveryCharge, 
    getTotal 
  } = useCartStore();

  // Hydration fix
  useEffect(() => {
    setMounted(true);
    if (coupon) {
      setCouponInput(coupon.code);
    }
  }, [coupon]);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    const result = applyCoupon(couponInput);
    setCouponFeedback(result);
  };

  const handleRemoveCoupon = () => {
    removeCoupon();
    setCouponInput('');
    setCouponFeedback(null);
  };

  if (!mounted) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-20 text-center space-y-4">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-slate-300 border-t-[#1A3E8C] mx-auto"></div>
        <p className="text-slate-500 font-medium font-sans">Loading basket...</p>
      </div>
    );
  }

  // If cart is empty
  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-20 text-center space-y-6">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-slate-400">
          <ShoppingCart className="h-8 w-8" />
        </div>
        <div className="space-y-2">
          <h2 className="text-xl font-extrabold tracking-tight">Your Cart is Empty</h2>
          <p className="text-sm text-slate-500 font-light max-w-sm mx-auto">
            Looks like you haven't added anything to your cart yet. Explore our top categories to find something amazing!
          </p>
        </div>
        <Link
          href="/products"
          className="inline-flex items-center space-x-2 rounded-full bg-[#1A3E8C] px-6 py-3 text-sm font-bold text-white shadow hover:bg-[#132E6B] dark:bg-[#FFC107] dark:text-[#1A3E8C] dark:hover:bg-[#E0A800] transition-colors"
        >
          <span>Continue Shopping</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      
      {/* Title */}
      <h1 className="text-2xl font-extrabold tracking-tight">Shopping Cart ({items.length} items)</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* LEFT COLUMN: LINE ITEMS LIST */}
        <div className="lg:col-span-2 space-y-4">
          {items.map((item, index) => {
            const product = item.product;
            const lineItemDiscount = Math.round(((product.mrp - product.price) / product.mrp) * 100);
            
            return (
              <div 
                key={`${product.id}-${item.selectedSize || ''}-${item.selectedColor || ''}`}
                className="flex flex-col sm:flex-row rounded-2xl border border-border-color bg-card-bg p-4 gap-4 justify-between transition-all duration-300"
              >
                
                {/* Product Image & Meta */}
                <div className="flex gap-4">
                  <div className="h-20 w-20 sm:h-24 sm:w-24 shrink-0 rounded-xl overflow-hidden bg-slate-100 border border-border-color">
                    <img 
                      src={product.images[0]} 
                      alt={product.name} 
                      className="h-full w-full object-cover"
                      onError={(e) => { e.currentTarget.src = IMAGE_PLACEHOLDER; }}
                    />
                  </div>
                  <div className="space-y-1">
                    <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                      {product.brand}
                    </span>
                    <h3 className="font-bold text-sm text-slate-800 dark:text-slate-200 hover:text-[#1A3E8C] dark:hover:text-[#FFC107] transition-colors">
                      <Link href={`/products/${product.id}`}>
                        {product.name}
                      </Link>
                    </h3>
                    
                    {/* Variants if any */}
                    <div className="flex flex-wrap gap-1.5 pt-1 text-[10px] text-slate-500 font-medium">
                      {item.selectedSize && (
                        <span className="bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded">
                          Size: <strong>{item.selectedSize}</strong>
                        </span>
                      )}
                      {item.selectedColor && (
                        <span className="bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded">
                          Color: <strong>{item.selectedColor}</strong>
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Controls and Price details */}
                <div className="flex flex-row sm:flex-col justify-between items-center sm:items-end gap-3 shrink-0 pt-3 sm:pt-0 border-t sm:border-t-0 border-border-color border-dashed">
                  
                  {/* Price info */}
                  <div className="text-left sm:text-right space-y-0.5">
                    <div className="flex items-baseline space-x-1.5">
                      <span className="text-base font-extrabold text-slate-900 dark:text-white">
                        ₹{(product.price * item.quantity).toLocaleString('en-IN')}
                      </span>
                      {lineItemDiscount > 0 && (
                        <span className="text-xs text-slate-400 line-through">
                          ₹{(product.mrp * item.quantity).toLocaleString('en-IN')}
                        </span>
                      )}
                    </div>
                    {item.quantity > 1 && (
                      <span className="text-[10px] text-slate-400 font-light block">
                        (₹{product.price} each)
                      </span>
                    )}
                  </div>

                  {/* Quantity Stepper & Remove */}
                  <div className="flex items-center space-x-3">
                    <div className="flex items-center rounded-lg border border-border-color bg-background">
                      <button 
                        onClick={() => updateQuantity(product.id, item.quantity - 1, item.selectedSize, item.selectedColor)}
                        className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="px-2.5 text-xs font-bold">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(product.id, item.quantity + 1, item.selectedSize, item.selectedColor)}
                        className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                        aria-label="Increase quantity"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>

                    <button 
                      onClick={() => removeItem(product.id, item.selectedSize, item.selectedColor)}
                      className="rounded-lg p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 transition-all"
                      title="Remove product"
                    >
                      <Trash2 className="h-4.5 w-4.5" />
                    </button>
                  </div>

                </div>

              </div>
            );
          })}
        </div>

        {/* RIGHT COLUMN: PRICE SUMMARY & PROMO CHECKOUT */}
        <div className="space-y-6">
          
          {/* Coupon application container */}
          <div className="rounded-2xl border border-border-color bg-card-bg p-5 shadow-sm space-y-4">
            <h3 className="font-bold text-sm flex items-center space-x-2">
              <Tag className="h-4 w-4 text-[#1A3E8C] dark:text-[#FFC107]" />
              <span>Apply Promo Coupon</span>
            </h3>

            {coupon ? (
              <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/50 p-3 flex justify-between items-center text-xs">
                <div>
                  <p className="font-bold text-emerald-800 dark:text-emerald-400">Coupon applied: {coupon.code}</p>
                  <p className="text-[10px] text-emerald-600 dark:text-emerald-500 mt-0.5">You are saving {coupon.discountPercent}% on items!</p>
                </div>
                <button 
                  onClick={handleRemoveCoupon}
                  className="text-red-500 hover:text-red-700 font-bold uppercase text-[10px] tracking-wide"
                >
                  Remove
                </button>
              </div>
            ) : (
              <form onSubmit={handleApplyCoupon} className="flex space-x-2">
                <input 
                  type="text" 
                  placeholder="Enter code (e.g. JKART20)" 
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                  className="flex-grow rounded-lg border border-gray-300 bg-background px-3 py-2 text-xs font-semibold focus:outline-none dark:border-gray-700 uppercase"
                />
                <button 
                  type="submit" 
                  className="rounded-lg bg-slate-800 text-white hover:bg-slate-900 px-4 text-xs font-bold dark:bg-slate-700"
                >
                  Apply
                </button>
              </form>
            )}

            {/* Error / Success Feedback */}
            {couponFeedback && !coupon && (
              <p className="text-[11px] text-red-500 font-semibold">{couponFeedback.message}</p>
            )}
            
            {/* Suggested coupons */}
            {!coupon && (
              <div className="text-[11px] text-slate-400 font-light space-y-1">
                <p>Try these standard codes at checkout:</p>
                <div className="flex gap-2 pt-1.5 flex-wrap">
                  <button 
                    onClick={() => { setCouponInput('JKART20'); applyCoupon('JKART20'); }}
                    className="border border-dashed border-gray-300 dark:border-gray-700 rounded px-2 py-0.5 font-mono text-[10px] font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-50"
                  >
                    JKART20 (20% Off)
                  </button>
                  <button 
                    onClick={() => { setCouponInput('WELCOME10'); applyCoupon('WELCOME10'); }}
                    className="border border-dashed border-gray-300 dark:border-gray-700 rounded px-2 py-0.5 font-mono text-[10px] font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-50"
                  >
                    WELCOME10 (10% Off)
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Pricing Summary */}
          <div className="rounded-2xl border border-border-color bg-card-bg p-5 shadow-sm space-y-4">
            <h3 className="font-bold text-sm pb-2 border-b border-border-color">Price Details</h3>
            
            <div className="space-y-2 text-sm text-slate-600 dark:text-slate-400 font-light">
              <div className="flex justify-between">
                <span>Price (Subtotal)</span>
                <span className="text-slate-800 dark:text-slate-200">₹{getSubtotal().toLocaleString('en-IN')}</span>
              </div>
              {coupon && (
                <div className="flex justify-between text-emerald-500 font-semibold">
                  <span>Discount ({coupon.discountPercent}%)</span>
                  <span>- ₹{getDiscount().toLocaleString('en-IN')}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Delivery Charges</span>
                <span className="text-slate-800 dark:text-slate-200">
                  {getDeliveryCharge() === 0 ? (
                    <span className="text-emerald-500 font-semibold">FREE</span>
                  ) : (
                    `₹${getDeliveryCharge()}`
                  )}
                </span>
              </div>
              
              {/* Delivery helper text */}
              {getDeliveryCharge() > 0 && (
                <p className="text-[10px] text-[#1A3E8C] dark:text-[#FFC107] font-semibold tracking-wide">
                  Add ₹{Math.max(1, 499 - (getSubtotal() - getDiscount()))} more to buy for FREE Delivery!
                </p>
              )}
            </div>

            <div className="pt-4 border-t border-border-color flex justify-between items-baseline">
              <span className="font-extrabold text-base">Total Amount</span>
              <span className="text-xl sm:text-2xl font-extrabold text-[#1A3E8C] dark:text-[#FFC107]">
                ₹{getTotal().toLocaleString('en-IN')}
              </span>
            </div>

            <Link
              href="/checkout"
              className="w-full flex items-center justify-center space-x-2 rounded-xl bg-[#1A3E8C] text-white hover:bg-[#132E6B] dark:bg-[#FFC107] dark:text-[#1A3E8C] dark:hover:bg-[#E0A800] py-3.5 text-sm font-extrabold shadow-sm transition-colors text-center"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="h-4.5 w-4.5" />
            </Link>
          </div>

        </div>

      </div>

    </div>
  );
}
