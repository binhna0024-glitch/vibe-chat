import { createXai } from '@ai-sdk/xai';
import { streamText } from 'ai';

const xai = createXai({
  apiKey: process.env.XAI_API_KEY!,
});

export const grok4 = xai('grok-4');
export const grok3 = xai('grok-3');

export { streamText, xai };