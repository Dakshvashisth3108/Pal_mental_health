'use client';

export default function TypingIndicator() {
  return (
    <div className="flex items-start gap-2">
      <div className="bg-bg-chat-ai rounded-2xl rounded-bl-sm px-4 py-3">
        <div className="flex items-center gap-1">
          <span className="inline-block h-2 w-2 rounded-full bg-sage-400 animate-[pulse-dot_1.4s_ease-in-out_infinite]" />
          <span className="inline-block h-2 w-2 rounded-full bg-sage-400 animate-[pulse-dot_1.4s_ease-in-out_0.2s_infinite]" />
          <span className="inline-block h-2 w-2 rounded-full bg-sage-400 animate-[pulse-dot_1.4s_ease-in-out_0.4s_infinite]" />
        </div>
      </div>
    </div>
  );
}
