'use client';

import { motion } from 'framer-motion';
import type { ChatMessage } from '@/types/index';

interface ChatBubbleProps {
  message: ChatMessage;
  isLatest: boolean;
}

export default function ChatBubble({ message, isLatest }: ChatBubbleProps) {
  const isUser = message.role === 'user';

  const bubbleClass = isUser
    ? 'bg-bg-chat-user rounded-2xl rounded-br-sm ml-auto'
    : 'bg-bg-chat-ai rounded-2xl rounded-bl-sm mr-auto';

  const alignClass = isUser ? 'flex justify-end' : 'flex justify-start';

  const timestamp = new Date(message.timestamp).toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });

  const content = (
    <div className={alignClass}>
      <div className={`max-w-[80%] ${bubbleClass} px-4 py-3`}>
        <p className="text-sm text-text-primary whitespace-pre-wrap">{message.content}</p>
        <p className={`text-xs text-text-muted mt-1 ${isUser ? 'text-right' : 'text-left'}`}>
          {timestamp}
        </p>
      </div>
    </div>
  );

  if (isLatest) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
      >
        {content}
      </motion.div>
    );
  }

  return content;
}
