import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/authOptions';
import { db } from '@/lib/db';

// Retrieve order history for current user
export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    const userId = session?.user ? (session.user as any).id : 'usr-guest';

    const orders = await db.order.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' }
    });

    return NextResponse.json({ orders });
  } catch (err: any) {
    console.error("Fetch orders API error:", err);
    return NextResponse.json({ error: "Failed to retrieve order history" }, { status: 500 });
  }
}

// Create a new order
export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    const userId = session?.user ? (session.user as any).id : 'usr-guest';

    const { items, total } = await req.json();

    if (!items || !total) {
      return NextResponse.json({ error: "Missing items or total pricing" }, { status: 400 });
    }

    const order = await db.order.create({
      data: {
        userId,
        items, // JSON array of cart items
        total,
        status: "Placed" // Initially placed
      }
    });

    return NextResponse.json({
      message: "Order placed successfully",
      order
    }, { status: 201 });

  } catch (err: any) {
    console.error("Create order API error:", err);
    return NextResponse.json({ error: "Failed to place order" }, { status: 500 });
  }
}
export const dynamic = 'force-dynamic';
