import { NextRequest, NextResponse } from 'next/server';
import { generateProductSummary } from '@/lib/gemini';

export async function POST(req: NextRequest) {
  try {
    const { name, description, specs } = await req.json();
    if (!name || !description || !specs) {
      return NextResponse.json({ error: "Name, description, and specs are required" }, { status: 400 });
    }

    // Call AI summary generator
    const summary = await generateProductSummary(name, description, specs);
    
    return NextResponse.json({ summary });
  } catch (err: any) {
    console.error("Error in AI Summarization API:", err);
    return NextResponse.json({ error: "Failed to generate product summary" }, { status: 500 });
  }
}
export const dynamic = 'force-dynamic';
