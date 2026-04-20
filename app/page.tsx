"use client";

import { useConversation } from './hooks/useConversation';
import Sidebar from './components/Sidebar';
import ChatArea from './components/ChatArea';

export default function VibeChat() {
  const {
    conversations,
    activeConversationId,
    messages,
    isStreaming,
    availableModels,
    selectedModel,
    speed,
    setActiveConversationId,
    createNewConversation,
    sendMessage,
    setModel,
    setSpeed,
  } = useConversation();

  return (
    <div className="flex h-screen bg-zinc-950 text-white overflow-hidden font-sans">
      <Sidebar
        conversations={conversations}
        activeConversationId={activeConversationId}
        onSelectConversation={setActiveConversationId}
        onNewConversation={createNewConversation}
      />

      <ChatArea
        messages={messages}
        isStreaming={isStreaming}
        onSuggestionClick={sendMessage}
        availableModels={availableModels}
        selectedModel={selectedModel}
        onModelChange={setModel}
        speed={speed}
        onSpeedChange={setSpeed}
      />
    </div>
  );
}