'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useSession, signOut } from 'next-auth/react';
import { 
  ShoppingCart, 
  Heart, 
  User, 
  Search, 
  Sparkles, 
  Sun, 
  Moon, 
  Menu, 
  X,
  LogOut,
  ShoppingBag,
  UserCheck
} from 'lucide-react';
import { useCartStore } from '@/store/useCartStore';
import { useWishlistStore } from '@/store/useWishlistStore';
import { useTheme } from './Providers';

export function Navbar() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { data: session } = useSession();
  const { theme, toggleTheme } = useTheme();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Zustand states
  const cartItemsCount = useCartStore((state) => state.getItemCount());
  const wishlistItemsCount = useWishlistStore((state) => state.items.length);

  // Hydration fix
  useEffect(() => {
    setMounted(true);
    const q = searchParams.get('search') || '';
    setSearchQuery(q);
  }, [searchParams]);

  const handleSearchSubmit = (e: React.FormEvent, isAISearch: boolean) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    if (isAISearch) {
      router.push(`/products?search=${encodeURIComponent(searchQuery)}&ai=true`);
    } else {
      router.push(`/products?search=${encodeURIComponent(searchQuery)}`);
    }
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border-color bg-card-bg/85 backdrop-blur-md transition-colors duration-300">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* LOGO */}
        <Link href="/" className="flex items-center space-x-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1A3E8C] text-[#FFC107] font-bold text-xl shadow-md dark:bg-[#FFC107] dark:text-[#1A3E8C]">
            JK
          </div>
          <span className="text-2xl font-extrabold tracking-tight text-[#1A3E8C] dark:text-white">
            JKart<span className="text-[#FFC107]">.</span>
          </span>
        </Link>

        {/* SEARCH BAR (DESKTOP) */}
        <form 
          onSubmit={(e) => handleSearchSubmit(e, false)}
          className="hidden max-w-md flex-1 px-8 md:flex"
        >
          <div className="relative w-full">
            <input
              type="text"
              placeholder="Search products, brands, or try AI query..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-full border border-gray-300 bg-background px-4 py-2 pl-5 pr-24 text-sm focus:border-[#1A3E8C] focus:outline-none dark:border-gray-700 dark:focus:border-[#FFC107]"
            />
            <div className="absolute right-1 top-1/2 flex -translate-y-1/2 items-center space-x-1 pr-1">
              <button
                type="submit"
                className="rounded-full p-1.5 text-gray-500 hover:bg-gray-100 hover:text-[#1A3E8C] dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-[#FFC107]"
                title="Standard Search"
              >
                <Search className="h-4.5 w-4.5" />
              </button>
              <button
                type="button"
                onClick={(e) => handleSearchSubmit(e, true)}
                className="flex items-center space-x-0.5 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 px-2.5 py-1 text-xs font-medium text-white shadow-sm hover:from-purple-700 hover:to-indigo-700"
                title="AI Natural Language Search"
              >
                <Sparkles className="h-3 w-3" />
                <span>AI</span>
              </button>
            </div>
          </div>
        </form>

        {/* ACTIONS */}
        <div className="hidden items-center space-x-6 md:flex">
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="rounded-full p-2 text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800 transition-colors"
            aria-label="Toggle Theme"
          >
            {!mounted ? (
              <div className="h-5 w-5" />
            ) : theme === 'dark' ? (
              <Sun className="h-5 w-5" />
            ) : (
              <Moon className="h-5 w-5" />
            )}
          </button>

          {/* Wishlist */}
          <Link href="/wishlist" className="relative p-2 text-gray-600 hover:text-red-500 dark:text-gray-300 dark:hover:text-red-400 transition-colors">
            <Heart className="h-5.5 w-5.5" />
            {mounted && wishlistItemsCount > 0 && (
              <span className="absolute top-0 right-0 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
                {wishlistItemsCount}
              </span>
            )}
          </Link>

          {/* Cart */}
          <Link href="/cart" className="relative p-2 text-gray-600 hover:text-[#1A3E8C] dark:text-gray-300 dark:hover:text-[#FFC107] transition-colors">
            <ShoppingCart className="h-5.5 w-5.5" />
            {mounted && cartItemsCount > 0 && (
              <span className="absolute top-0 right-0 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-[#FFC107] text-[10px] font-bold text-[#1A3E8C]">
                {cartItemsCount}
              </span>
            )}
          </Link>

          {/* Account */}
          {session ? (
            <div className="group relative">
              <button className="flex items-center space-x-1.5 rounded-full bg-gray-100 px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-gray-700">
                <UserCheck className="h-4 w-4" />
                <span className="max-w-[80px] truncate">{session.user?.name}</span>
              </button>
              <div className="absolute right-0 top-full mt-2 w-48 origin-top-right rounded-xl border border-border-color bg-card-bg p-2 shadow-lg scale-0 group-hover:scale-100 transition-transform duration-100 ease-out origin-top">
                <Link href="/account" className="block rounded-lg px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800">
                  Profile Details
                </Link>
                <Link href="/orders" className="block rounded-lg px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800">
                  Order History
                </Link>
                <button
                  onClick={() => signOut({ callbackUrl: '/' })}
                  className="flex w-full items-center space-x-2 rounded-lg px-4 py-2 text-left text-sm text-red-500 hover:bg-red-50/50 dark:hover:bg-red-950/20"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Logout</span>
                </button>
              </div>
            </div>
          ) : (
            <Link
              href="/login"
              className="flex items-center space-x-1.5 rounded-full bg-[#1A3E8C] px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-[#132E6B] dark:bg-[#FFC107] dark:text-[#1A3E8C] dark:hover:bg-[#E0A800] transition-colors"
            >
              <User className="h-4 w-4" />
              <span>Login</span>
            </Link>
          )}
        </div>

        {/* MOBILE NAVIGATION */}
        <div className="flex items-center space-x-4 md:hidden">
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="rounded-full p-2 text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
          >
            {!mounted ? (
              <div className="h-5 w-5" />
            ) : theme === 'dark' ? (
              <Sun className="h-5 w-5" />
            ) : (
              <Moon className="h-5 w-5" />
            )}
          </button>

          {/* Cart Icon */}
          <Link href="/cart" className="relative p-2 text-gray-600 dark:text-gray-300">
            <ShoppingCart className="h-5.5 w-5.5" />
            {mounted && cartItemsCount > 0 && (
              <span className="absolute top-0 right-0 flex h-4 w-4 items-center justify-center rounded-full bg-[#FFC107] text-[9px] font-bold text-[#1A3E8C]">
                {cartItemsCount}
              </span>
            )}
          </Link>

          {/* Mobile Drawer Trigger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="rounded-lg p-2 text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* MOBILE DRAWER */}
      {mobileMenuOpen && (
        <div className="border-t border-border-color bg-card-bg px-4 py-4 md:hidden transition-colors duration-300">
          {/* Search bar inside drawer */}
          <form 
            onSubmit={(e) => handleSearchSubmit(e, false)}
            className="mb-4 relative"
          >
            <input
              type="text"
              placeholder="Search products, categories, or try AI..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-full border border-gray-300 bg-background px-4 py-2 pl-4 pr-24 text-sm focus:outline-none dark:border-gray-700"
            />
            <div className="absolute right-1 top-1/2 flex -translate-y-1/2 items-center space-x-1 pr-1">
              <button type="submit" className="rounded-full p-1 text-gray-500">
                <Search className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={(e) => handleSearchSubmit(e, true)}
                className="flex items-center space-x-0.5 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 px-2 py-0.5 text-[10px] font-medium text-white shadow-sm"
              >
                <Sparkles className="h-2.5 w-2.5" />
                <span>AI</span>
              </button>
            </div>
          </form>

          {/* Nav links */}
          <nav className="flex flex-col space-y-3">
            <Link 
              href="/products" 
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center space-x-2 rounded-lg p-2 text-sm font-medium text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
            >
              <ShoppingBag className="h-4.5 w-4.5" />
              <span>All Products</span>
            </Link>
            <Link 
              href="/wishlist" 
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center space-x-2 rounded-lg p-2 text-sm font-medium text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
            >
              <Heart className="h-4.5 w-4.5 text-red-500" />
              <span>Wishlist ({wishlistItemsCount})</span>
            </Link>

            {session ? (
              <>
                <Link 
                  href="/account" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center space-x-2 rounded-lg p-2 text-sm font-medium text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
                >
                  <User className="h-4.5 w-4.5" />
                  <span>My Account ({session.user?.name})</span>
                </Link>
                <Link 
                  href="/orders" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center space-x-2 rounded-lg p-2 text-sm font-medium text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
                >
                  <ShoppingBag className="h-4.5 w-4.5" />
                  <span>My Orders</span>
                </Link>
                <button
                  onClick={() => {
                    signOut({ callbackUrl: '/' });
                    setMobileMenuOpen(false);
                  }}
                  className="flex w-full items-center space-x-2 rounded-lg p-2 text-left text-sm font-medium text-red-500 hover:bg-red-50/50 dark:hover:bg-red-950/20"
                >
                  <LogOut className="h-4.5 w-4.5" />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <Link
                href="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center space-x-2 rounded-full bg-[#1A3E8C] px-4 py-2 text-center text-sm font-medium text-white dark:bg-[#FFC107] dark:text-[#1A3E8C]"
              >
                <User className="h-4.5 w-4.5" />
                <span>Login / Sign Up</span>
              </Link>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
export default Navbar;
