'use client';

import { Button, Selector } from '@/components/ui';

const TONE_OPTIONS = [
  { value: 'gentle', label: 'Gentle and calming' },
  { value: 'practical', label: 'Practical and direct' },
  { value: 'motivational', label: 'Motivational but grounded' },
  { value: 'older-sibling', label: 'Older-sibling style' },
];

interface SupportToneStepProps {
  value: string;
  onComplete: (tone: string) => void;
  onBack: () => void;
}

export default function SupportToneStep({ value, onComplete, onBack }: SupportToneStepProps) {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h2 className="text-display-md font-semibold text-text-primary">
          How would you like Pal to support you?
        </h2>
      </div>

      <Selector
        options={TONE_OPTIONS}
        selected={value}
        onChange={(val) => onComplete(val as string)}
      />

      <div className="flex justify-between pt-4">
        <Button variant="ghost" onClick={onBack}>
          Back
        </Button>
        <Button onClick={() => { if (value) onComplete(value); }} disabled={!value}>
          Get Started
        </Button>
      </div>
    </div>
  );
}
