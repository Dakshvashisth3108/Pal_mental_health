'use client';

import { Button, Selector } from '@/components/ui';

const EXAM_OPTIONS = [
  { value: 'JEE', label: 'JEE' },
  { value: 'NEET', label: 'NEET' },
  { value: 'CAT', label: 'CAT' },
  { value: 'GATE', label: 'GATE' },
  { value: 'UPSC', label: 'UPSC' },
  { value: 'Boards', label: 'Boards' },
  { value: 'Other', label: 'Other' },
];

interface ExamTypeStepProps {
  value: string;
  onNext: (examType: string) => void;
  onBack: () => void;
}

export default function ExamTypeStep({ value, onNext, onBack }: ExamTypeStepProps) {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h2 className="text-display-md font-semibold text-text-primary">
          Which exam are you preparing for?
        </h2>
      </div>

      <Selector
        options={EXAM_OPTIONS}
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
