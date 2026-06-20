'use client';

import { useState, useEffect, useCallback } from 'react';
import type { ChatMessage } from '@/types/index';
import type { ChatResponse } from '@/types/api';
import {
  getChatHistory,
  saveChatMessage,
  getProfile,
  getRecentCheckIns,
  getAnalyses,
} from '@/lib/storage/local-storage';
import { detectCrisis } from '@/lib/utils/crisis-detector';
import { generateId } from '@/lib/utils/mood';
import MessageList from '@/components/chat/MessageList';
import ChatInput from '@/components/chat/ChatInput';
import SuggestionChips from '@/components/chat/SuggestionChips';
import CrisisSupportCard from '@/components/chat/CrisisSupportCard';

export default function ChatPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showCrisis, setShowCrisis] = useState(false);

  // Load chat history on mount
  useEffect(() => {
    const history = getChatHistory();
    setMessages(history);
  }, []);

  const sendMessage = useCallback(async (text: string) => {
    // Create and save user message
    const userMessage: ChatMessage = {
      id: generateId(),
      role: 'user',
      content: text,
      timestamp: new Date().toISOString(),
    };

    saveChatMessage(userMessage);
    setMessages((prev) => [...prev, userMessage]);

    // Client-side crisis detection
    const crisisResult = detectCrisis(text);
    if (crisisResult.severity === 'severe') {
      setShowCrisis(true);
    }

    // Build context
    const profile = getProfile();
    const recentCheckIns = getRecentCheckIns(7);
    const recentAnalyses = getAnalyses().slice(-5);
    const chatHistory = getChatHistory().slice(-20);

    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          context: {
            profile,
            recentCheckIns,
            recentAnalyses,
            chatHistory,
          },
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to get response');
      }

      const data = (await response.json()) as ChatResponse;

      // Check if the API also flagged crisis
      if (data.crisisDetected) {
        setShowCrisis(true);
      }

      // Save AI response
      const aiMessage: ChatMessage = {
        id: generateId(),
        role: 'assistant',
        content: data.reply,
        timestamp: new Date().toISOString(),
      };

      saveChatMessage(aiMessage);
      setMessages((prev) => [...prev, aiMessage]);
    } catch {
      // Show a fallback message on error
      const errorMessage: ChatMessage = {
        id: generateId(),
        role: 'assistant',
        content: "I'm having trouble connecting right now. Please try again in a moment.",
        timestamp: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const hasMessages = messages.length > 0;

  return (
    <div className="flex flex-col h-full max-w-2xl mx-auto">
      {hasMessages ? (
        <>
          <MessageList messages={messages} isLoading={isLoading} />
          <CrisisSupportCard
            visible={showCrisis}
            onAcknowledge={() => setShowCrisis(false)}
          />
        </>
      ) : (
        <div className="flex-1 flex flex-col items-center justify-center px-4 gap-6">
          <div className="text-center space-y-2">
            <h1 className="text-2xl font-semibold text-text-heading">Talk to Pal</h1>
            <p className="text-sm text-text-secondary">
              Share what&apos;s on your mind. I&apos;m here to listen.
            </p>
          </div>
          <SuggestionChips onSelect={sendMessage} />
        </div>
      )}
      <div className="px-4 pb-4 pt-2">
        <ChatInput onSend={sendMessage} disabled={isLoading} />
      </div>
    </div>
  );
}
