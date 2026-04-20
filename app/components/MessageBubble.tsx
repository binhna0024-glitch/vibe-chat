'use client';

import { Message } from '../types';

interface MessageBubbleProps {
  message: Message;
  showVibe?: boolean;
  isThinking?: boolean;
}

function formatTime(date: Date): string {
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export default function MessageBubble({ message, showVibe = false, isThinking = false }: MessageBubbleProps) {
  const isUser = message.role === 'user';

  // If this is a thinking message
  if (isThinking && message.role === 'assistant') {
    return (
      <div className="flex justify-start">
        <div className="assistant-bubble message-bubble max-w-md">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-violet-400">
              <div className="w-4 h-4 border-2 border-violet-400/30 border-t-violet-400 rounded-full animate-spin"></div>
              <span className="text-xs font-medium">thinking...</span>
            </div>
            <div className="space-y-2 text-xs text-zinc-500 font-mono">
              <div className="flex items-start gap-2">
                <span className="text-violet-500">→</span>
                <span>parsing your message...</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-violet-500">→</span>
                <span>loading context from conversation history...</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-violet-500">→</span>
                <span>activating reasoning models...</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} group`}>
      <div className={`message-bubble ${isUser ? 'user-bubble' : 'assistant-bubble'}`}>
        <div className="text-[13px] leading-relaxed whitespace-pre-wrap">
          {message.content}
        </div>
        <div className={`text-[10px] mt-2 opacity-60 flex items-center gap-1 ${isUser ? 'justify-end' : ''}`}>
          {formatTime(message.timestamp)}
          {message.role === 'assistant' && showVibe && (
            <span className="text-violet-400">• vibe</span>
          )}
        </div>
      </div>
    </div>
  );
}