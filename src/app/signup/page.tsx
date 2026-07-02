'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { User, Mail, Lock, AlertCircle, ArrowLeft } from 'lucide-react';

export default function SignupPage() {
  const router = useRouter();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !password) return;

    if (password.length < 6) {
      setError("Password must be at least 6 characters long.");
      return;
    }

    setError('');
    setLoading(true);

    try {
      const response = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password })
      });

      const data = await response.json();

      if (response.ok) {
        // Redirect to login page on success
        router.push('/login?registered=true');
      } else {
        setError(data.error || "Failed to complete registration.");
      }
    } catch (err) {
      console.error("Signup error:", err);
      setError("An unexpected connection issue occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4 py-12 sm:px-6 lg:px-8 bg-slate-50/50 dark:bg-slate-950/20 font-sans">
      <div className="w-full max-w-md space-y-8 rounded-2xl border border-border-color bg-card-bg p-8 shadow-md">
        
        {/* Header */}
        <div className="text-center space-y-2">
          <Link href="/" className="inline-flex items-center space-x-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1A3E8C] text-[#FFC107] font-bold text-xl dark:bg-[#FFC107] dark:text-[#1A3E8C]">
              JK
            </div>
            <span className="text-2xl font-extrabold text-slate-900 dark:text-white">
              JKart<span className="text-[#FFC107]">.</span>
            </span>
          </Link>
          <h2 className="text-xl font-bold tracking-tight">Create your account</h2>
          <p className="text-xs text-slate-400 font-light">
            Fill in the details below to join JKart and unlock smart shopping.
          </p>
        </div>

        {/* Error notification banner */}
        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 dark:bg-red-950/20 dark:border-red-900/50 p-4 flex items-start space-x-3 text-xs text-red-800 dark:text-red-400">
            <AlertCircle className="h-5 w-5 shrink-0 text-red-500" />
            <div>
              <p className="font-bold">Registration Failed</p>
              <p className="mt-0.5 font-light">{error}</p>
            </div>
          </div>
        )}

        {/* Signup Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-3">
            
            {/* Name Input */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wide">Full Name</label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Rahul Sharma"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-lg border border-gray-300 bg-background px-3 py-2 pl-10 text-sm focus:outline-none dark:border-gray-700"
                  required
                />
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              </div>
            </div>

            {/* Email Input */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wide">Email Address</label>
              <div className="relative">
                <input
                  type="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-lg border border-gray-300 bg-background px-3 py-2 pl-10 text-sm focus:outline-none dark:border-gray-700"
                  required
                />
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              </div>
            </div>

            {/* Password Input */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wide">Password (Min. 6 chars)</label>
              <div className="relative">
                <input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-lg border border-gray-300 bg-background px-3 py-2 pl-10 text-sm focus:outline-none dark:border-gray-700"
                  required
                />
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              </div>
            </div>

          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center space-x-1.5 rounded-xl bg-[#1A3E8C] text-white hover:bg-[#132E6B] dark:bg-[#FFC107] dark:text-[#1A3E8C] dark:hover:bg-[#E0A800] py-3 text-sm font-extrabold shadow-sm transition-colors"
          >
            <span>{loading ? 'Creating account...' : 'Create Account'}</span>
          </button>
        </form>

        {/* Footer */}
        <div className="text-center text-xs text-slate-400 font-light flex items-center justify-center space-x-1 pt-2">
          <span>Already registered?</span>
          <Link href="/login" className="font-bold text-[#1A3E8C] dark:text-[#FFC107] hover:underline">
            Login Here
          </Link>
        </div>

      </div>
    </div>
  );
}
