'use client';

import { useState } from 'react';
import { useRef, useEffect } from 'react';
import { Message, ResponseSpeed } from '../types';
import MessageBubble from './MessageBubble';
import MessageInput from './MessageInput';

interface ChatAreaProps {
  messages: Message[];
  isStreaming: boolean;
  onSuggestionClick: (suggestion: string) => void;
  availableModels: string[];
  selectedModel: string;
  onModelChange: (model: string) => void;
  speed: ResponseSpeed;
  onSpeedChange: (speed: ResponseSpeed) => void;
}

const suggestions = [
  "What's something you're excited about lately?",
  "Help me design a beautiful interface",
  "Tell me a story that changed how you see the world",
  "What does the future of AI look like to you?"
];

const speedOptions: { value: ResponseSpeed; label: string; icon: string; desc: string }[] = [
  { value: 'fast', label: 'Fast', icon: '⚡', desc: 'instant response' },
  { value: 'thinking', label: 'Thinking', icon: '💭', desc: 'show thinking' },
];

export default function ChatArea({
  messages,
  isStreaming,
  onSuggestionClick,
  availableModels,
  selectedModel,
  onModelChange,
  speed,
  onSpeedChange
}: ChatAreaProps) {
  const [showModelDropdown, setShowModelDropdown] = useState(false);
  const [showSpeedDropdown, setShowSpeedDropdown] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const modelDropdownRef = useRef<HTMLDivElement>(null);
  const speedDropdownRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isStreaming]);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (modelDropdownRef.current && !modelDropdownRef.current.contains(e.target as Node)) {
        setShowModelDropdown(false);
      }
      if (speedDropdownRef.current && !speedDropdownRef.current.contains(e.target as Node)) {
        setShowSpeedDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const currentSpeed = speedOptions.find(s => s.value === speed) || speedOptions[0];

  return (
    <div className="flex-1 flex flex-col">
      {/* Chat Header */}
      <div className="h-14 border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-lg flex items-center px-6 justify-between z-10">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-violet-400 to-purple-500 flex items-center justify-center text-xs font-bold ring-2 ring-violet-500/30">
              AI
            </div>
            <div>
              <div className="font-medium text-sm">Vibe Assistant</div>
              <div className="text-emerald-400 text-xs flex items-center gap-1">
                <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
                always online
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4 text-sm">
          {/* Speed Selector */}
          <div ref={speedDropdownRef} className="relative">
            <button
              onClick={() => setShowSpeedDropdown(!showSpeedDropdown)}
              className="flex items-center gap-1.5 text-zinc-400 hover:text-white cursor-pointer transition-colors px-3 py-1.5 rounded-lg hover:bg-zinc-800"
            >
              <span className="text-base">{currentSpeed.icon}</span>
              <span className="text-xs">{currentSpeed.label}</span>
              <svg xmlns="http://www.w3.org/2000/svg" className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {showSpeedDropdown && (
              <div className="absolute top-full right-0 mt-2 w-40 bg-zinc-900 border border-zinc-700 rounded-xl shadow-xl z-50 py-1">
                {speedOptions.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => {
                      onSpeedChange(option.value);
                      setShowSpeedDropdown(false);
                    }}
                    className={`w-full text-left px-4 py-2.5 hover:bg-zinc-800 transition-colors flex items-center gap-3 ${
                      option.value === speed ? 'text-violet-400 bg-zinc-800/50' : 'text-zinc-300'
                    }`}
                  >
                    <span className="text-lg">{option.icon}</span>
                    <div>
                      <div className="text-sm font-medium">{option.label}</div>
                      <div className="text-[10px] text-zinc-500">{option.desc}</div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Model Selector */}
          <div ref={modelDropdownRef} className="relative">
            <button
              onClick={() => setShowModelDropdown(!showModelDropdown)}
              className="flex items-center gap-1.5 text-zinc-400 hover:text-white cursor-pointer transition-colors px-3 py-1.5 rounded-lg hover:bg-zinc-800"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276L20 10V18H4V6L8.553 3.724 12 6 15.447 3.724 20 6" />
              </svg>
              <span className="text-xs">{selectedModel}</span>
              <svg xmlns="http://www.w3.org/2000/svg" className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {showModelDropdown && (
              <div className="absolute top-full right-0 mt-2 w-48 bg-zinc-900 border border-zinc-700 rounded-xl shadow-xl z-50 py-1">
                {availableModels.map((model) => (
                  <button
                    key={model}
                    onClick={() => {
                      onModelChange(model);
                      setShowModelDropdown(false);
                    }}
                    className={`w-full text-left px-4 py-2 text-xs hover:bg-zinc-800 transition-colors ${
                      model === selectedModel ? 'text-violet-400 bg-zinc-800/50' : 'text-zinc-300'
                    }`}
                  >
                    {model}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button className="px-4 py-1.5 text-xs rounded-full border border-zinc-700 hover:border-zinc-600 transition-colors flex items-center gap-2">
            <span>Share chat</span>
            <svg xmlns="http://www.w3.org/2000/svg" className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.481-.113-.941-.315-1.367M6 18l-1.5 1.5M18 18l1.5 1.5" />
            </svg>
          </button>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto chat-container p-8 bg-[radial-gradient(#27272a_0.8px,transparent_1px)] bg-[length:20px_20px] space-y-8">
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center pt-20">
            <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-violet-500/10 to-fuchsia-500/10 flex items-center justify-center mb-8 border border-violet-500/20">
              <span className="text-5xl">🌌</span>
            </div>
            <h2 className="text-4xl font-semibold tracking-tighter mb-3 text-white">Hello, I'm Vibe.</h2>
            <p className="max-w-md text-zinc-400 text-lg">
              Let's have a real conversation. No filters. Just good vibes.
            </p>
            <div className="mt-12 grid grid-cols-2 gap-3 max-w-md">
              {suggestions.map((suggestion, i) => (
                <button
                  key={i}
                  onClick={() => onSuggestionClick(suggestion)}
                  className="text-left p-4 rounded-2xl border border-zinc-800 hover:border-violet-500/50 hover:bg-zinc-900/50 transition-all text-sm text-zinc-400 hover:text-zinc-200"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <>
            {messages.map((message, index) => (
              <MessageBubble
                key={message.id}
                message={message}
                showVibe={index === messages.length - 1}
              />
            ))}

            {isStreaming && speed === 'thinking' ? (
              <MessageBubble
                key="thinking-indicator"
                message={{
                  id: 'thinking',
                  role: 'assistant',
                  content: '',
                  timestamp: new Date(),
                }}
                showVibe={false}
                isThinking={true}
              />
            ) : isStreaming && speed === 'fast' ? (
              <div className="flex justify-start">
                <div className="assistant-bubble message-bubble flex items-center gap-2 pl-4 pr-6 py-3">
                  <div className="flex gap-1.5">
                    <div className="w-2 h-2 bg-zinc-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                    <div className="w-2 h-2 bg-zinc-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                    <div className="w-2 h-2 bg-zinc-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                  </div>
                  <span className="text-xs text-zinc-400 ml-2">generating...</span>
                </div>
              </div>
            ) : null}
          </>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Message Input */}
      <div className="p-6 border-t border-zinc-800 bg-zinc-950">
        <MessageInput onSend={onSuggestionClick} disabled={isStreaming} />
      </div>
    </div>
  );
}