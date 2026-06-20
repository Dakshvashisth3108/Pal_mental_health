'use client';

interface SuggestionChipsProps {
  onSelect: (text: string) => void;
}

const SUGGESTIONS = [
  'I had a bad mock test',
  "I can't focus today",
  "I'm scared I'll fail",
  'My parents are pressuring me',
  'I feel behind everyone',
  "I'm feeling burnt out",
];

export default function SuggestionChips({ onSelect }: SuggestionChipsProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {SUGGESTIONS.map((text) => (
        <button
          key={text}
          type="button"
          onClick={() => onSelect(text)}
          className="rounded-full bg-fog-100 border border-border-default px-4 py-2 text-sm text-text-primary transition-colors hover:bg-bg-tinted-sage hover:text-sage-700"
        >
          {text}
        </button>
      ))}
    </div>
  );
}
