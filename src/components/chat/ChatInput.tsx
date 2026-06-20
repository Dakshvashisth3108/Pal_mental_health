'use client';

import { useState, KeyboardEvent } from 'react';
import { Send } from 'lucide-react';

interface ChatInputProps {
  onSend: (message: string) => void;
  disabled: boolean;
}

export default function ChatInput({ onSend, disabled }: ChatInputProps) {
  const [value, setValue] = useState('');

  const handleSend = () => {
    const trimmed = value.trim();
    if (!trimmed || disabled) return;
    onSend(trimmed);
    setValue('');
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex items-center gap-2 bg-bg-card border border-border-default rounded-lg px-3 py-2">
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={disabled ? 'Pal is thinking...' : 'Type a message...'}
        disabled={disabled}
        className="flex-1 bg-transparent text-sm text-text-primary placeholder:text-text-muted outline-none disabled:cursor-not-allowed"
        aria-label="Chat message input"
      />
      <button
        type="button"
        onClick={handleSend}
        disabled={!value.trim() || disabled}
        className="flex items-center justify-center h-8 w-8 rounded-full bg-primary text-charcoal transition-opacity disabled:opacity-40 disabled:cursor-not-allowed hover:bg-primary-hover"
        aria-label="Send message"
      >
        <Send size={16} />
      </button>
    </div>
  );
}
