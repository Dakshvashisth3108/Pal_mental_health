'use client';

import { Button, Selector } from '@/components/ui';

const STRESS_OPTIONS = [
  { value: 'syllabus-backlog', label: 'Syllabus backlog' },
  { value: 'parental-pressure', label: 'Parental pressure' },
  { value: 'mock-performance', label: 'Mock test performance' },
  { value: 'lack-of-focus', label: 'Lack of focus' },
  { value: 'fear-of-failure', label: 'Fear of failure' },
  { value: 'peer-comparison', label: 'Comparison with peers' },
  { value: 'sleep-issues', label: 'Sleep issues' },
  { value: 'future-uncertainty', label: 'Uncertainty about future' },
  { value: 'burnout', label: 'Burnout' },
];

interface StressSourcesStepProps {
  value: string[];
  onNext: (sources: string[]) => void;
  onBack: () => void;
}

export default function StressSourcesStep({ value, onNext, onBack }: StressSourcesStepProps) {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h2 className="text-display-md font-semibold text-text-primary">
          What stresses you most?
        </h2>
        <p className="text-text-secondary">Select all that apply</p>
      </div>

      <Selector
        options={STRESS_OPTIONS}
        selected={value}
        onChange={(val) => onNext(val as string[])}
        multiSelect
      />

      <div className="flex justify-between pt-4">
        <Button variant="ghost" onClick={onBack}>
          Back
        </Button>
        <Button onClick={() => onNext(value)} disabled={value.length === 0}>
          Next
        </Button>
      </div>
    </div>
  );
}
