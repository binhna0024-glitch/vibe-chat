'use client';

import { Conversation } from '../types';

interface SidebarProps {
  conversations: Conversation[];
  activeConversationId: string;
  onSelectConversation: (id: string) => void;
  onNewConversation: () => void;
}

function formatTime(date: Date): string {
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export default function Sidebar({
  conversations,
  activeConversationId,
  onSelectConversation,
  onNewConversation,
}: SidebarProps) {
  return (
    <div className="w-72 border-r border-zinc-800 flex flex-col bg-zinc-950">
      {/* Header */}
      <div className="p-4 border-b border-zinc-800 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center">
            <span className="text-white text-xl font-bold">V</span>
          </div>
          <div>
            <div className="font-semibold tracking-tight">vibe chat</div>
            <div className="text-[10px] text-zinc-500 -mt-0.5">speak freely</div>
          </div>
        </div>
        <button
          onClick={onNewConversation}
          className="w-8 h-8 flex items-center justify-center rounded-xl hover:bg-zinc-800 transition-colors text-zinc-400 hover:text-white"
          title="New conversation"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
        </button>
      </div>

      {/* Conversations List */}
      <div className="flex-1 overflow-y-auto chat-container p-3 space-y-1">
        {conversations.map((conv) => (
          <div
            key={conv.id}
            onClick={() => onSelectConversation(conv.id)}
            className={`group px-4 py-3 rounded-2xl cursor-pointer transition-all duration-200 flex flex-col gap-1 ${
              conv.id === activeConversationId
                ? 'bg-zinc-800 shadow-inner'
                : 'hover:bg-zinc-900'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className={`font-medium text-sm truncate pr-2 ${
                conv.id === activeConversationId ? 'text-white' : 'text-zinc-300 group-hover:text-zinc-200'
              }`}>
                {conv.title}
              </div>
              <div className="text-[10px] text-zinc-500 tabular-nums">
                {formatTime(conv.lastUpdated)}
              </div>
            </div>
            {conv.messages.length > 0 && (
              <div className="text-xs text-zinc-500 line-clamp-1">
                {conv.messages[conv.messages.length - 1].content}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Sidebar Footer */}
      <div className="p-4 border-t border-zinc-800">
        <div className="flex items-center gap-3 text-xs text-zinc-500">
          <div className="flex-1 h-px bg-zinc-800"></div>
          <div>made with vibe</div>
          <div className="flex-1 h-px bg-zinc-800"></div>
        </div>
      </div>
    </div>
  );
}