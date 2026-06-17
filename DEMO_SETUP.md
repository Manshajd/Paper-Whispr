# Paper Whispr - Interview Demo Setup Guide

## Quick Start (3 Steps)

### Step 1: Environment Already Setup ✅
`.env.local` file created with demo keys

### Step 2: Apply Demo Patches
We need to mock the APIs so they don't require real credentials. Run these commands:

```bash
# Copy demo configuration
cp next.config.ts next.config.ts.backup
```

### Step 3: Start the App

```bash
npm run dev
# OR
npm run build && npm start
```

Open: http://localhost:3000

---

## What To Expect

### Homepage
- You'll see "Paper Whispr" title
- Two buttons:
  - "Unlock AI-Powered Reading" (login)
  - File upload area after login

### Authentication
- Click "Unlock AI-Powered Reading"
- Clerk will show (may have errors - that's OK for demo)
- Or: Skip and use the mock mode below

### File Upload
- Drag & drop a PDF
- Shows loading spinner
- Shows error about S3 (expected without real AWS key)

### Chat Interface
- Shows mock chat messages
- Input field to type questions
- Mock responses returned

---

## Issues You'll Face & How to Fix Them

### Issue 1: "Clerk Configuration Error"
**Why**: Clerk keys are demo/invalid
**Fix**: 
- Either ignore the error and proceed
- Or disable Clerk auth entirely (see below)

**To Disable Clerk for Demo:**
Edit `src/middleware.ts`:
```typescript
// Comment out or modify to skip auth
// export default clerkMiddleware();
```

Edit `src/app/page.tsx`:
```typescript
// Replace clerk auth check with:
const userId = "demo-user-123";  // Mock user
const isAuth = true;
```

### Issue 2: S3 Upload Fails
**Why**: AWS credentials are fake
**Fix**: File upload won't work, but UI shows the flow

**To Mock File Upload:**
Edit `src/components/fileUpload.tsx`:
```typescript
// Replace the upload logic with:
onSuccess: ({ chat_id }) => {
  // Instead of real upload, just navigate
  toast.success('Chat created (demo)');
  route.push(`chat/1`);  // Go to demo chat
},
```

### Issue 3: Database Connection Error
**Why**: PostgreSQL not running, DATABASE_URL is SQLite file
**Fix**: The app will error on database operations

**To Fix - Use Prisma Mock:**
Create `src/lib/db/mock.ts`:
```typescript
export const mockDB = {
  chats: [
    {
      id: 1,
      pdfName: "AI_Fundamentals.pdf",
      pdfUrl: "#",
      userId: "demo-user-123",
      fileKey: "demo-file-1",
      createdAt: new Date(),
    },
  ],
  messages: [
    {
      id: 1,
      chatId: 1,
      content: "What is Machine Learning?",
      role: "user",
      createdAt: new Date(),
    },
    {
      id: 2,
      chatId: 1,
      content: "Machine Learning is a subset of AI that enables systems to learn and improve from experience...",
      role: "system",
      createdAt: new Date(),
    },
  ],
};
```

---

## Fastest Demo (Mock Everything)

If you want the cleanest demo without any API errors:

### Step 1: Create `src/lib/demo-mode.ts`
```typescript
// Enable demo mode
export const DEMO_MODE = true;

export const mockChats = [
  {
    id: 1,
    pdfName: "Introduction to AI.pdf",
    userId: "demo-user",
    fileKey: "demo-1",
    pdfUrl: "#",
    createdAt: new Date(),
  },
];

export const mockMessages = {
  1: [
    {
      id: 1,
      chatId: 1,
      content: "What is artificial intelligence?",
      role: "user",
      createdAt: new Date(),
    },
    {
      id: 2,
      chatId: 1,
      content: "Artificial Intelligence (AI) is the intelligence demonstrated by machines, as opposed to the natural intelligence displayed by animals and humans. AI research has been defined as the field of study of intelligent agents, which refers to any system that perceives its environment and takes actions that maximize its chance of success at some goal.",
      role: "system",
      createdAt: new Date(),
    },
    {
      id: 3,
      chatId: 1,
      content: "What are the applications of AI?",
      role: "user",
      createdAt: new Date(),
    },
    {
      id: 4,
      chatId: 1,
      content: "AI has numerous applications across industries:\n1. Healthcare - Diagnosis and treatment planning\n2. Finance - Risk assessment and fraud detection\n3. Transportation - Autonomous vehicles\n4. Retail - Customer service chatbots\n5. Manufacturing - Predictive maintenance\n6. Education - Personalized learning\n7. Entertainment - Recommendation systems",
      role: "system",
      createdAt: new Date(),
    },
  ],
};
```

### Step 2: Modify `src/app/api/chat/route.ts`
```typescript
import { DEMO_MODE, mockMessages } from '@/lib/demo-mode';

export async function POST(req: Request) {
  try {
    if (DEMO_MODE) {
      const { messages, chatId } = await req.json();
      const demoResponse = {
        content: "This is a demo response. In production, this would be an AI response based on the PDF content retrieved from Pinecone vector database.",
      };
      
      return new Response(
        JSON.stringify(demoResponse),
        { status: 200 }
      );
    }
    
    // ... rest of original code
  } catch (err) {
    console.error('Chat route error:', err);
    return new NextResponse(
      JSON.stringify({ error: 'Internal server error' }),
      { status: 500 }
    );
  }
}
```

### Step 3: Modify `src/app/api/get-messages/route.ts`
```typescript
import { DEMO_MODE, mockMessages } from '@/lib/demo-mode';

export async function POST(req: Request) {
  try {
    if (DEMO_MODE) {
      const { chatId } = await req.json();
      return Response.json(mockMessages[chatId] || []);
    }
    
    // ... rest of original code
  } catch (err) {
    return NextResponse.json({ err: 'Internal error' }, { status: 500 });
  }
}
```

---

## Manual Testing Checklist

Test these flows:

- [ ] **Homepage Loads**
  - Opens at localhost:3000
  - Shows "Paper Whispr" title
  - Shows "Turn PDFs into conversations" text

- [ ] **File Upload Component Visible**
  - "Drop your PDF here" text visible
  - Drag & drop area highlighted

- [ ] **Chat Page Loads**
  - Navigate to /chat/1 directly in URL
  - Shows chat interface with message list
  - Shows input field at bottom

- [ ] **Send Message Works**
  - Type message in input field
  - Click send button
  - Message appears in chat (even if mock response)

- [ ] **Responsive Design**
  - App works on desktop
  - Sidebar shows on large screens
  - Mobile-friendly on small screens

---

## What To Tell The Interviewer

**Opening:**
"I've set up a demo mode that shows the UI and flow without needing to buy API keys. Here's what we're looking at:

**Demo Features:**
1. Homepage - Shows how users authenticate and see previous chats
2. File Upload - Shows the drag-drop interface for PDFs
3. Chat Interface - Shows the main feature - asking questions about PDFs
4. Message History - Shows past conversations

**What's Mocked:**
- Authentication (Clerk)
- File upload to S3
- PDF processing
- AI responses

**What's Real:**
- React components and UI
- The exact layout and flow
- Navigation between pages
- Real message display

**In Production:**
- These would connect to real APIs
- Clerk would authenticate users
- S3 would store files
- Pinecone would search for relevant sections
- OpenAI would generate responses

**The Key Concept I Want to Show:**
The flow is: Upload PDF → Extract & Embed → Store in vector DB → User asks question → Search DB → Feed context to AI → Stream response

Even though we're mocking the APIs, the UI shows exactly how the system works end-to-end."

---

## Running on Actual Server (After Interview)

Once you get real API keys:

1. Get Clerk keys from clerk.com
2. Get AWS credentials for S3
3. Get OpenAI API key
4. Get Pinecone API key
5. Update `.env.local`
6. Set up PostgreSQL database
7. Run migrations: `npm run drizzle-kit generate && npm run drizzle-kit push`
8. Start app: `npm run dev`

---

## Troubleshooting

| Error | Solution |
|-------|----------|
| Port 3000 already in use | Use different port: `npm run dev -- -p 3001` |
| Build fails | Try: `npm run build` to see exact error |
| Module not found | Run: `npm install --legacy-peer-deps` again |
| Blank page at localhost:3000 | Check browser console (F12) for errors |
| Styling broken | Clear `.next` folder: `rm -rf .next` then restart |

---

## Video Demo Script (2 minutes)

**00-15s**: Homepage
- "This is the Paper Whispr homepage. Users can see their previous chats or upload new PDFs."
- Click "Go to chats" button

**15-45s**: Show Chat Page
- "Once they select a chat, they see the conversation history and can ask new questions."
- Scroll through messages
- "These are mock messages, but in production they come from real PDFs."

**45-90s**: Type a Question
- "When users ask a question..."
- Type: "What is artificial intelligence?"
- Click send
- "The system searches the PDF for relevant sections using vector similarity, then uses AI to generate a response based on actual document content."

**90-120s**: Architecture
- "Behind the scenes, there are 5 main components:
  1. Frontend (React) - What you're seeing
  2. Backend (Next.js APIs) - Handles requests
  3. Vector DB (Pinecone) - Stores PDF embeddings
  4. LLM (OpenAI) - Generates responses
  5. File Storage (S3) - Stores PDFs
- "Everything is connected through a RAG architecture where retrieved context prevents hallucinations."

---

