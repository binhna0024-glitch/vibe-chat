# Vibe Chat

A beautiful AI chat interface powered by xAI with real-time streaming responses, built with the Vercel AI SDK.

## Features

### AI Integration
- **Vercel AI SDK** - Modern streaming with `@ai-sdk/xai`
- **xAI API** - Real AI responses using Grok models
- **Streaming responses** - Watch messages appear in real-time
- **Model selection** - Choose between available xAI models (grok-4, grok-3, etc.)
- **Response speed control**:
  - **Fast** - Instant streaming response
  - **Thinking** - Shows simulated thinking UI before revealing the response

### Chat Interface
- **Multi-conversation** - Create and switch between conversations
- **Conversation persistence** - Each conversation stores its own model and speed settings
- **Smart title generation** - First message becomes conversation title
- **Auto-scroll** - Smoothly scrolls to latest messages

### UI Components
- **Sidebar** - Conversation list with timestamps
- **Chat Area** - Messages with headers and input
- **Message Bubbles** - User and assistant styled differently
- **Model/Speed dropdowns** - Click-to-select with descriptions

## Project Structure

```
app/
├── page.tsx                    # Main page (composes components)
├── layout.tsx                  # Root layout
├── types.ts                    # Shared TypeScript interfaces
├── components/
│   ├── Sidebar.tsx            # Conversation list sidebar
│   ├── ChatArea.tsx           # Main chat area with header
│   ├── MessageBubble.tsx      # Individual message component
│   └── MessageInput.tsx       # Textarea with send button
├── hooks/
│   └── useConversation.ts    # State management hook
├── lib/
│   ├── ai.ts                  # Vercel AI SDK setup
│   └── xai.ts                # Client-side streaming
└── api/
    └── chat/route.ts          # POST - AI SDK streaming endpoint

.env.local                     # Environment variables (API keys)
```

## Architecture

### Vercel AI SDK Integration

```typescript
// app/lib/ai.ts
import { createXai } from '@ai-sdk/xai';
import { streamText } from 'ai';

const xai = createXai({
  apiKey: process.env.XAI_API_KEY!,
});

export { xai, streamText };
```

### API Route (Server-side)

```typescript
// app/api/chat/route.ts
import { xai, streamText } from '@/app/lib/ai';

const result = await streamText({
  model: xai(model),
  system: 'You are a helpful AI assistant.',
  messages,
});

return result.toTextStreamResponse();
```

### Client Streaming

The client uses `fetch` to call `/api/chat` and parses the SSE stream with support for multiple formats from AI SDK.

## Types

```typescript
interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

interface Conversation {
  id: string;
  title: string;
  messages: Message[];
  lastUpdated: Date;
  model?: string;
  speed?: 'fast' | 'thinking';
}

type ResponseSpeed = 'fast' | 'thinking';
```

## Environment Variables

Create `.env.local` in the project root:

```env
XAI_API_KEY=your_xai_api_key_here
```

Get your API key from [x.ai](https://x.ai)

## Getting Started

```bash
# Install dependencies (includes ai and @ai-sdk/xai)
npm install

# Add your xAI API key to .env.local
echo "XAI_API_KEY=your_key" > .env.local

# Run development server
npm run dev

# Open http://localhost:3000
```

## Tech Stack

- **Next.js 15** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **Vercel AI SDK** - Streaming AI integration
- **@ai-sdk/xai** - xAI provider for Grok models