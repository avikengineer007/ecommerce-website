import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { generateChatResponse } from '@/lib/gemini';

export async function POST(req: NextRequest) {
  try {
    const { message, history } = await req.json();
    if (!message) {
      return NextResponse.json({ error: "Message is required" }, { status: 400 });
    }

    // Fetch all products to give J-Buddy a full view of the catalog
    const products = await db.product.findMany();
    
    // Generate AI response
    const reply = await generateChatResponse(history || [], message, products);
    
    return NextResponse.json({ reply });
  } catch (err: any) {
    console.error("Error in AI Chat API:", err);
    return NextResponse.json({ error: "Failed to generate chat response" }, { status: 500 });
  }
}
export const dynamic = 'force-dynamic';
