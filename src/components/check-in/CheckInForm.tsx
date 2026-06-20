'use client';

import { useState } from 'react';
import { Button, MoodSlider, Selector, Input, Textarea } from '@/components/ui';
import { validateCheckIn } from '@/lib/utils/validation';
import TriggerSelect from './TriggerSelect';

interface CheckInFormProps {
  onSubmit: (data: {
    moodScore: number;
    stressLevel: string;
    energyLevel: string;
    sleepHours: number;
    studyConfidence: number;
    journalEntry: string;
    triggerText?: string;
  }) => Promise<void>;
  isSubmitting: boolean;
}

const STRESS_OPTIONS = [
  { value: 'calm', label: 'Calm' },
  { value: 'okay', label: 'Okay' },
  { value: 'tense', label: 'Tense' },
  { value: 'overwhelmed', label: 'Overwhelmed' },
];

const ENERGY_OPTIONS = [
  { value: 'low', label: 'Low' },
  { value: 'medium', label: 'Medium' },
  { value: 'high', label: 'High' },
];

export default function CheckInForm({ onSubmit, isSubmitting }: CheckInFormProps) {
  const [moodScore, setMoodScore] = useState(5);
  const [stressLevel, setStressLevel] = useState<string | null>(null);
  const [energyLevel, setEnergyLevel] = useState<string | null>(null);
  const [sleepHours, setSleepHours] = useState<number>(7);
  const [studyConfidence, setStudyConfidence] = useState(5);
  const [journalEntry, setJournalEntry] = useState('');
  const [triggerText, setTriggerText] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const result = validateCheckIn({
      moodScore,
      stressLevel,
      energyLevel,
      sleepHours,
      studyConfidence,
      journalEntry,
      triggerText: triggerText || null,
    });

    if (!result.valid) {
      setErrors(result.errors);
      return;
    }

    setErrors({});
    await onSubmit({
      moodScore,
      stressLevel: stressLevel!,
      energyLevel: energyLevel!,
      sleepHours,
      studyConfidence,
      journalEntry,
      triggerText: triggerText || undefined,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-8">
      {/* Mood Score */}
      <div>
        <MoodSlider
          label="How's your mood?"
          value={moodScore}
          onChange={setMoodScore}
        />
        {errors.moodScore && (
          <p className="mt-1 text-sm text-error" role="alert">{errors.moodScore}</p>
        )}
      </div>

      {/* Stress Level */}
      <div>
        <Selector
          label="Stress level"
          options={STRESS_OPTIONS}
          selected={stressLevel || ''}
          onChange={(val) => setStressLevel(val as string)}
        />
        {errors.stressLevel && (
          <p className="mt-1 text-sm text-error" role="alert">{errors.stressLevel}</p>
        )}
      </div>

      {/* Energy Level */}
      <div>
        <Selector
          label="Energy level"
          options={ENERGY_OPTIONS}
          selected={energyLevel || ''}
          onChange={(val) => setEnergyLevel(val as string)}
        />
        {errors.energyLevel && (
          <p className="mt-1 text-sm text-error" role="alert">{errors.energyLevel}</p>
        )}
      </div>

      {/* Sleep Hours */}
      <div>
        <Input
          label="Hours of sleep last night"
          type="number"
          value={sleepHours}
          onChange={(e) => setSleepHours(Number(e.target.value))}
          placeholder="7"
          min={0}
          max={24}
          step={0.5}
          error={errors.sleepHours}
        />
      </div>

      {/* Study Confidence */}
      <div>
        <MoodSlider
          label="Study confidence"
          value={studyConfidence}
          onChange={setStudyConfidence}
        />
        {errors.studyConfidence && (
          <p className="mt-1 text-sm text-error" role="alert">{errors.studyConfidence}</p>
        )}
      </div>

      {/* Journal Entry */}
      <div>
        <Textarea
          label="What's on your mind?"
          value={journalEntry}
          onChange={(e) => setJournalEntry(e.target.value)}
          placeholder="Write freely about how you're feeling today..."
          error={errors.journalEntry}
        />
      </div>

      {/* Trigger Select (optional) */}
      <TriggerSelect value={triggerText} onChange={setTriggerText} />

      {/* Submit */}
      <Button
        type="submit"
        variant="primary"
        size="lg"
        disabled={isSubmitting}
        className="w-full"
      >
        {isSubmitting ? 'Analyzing...' : 'Submit Check-In'}
      </Button>
    </form>
  );
}
