import React from 'react';
import { notFound } from 'next/navigation';
import { db } from '@/lib/db';
import { ProductDetailClient } from './ProductDetailClient';

interface PageProps {
  params: Promise<{ id: string }> | { id: string };
}

export const dynamic = 'force-dynamic';

export default async function ProductDetailPage({ params }: PageProps) {
  // Await the params if it's a promise (standard in Next.js 15+)
  const resolvedParams = await params;
  const id = resolvedParams.id;

  const product = (await db.product.findUnique({
    where: { id }
  })) as any;

  if (!product) {
    notFound();
  }

  // Fetch similar products in same category
  const similarProducts = (await db.product.findMany({
    where: {
      category: product.category,
      NOT: { id: product.id }
    },
    take: 4
  })) as any[];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <ProductDetailClient 
        product={product} 
        similarProducts={similarProducts} 
      />
    </div>
  );
}
