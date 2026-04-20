import { xai, streamText } from '@/app/lib/ai';

export async function POST(request: Request) {
  const apiKey = process.env.XAI_API_KEY;

  if (!apiKey) {
    return Response.json(
      { error: 'XAI_API_KEY is not set' },
      { status: 500 }
    );
  }

  try {
    const { messages, model = 'grok-4' } = await request.json();

    // Create model instance based on selection
    const modelInstance = xai(model);

    const result = await streamText({
      model: modelInstance,
      system: 'You are a helpful AI assistant. Be conversational and friendly.',
      messages,
    });

    return result.toTextStreamResponse();
  } catch (error) {
    return Response.json(
      { error: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}