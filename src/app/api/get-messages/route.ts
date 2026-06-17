import { db } from '@/lib/db';
import { messages } from '@/lib/db/schema';
import { eq } from 'drizzle-orm';
import { NextResponse } from 'next/server';
import { DEMO_MODE, mockMessages } from '@/lib/demo-mode';

export const runtime = 'edge'; //making this function faster after deployment

export const POST = async (req: Request) => {
  try {
    const { chatId } = await req.json();
    
    if (DEMO_MODE) {
      return NextResponse.json(mockMessages[chatId] || []);
    }
    
    const _messages = await db
      .select()
      .from(messages)
      .where(eq(messages.chatId, chatId));
    return NextResponse.json(_messages);
  } catch (err) {
    console.error('Error in get-messages:', err);
    if (DEMO_MODE) {
      return NextResponse.json([]);
    }
    return NextResponse.json({ err: 'Internal error' }, { status: 500 });
  }
};
