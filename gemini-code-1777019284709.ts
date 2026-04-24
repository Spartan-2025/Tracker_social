import { kv } from '@vercel/kv';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const items = await kv.get('sm-tracker-items') || [];
    return NextResponse.json(items);
  } catch (error) {
    // Fallback for local development if KV isn't set up yet
    return NextResponse.json([]);
  }
}

export async function POST(request: Request) {
  try {
    const items = await request.json();
    await kv.set('sm-tracker-items', items);
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to save data' }, { status: 500 });
  }
}