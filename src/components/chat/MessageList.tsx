'use client';

import { useRef, useEffect } from 'react';
import type { ChatMessage } from '@/types/index';
import ChatBubble from './ChatBubble';
import TypingIndicator from './TypingIndicator';

interface MessageListProps {
  messages: ChatMessage[];
  isLoading: boolean;
}

export default function MessageList({ messages, isLoading }: MessageListProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  return (
    <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
      {messages.map((msg, idx) => (
        <ChatBubble
          key={msg.id}
          message={msg}
          isLatest={idx === messages.length - 1}
        />
      ))}
      {isLoading && <TypingIndicator />}
      <div ref={bottomRef} className="pb-4" />
    </div>
  );
}
