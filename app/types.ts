export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export interface Conversation {
  id: string;
  title: string;
  messages: Message[];
  lastUpdated: Date;
  model?: string;
  speed?: 'fast' | 'thinking';
}

export type ResponseSpeed = 'fast' | 'thinking';

export interface Model {
  id: string;
  object: string;
  created: number;
  owned_by: string;
}