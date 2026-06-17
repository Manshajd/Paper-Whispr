import { Configuration, OpenAIApi } from 'openai-edge';
import { Message, OpenAIStream, StreamingTextResponse } from 'ai';
import { getContext } from '@/lib/context';
import { db } from '@/lib/db';
import { chats, messages as _messages } from '@/lib/db/schema';
import { eq } from 'drizzle-orm';
import { NextResponse } from 'next/server';
import { DEMO_MODE } from '@/lib/demo-mode';

export const runtime = 'edge';

const config = new Configuration({
  apiKey: process.env.OPENAI_API_KEY,
});

const openai = new OpenAIApi(config);

function createDemoStream(userMessage: string) {
  const demoResponses: Record<string, string> = {
    'What is artificial intelligence?':
      'Artificial Intelligence (AI) is the intelligence demonstrated by machines, as opposed to the natural intelligence displayed by animals and humans. AI research focuses on creating systems that perceive their environment and take actions to maximize their chances of success.',
    'What is machine learning?':
      'Machine Learning is a subset of artificial intelligence that enables systems to learn and improve from experience without being explicitly programmed.',
    'What are applications of AI?':
      'AI has applications in Healthcare, Finance, Transportation, Retail, Manufacturing, Education, and many other industries.',
  };

  let response =
    demoResponses[userMessage] ||
    `Demo response for: "${userMessage}". In production, this would use vector similarity search to find relevant PDF content and generate AI responses based on that context.`;

  const chunks = response.match(/[\s\S]{1,50}/g) || [response];

  const stream = new ReadableStream({
    async start(controller) {
      for (const chunk of chunks) {
        await new Promise((resolve) => setTimeout(resolve, 30));
        controller.enqueue(chunk);
      }
      controller.close();
    },
  });

  return stream;
}

export async function POST(req: Request) {
  try {
    const { messages, chatId } = await req.json();

    if (DEMO_MODE) {
      const lastMessage = messages[messages.length - 1];
      const stream = createDemoStream(lastMessage.content);
      return new StreamingTextResponse(stream);
    }

    const _chats = await db.select().from(chats).where(eq(chats.id, chatId));
    if (_chats.length != 1) {
      return NextResponse.json({ error: 'Chat not found' }, { status: 404 });
    }
    const fileKey = _chats[0].fileKey;
    const lastMessage = messages[messages.length - 1];
    const context = await getContext(lastMessage.content, fileKey);

    const prompt = {
      role: 'system',
      content: `AI assistant is a brand new, powerful, human-like artificial intelligence.
       The traits of AI include expert knowledge, helpfulness, cleverness, and articulateness.
       AI is a well-behaved and well-mannered individual.
       AI is always friendly, kind, and inspiring, and he is eager to provide vivid and thoughtful responses to the user.
       AI has the sum of all knowledge in their brain, and is able to accurately answer nearly any question about any topic in conversation.
       AI assistant is a big fan of Pinecone and Vercel.
       START CONTEXT BLOCK
       ${context}
       END OF CONTEXT BLOCK
       AI assistant will take into account any CONTEXT BLOCK that is provided in a conversation.
       If the context does not provide the answer to question, the AI assistant will say, "I'm sorry, but I don't know the answer to that question".
       AI assistant will not apologize for previous responses, but instead will indicated new information was gained.
       AI assistant will not invent anything that is not drawn directly from the context.
       `,
    };

    const res = await openai.createChatCompletion({
      model: 'gpt-3.5-turbo',
      messages: [
        prompt,
        ...messages.filter((message: Message) => message.role === 'user'),
      ],
      stream: true,
    });
    const stream = OpenAIStream(res, {
      onStart: async () => {
        await db.insert(_messages).values({
          chatId,
          content: lastMessage.content,
          role: 'user',
        });
      },
      onCompletion: async (completion) => {
        await db.insert(_messages).values({
          chatId,
          content: completion,
          role: 'system',
        });
      },
    });
    return new StreamingTextResponse(stream);
  } catch (err) {
    console.error('Chat route error:', err);
    return new NextResponse(JSON.stringify({ error: 'Internal server error' }), {
      status: 500,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  }
}
