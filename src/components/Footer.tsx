'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Send, CreditCard, ShieldCheck, RefreshCw, Truck } from 'lucide-react';

export function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="bg-slate-900 text-slate-300 transition-colors duration-300">
      
      {/* Top values section */}
      <div className="border-b border-slate-800 bg-slate-950">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="flex items-center space-x-3">
              <div className="rounded-lg bg-slate-800 p-2 text-[#FFC107]">
                <Truck className="h-6 w-6" />
              </div>
              <div>
                <h4 className="font-semibold text-white">Free & Fast Delivery</h4>
                <p className="text-xs text-slate-400">On all orders above ₹499</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="rounded-lg bg-slate-800 p-2 text-[#FFC107]">
                <RefreshCw className="h-6 w-6" />
              </div>
              <div>
                <h4 className="font-semibold text-white">7-Day Easy Returns</h4>
                <p className="text-xs text-slate-400">Hassle-free refund/replacement</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="rounded-lg bg-slate-800 p-2 text-[#FFC107]">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <div>
                <h4 className="font-semibold text-white">100% Safe Payments</h4>
                <p className="text-xs text-slate-400">Secured transaction gateways</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="rounded-lg bg-slate-800 p-2 text-[#FFC107]">
                <CreditCard className="h-6 w-6" />
              </div>
              <div>
                <h4 className="font-semibold text-white">Cash on Delivery</h4>
                <p className="text-xs text-slate-400">Available across major pin codes</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links & Newsletter */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          
          {/* Logo & About */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center space-x-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FFC107] text-[#1A3E8C] font-bold text-base shadow-sm">
                JK
              </div>
              <span className="text-xl font-bold tracking-tight text-white">
                JKart<span className="text-[#FFC107]">.</span>
              </span>
            </Link>
            <p className="text-sm text-slate-400">
              JKart — Shop Smart, Shop Fast. Delivering high-quality products directly to your doorstep. Powered by advanced AI assistance.
            </p>
          </div>

          {/* Catalog Categories */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Shop Categories</h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><Link href="/products?category=electronics" className="hover:text-white transition-colors">Electronics</Link></li>
              <li><Link href="/products?category=fashion" className="hover:text-white transition-colors">Fashion Apparel</Link></li>
              <li><Link href="/products?category=home" className="hover:text-white transition-colors">Home & Kitchen</Link></li>
              <li><Link href="/products?category=grocery" className="hover:text-white transition-colors">Groceries</Link></li>
              <li><Link href="/products?category=beauty" className="hover:text-white transition-colors">Beauty & Cosmetics</Link></li>
            </ul>
          </div>

          {/* Quick Support Links */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Customer Support</h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><Link href="/orders" className="hover:text-white transition-colors">Track Your Order</Link></li>
              <li><Link href="/account" className="hover:text-white transition-colors">My Profile</Link></li>
              <li><Link href="/cart" className="hover:text-white transition-colors">Shopping Basket</Link></li>
              <li><span className="cursor-pointer hover:text-white transition-colors">Returns & Refunds FAQ</span></li>
              <li><span className="cursor-pointer hover:text-white transition-colors">Terms of Service</span></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Stay Updated</h3>
            <p className="text-sm text-slate-400 mb-4">Subscribe to receive exclusive deals, discount coupons, and new product announcements.</p>
            {subscribed ? (
              <p className="text-sm text-emerald-400 font-medium">✓ Thank you for subscribing!</p>
            ) : (
              <form onSubmit={handleSubscribe} className="flex">
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-l-lg border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-white placeholder-slate-500 focus:border-[#FFC107] focus:outline-none"
                  required
                />
                <button
                  type="submit"
                  className="rounded-r-lg bg-[#FFC107] px-3 text-slate-900 hover:bg-[#E0A800] transition-colors"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>

        </div>

        {/* Bottom copyright and payment icons */}
        <div className="mt-12 border-t border-slate-800 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 space-y-4 sm:space-y-0">
          <p>© {new Date().getFullYear()} JKart E-commerce. All rights reserved. Shop Smart, Shop Fast.</p>
          <div className="flex items-center space-x-3">
            <span className="text-[10px] text-slate-600 uppercase font-semibold">We Accept:</span>
            <div className="flex space-x-2">
              <span className="rounded bg-slate-800 px-2 py-1 text-[9px] font-bold text-white tracking-widest">UPI</span>
              <span className="rounded bg-slate-800 px-2 py-1 text-[9px] font-bold text-white tracking-widest">VISA</span>
              <span className="rounded bg-slate-800 px-2 py-1 text-[9px] font-bold text-white tracking-widest">RUPAY</span>
              <span className="rounded bg-slate-800 px-2 py-1 text-[9px] font-bold text-white tracking-widest">COD</span>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
}
export default Footer;
