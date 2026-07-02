import React, { Suspense } from 'react';
import { LoginClientPage } from './LoginClientPage';

export const dynamic = 'force-dynamic';

export default function LoginPage() {
  return (
    <Suspense 
      fallback={
        <div className="mx-auto max-w-md px-4 py-20 text-center space-y-4 font-sans">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-slate-300 border-t-[#1A3E8C] mx-auto"></div>
          <p className="text-slate-500 font-medium">Opening secure login...</p>
        </div>
      }
    >
      <LoginClientPage />
    </Suspense>
  );
}
