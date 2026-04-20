import { Message } from '../types';

export async function fetchModels(): Promise<string[]> {
  const response = await fetch('/api/models');
  if (!response.ok) {
    throw new Error('Failed to fetch models');
  }
  const data = await response.json();
  return data.data?.map((m: { id: string }) => m.id) || [];
}

export async function streamAIResponse(
  messages: Message[],
  model: string,
  onChunk: (content: string) => void
): Promise<void> {
  const response = await fetch('/api/chat', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      messages: messages.map(m => ({
        role: m.role,
        content: m.content,
      })),
      model,
    }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'API request failed');
  }

  if (!response.body) {
    throw new Error('Response body is null');
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder();

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    const chunk = decoder.decode(value, { stream: true });

    // Handle multiple data formats from Vercel AI SDK
    // Format 1: data: 0:"content"
    // Format 2: data: {"type":"chunk","content":"..."}

    const lines = chunk.split('\n');

    for (const line of lines) {
      if (!line.startsWith('data: ')) continue;

      const data = line.slice(6).trim();
      if (data === '' || data === '[DONE]') continue;

      try {
        // Try parsing as JSON first
        const json = JSON.parse(data);

        // Handle chunk type from AI SDK
        if (json.type === 'chunk' && json.content) {
          onChunk(json.content);
        }
        // Handle text type
        else if (json.type === 'text' && json.content) {
          onChunk(json.content);
        }
      } catch {
        // Handle prefix format: 0:"content" or 2:["content"]
        const match = data.match(/^(\d+):(.+)/);
        if (match) {
          try {
            const value = JSON.parse(match[2]);
            if (typeof value === 'string') {
              onChunk(value);
            } else if (Array.isArray(value) && value.length > 0) {
              onChunk(String(value[0]));
            }
          } catch {
            // Not valid JSON, skip
          }
        }
      }
    }
  }
}