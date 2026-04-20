import { useState, useCallback, useRef, useEffect } from 'react';
import { Message, Conversation, ResponseSpeed } from '../types';
import { streamAIResponse, fetchModels } from '../lib/xai';

export function useConversation() {
  const [conversations, setConversations] = useState<Conversation[]>([
    {
      id: '1',
      title: 'Project Brainstorm',
      messages: [
        {
          id: '1',
          role: 'assistant',
          content: 'Hey! What are we building today?',
          timestamp: new Date(Date.now() - 1000000),
        },
        {
          id: '2',
          role: 'user',
          content: 'A beautiful AI chat interface with vibe',
          timestamp: new Date(Date.now() - 950000),
        },
      ],
      lastUpdated: new Date(Date.now() - 900000),
      model: 'grok-4',
      speed: 'fast',
    },
    {
      id: '2',
      title: 'Late Night Ideas',
      messages: [],
      lastUpdated: new Date(Date.now() - 3600000),
      model: 'grok-4',
      speed: 'fast',
    },
  ]);

  const [activeConversationId, setActiveConversationId] = useState('1');
  const [isStreaming, setIsStreaming] = useState(false);
  const [availableModels, setAvailableModels] = useState<string[]>(['grok-4', 'grok-3']);
  const [selectedModel, setSelectedModel] = useState('grok-4');
  const [speed, setSpeedState] = useState<ResponseSpeed>('fast');
  const currentAssistantMessageId = useRef<string | null>(null);

  const activeConversation = conversations.find(c => c.id === activeConversationId);
  const messages = activeConversation?.messages || [];
  const activeSpeed = activeConversation?.speed || speed;

  // Fetch models on mount
  useEffect(() => {
    fetchModels()
      .then(models => setAvailableModels(models))
      .catch(err => console.error('Failed to fetch models:', err));
  }, []);

  const createNewConversation = useCallback(() => {
    const newConv: Conversation = {
      id: crypto.randomUUID(),
      title: 'New Conversation',
      messages: [],
      lastUpdated: new Date(),
      model: selectedModel,
      speed: speed,
    };

    setConversations(prev => [newConv, ...prev]);
    setActiveConversationId(newConv.id);
  }, [selectedModel, speed]);

  const sendMessage = useCallback(async (content: string) => {
    if (!activeConversation || !content.trim()) return;

    const model = activeConversation.model || selectedModel;
    const currentSpeed = activeConversation.speed || speed;

    const userMessage: Message = {
      id: crypto.randomUUID(),
      role: 'user',
      content: content.trim(),
      timestamp: new Date(),
    };

    setConversations(prev =>
      prev.map(conv =>
        conv.id === activeConversationId
          ? {
              ...conv,
              messages: [...conv.messages, userMessage],
              lastUpdated: new Date(),
              title: conv.messages.length === 0
                ? content.slice(0, 30) + (content.length > 30 ? '...' : '')
                : conv.title,
            }
          : conv
      )
    );

    setIsStreaming(true);
    currentAssistantMessageId.current = crypto.randomUUID();

    const assistantMessageId = currentAssistantMessageId.current;
    let fullContent = '';

    const initialAssistantMessage: Message = {
      id: assistantMessageId,
      role: 'assistant',
      content: '',
      timestamp: new Date(),
    };

    setConversations(prev =>
      prev.map(conv =>
        conv.id === activeConversationId
          ? { ...conv, messages: [...conv.messages, initialAssistantMessage] }
          : conv
      )
    );

    try {
      const conversationNow = conversations.find(c => c.id === activeConversationId);
      const allMessages = conversationNow ? [...conversationNow.messages, userMessage] : [...messages, userMessage];

      await streamAIResponse(allMessages, model, (chunk) => {
        fullContent += chunk;

        if (currentSpeed === 'thinking') {
          // Don't update state during thinking - UI shows "thinking..."
          // Content will be shown after delay in thinking UI
        } else {
          // Fast mode - show content immediately
          setConversations(prev =>
            prev.map(conv =>
              conv.id === activeConversationId
                ? {
                    ...conv,
                    messages: conv.messages.map(msg =>
                      msg.id === assistantMessageId
                        ? { ...msg, content: fullContent }
                        : msg
                    ),
                  }
                : conv
            )
          );
        }
      });

      // After streaming ends in thinking mode, show the content
      if (currentSpeed === 'thinking') {
        setConversations(prev =>
          prev.map(conv =>
            conv.id === activeConversationId
              ? {
                  ...conv,
                  messages: conv.messages.map(msg =>
                    msg.id === assistantMessageId
                      ? { ...msg, content: fullContent }
                      : msg
                  ),
                }
              : conv
          )
        );
      }
    } catch (error) {
      console.error('Error streaming response:', error);
      setConversations(prev =>
        prev.map(conv =>
          conv.id === activeConversationId
            ? {
                ...conv,
                messages: conv.messages.map(msg =>
                  msg.id === assistantMessageId
                    ? { ...msg, content: `Error: ${error instanceof Error ? error.message : 'Failed to get response'}` }
                    : msg
                ),
              }
            : conv
        )
      );
    } finally {
      setIsStreaming(false);
      currentAssistantMessageId.current = null;
    }
  }, [activeConversation, activeConversationId, messages, selectedModel, speed]);

  const setModel = useCallback((model: string) => {
    setSelectedModel(model);
    setConversations(prev =>
      prev.map(conv =>
        conv.id === activeConversationId
          ? { ...conv, model }
          : conv
      )
    );
  }, [activeConversationId]);

  const setSpeed = useCallback((newSpeed: ResponseSpeed) => {
    setSpeedState(newSpeed);
    setConversations(prev =>
      prev.map(conv =>
        conv.id === activeConversationId
          ? { ...conv, speed: newSpeed }
          : conv
      )
    );
  }, [activeConversationId]);

  return {
    conversations,
    activeConversationId,
    messages,
    isStreaming,
    availableModels,
    selectedModel,
    speed: activeSpeed,
    setActiveConversationId,
    createNewConversation,
    sendMessage,
    setModel,
    setSpeed,
  };
}