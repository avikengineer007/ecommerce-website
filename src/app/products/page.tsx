import React, { Suspense } from 'react';
import { ProductsClientPage } from './ProductsClientPage';

export const dynamic = 'force-dynamic';

export default function ProductsPage() {
  return (
    <Suspense 
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-20 text-center space-y-4">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-slate-300 border-t-[#1A3E8C] mx-auto"></div>
          <p className="text-slate-500 font-medium">Loading catalog...</p>
        </div>
      }
    >
      <ProductsClientPage />
    </Suspense>
  );
}
