import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { parseSearchQuery } from '@/lib/gemini';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const query = searchParams.get('q') || '';
    if (!query.trim()) {
      return NextResponse.json({ products: [], filters: null });
    }

    // Call AI query parser
    const filters = await parseSearchQuery(query);
    
    // Construct DB queries
    const where: any = {};
    
    if (filters.category) {
      where.category = filters.category;
    }
    
    if (filters.brand) {
      where.brand = { equals: filters.brand, mode: 'insensitive' };
    }
    
    if (filters.minPrice !== null || filters.maxPrice !== null) {
      where.price = {};
      if (filters.minPrice !== null) where.price.gte = filters.minPrice;
      if (filters.maxPrice !== null) where.price.lte = filters.maxPrice;
    }
    
    if (filters.minRating !== null) {
      where.rating = { gte: filters.minRating };
    }

    // Keyword search if textQuery exists
    if (filters.textQuery && filters.textQuery.trim() !== '') {
      where.OR = [
        { name: { contains: filters.textQuery, mode: 'insensitive' } },
        { description: { contains: filters.textQuery, mode: 'insensitive' } }
      ];
    }

    const products = await db.product.findMany({ where });
    
    return NextResponse.json({ products, filters });
  } catch (err: any) {
    console.error("Error in AI Search API:", err);
    return NextResponse.json({ error: "Failed to parse and perform AI search" }, { status: 500 });
  }
}
export const dynamic = 'force-dynamic';
