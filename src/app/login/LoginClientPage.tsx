'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { signIn, useSession } from 'next-auth/react';
import { Lock, Mail, ArrowRight, AlertCircle, Sparkles, CheckCircle2 } from 'lucide-react';

export function LoginClientPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { status } = useSession();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [registeredSuccess, setRegisteredSuccess] = useState(false);

  // If already logged in, redirect home
  useEffect(() => {
    if (status === 'authenticated') {
      router.push('/');
    }
    if (searchParams.get('registered') === 'true') {
      setRegisteredSuccess(true);
    }
  }, [status, router, searchParams]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;

    setError('');
    setLoading(true);
    setRegisteredSuccess(false);

    try {
      const result = await signIn('credentials', {
        email,
        password,
        redirect: false, // handle response manually
      });

      if (result?.error) {
        setError(result.error);
      } else {
        router.push('/');
        router.refresh();
      }
    } catch (err) {
      console.error("Login failure:", err);
      setError("An unexpected error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4 py-12 sm:px-6 lg:px-8 bg-slate-50/50 dark:bg-slate-950/20 font-sans">
      <div className="w-full max-w-md space-y-8 rounded-2xl border border-border-color bg-card-bg p-8 shadow-md">
        
        {/* Branding header */}
        <div className="text-center space-y-2">
          <Link href="/" className="inline-flex items-center space-x-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1A3E8C] text-[#FFC107] font-bold text-xl dark:bg-[#FFC107] dark:text-[#1A3E8C]">
              JK
            </div>
            <span className="text-2xl font-extrabold text-slate-900 dark:text-white">
              JKart<span className="text-[#FFC107]">.</span>
            </span>
          </Link>
          <h2 className="text-xl font-bold tracking-tight">Sign in to your account</h2>
          <p className="text-xs text-slate-400 font-light">
            Welcome back! Enter your email and password to access JKart.
          </p>
        </div>

        {/* Success registration banner */}
        {registeredSuccess && (
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 dark:bg-emerald-950/20 dark:border-emerald-900/50 p-4 flex items-start space-x-3 text-xs text-emerald-800 dark:text-emerald-400">
            <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-500" />
            <div>
              <p className="font-bold">Registration Successful!</p>
              <p className="mt-0.5 font-light">You can now sign in using the password you set up.</p>
            </div>
          </div>
        )}

        {/* Error notification banner */}
        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 dark:bg-red-950/20 dark:border-red-900/50 p-4 flex items-start space-x-3 text-xs text-red-800 dark:text-red-400">
            <AlertCircle className="h-5 w-5 shrink-0 text-red-500" />
            <div>
              <p className="font-bold">Authentication Failed</p>
              <p className="mt-0.5 font-light">{error}</p>
            </div>
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-3">
            
            {/* Email input */}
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

            {/* Password input */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wide">Password</label>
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
            <span>{loading ? 'Signing in...' : 'Sign In'}</span>
          </button>
        </form>

        {/* Demo User Info */}
        <div className="rounded-xl bg-slate-100 dark:bg-slate-800 p-3.5 border border-border-color text-xs space-y-1">
          <p className="font-bold flex items-center space-x-1">
            <Sparkles className="h-3.5 w-3.5 text-[#1A3E8C] dark:text-[#FFC107]" />
            <span>Sandbox Admin Account</span>
          </p>
          <p className="text-slate-500 font-light">Email: <strong className="text-slate-700 dark:text-slate-300">admin@jkart.com</strong></p>
          <p className="text-slate-500 font-light">Password: <strong className="text-slate-700 dark:text-slate-300">password123</strong></p>
        </div>

        {/* Footer */}
        <div className="text-center text-xs text-slate-400 font-light">
          Don't have an account?{' '}
          <Link href="/signup" className="font-bold text-[#1A3E8C] dark:text-[#FFC107] hover:underline">
            Register for Free
          </Link>
        </div>

      </div>
    </div>
  );
}
