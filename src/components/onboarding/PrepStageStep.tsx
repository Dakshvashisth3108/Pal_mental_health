'use client';

import { Button, Selector } from '@/components/ui';

const PREP_STAGE_OPTIONS = [
  { value: 'early', label: 'Just started' },
  { value: 'mid', label: 'Mid-preparation' },
  { value: 'near-exam', label: 'Exam is approaching' },
  { value: 'results', label: 'Waiting for results' },
];

interface PrepStageStepProps {
  value: string;
  onNext: (stage: string) => void;
  onBack: () => void;
}

export default function PrepStageStep({ value, onNext, onBack }: PrepStageStepProps) {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h2 className="text-display-md font-semibold text-text-primary">
          Where are you in your preparation?
        </h2>
      </div>

      <Selector
        options={PREP_STAGE_OPTIONS}
        selected={value}
        onChange={(val) => onNext(val as string)}
      />

      <div className="flex justify-between pt-4">
        <Button variant="ghost" onClick={onBack}>
          Back
        </Button>
        <Button onClick={() => { if (value) onNext(value); }} disabled={!value}>
          Next
        </Button>
      </div>
    </div>
  );
}
