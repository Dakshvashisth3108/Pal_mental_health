'use client';

import { useState } from 'react';
import { Button, Input } from '@/components/ui';

interface NameStepProps {
  value: string;
  onNext: (name: string) => void;
}

export default function NameStep({ value, onNext }: NameStepProps) {
  const [name, setName] = useState(value);
  const [error, setError] = useState('');

  const handleNext = () => {
    const trimmed = name.trim();
    if (!trimmed) {
      setError('Please enter your name or nickname');
      return;
    }
    setError('');
    onNext(trimmed);
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h2 className="text-display-md font-semibold text-text-primary">
          What should we call you?
        </h2>
        <p className="text-text-secondary">Your nickname or first name</p>
      </div>

      <Input
        value={name}
        onChange={(e) => {
          setName(e.target.value);
          if (error) setError('');
        }}
        placeholder="Enter your name"
        error={error}
        autoFocus
        onKeyDown={(e) => {
          if (e.key === 'Enter') handleNext();
        }}
      />

      <div className="flex justify-end pt-4">
        <Button onClick={handleNext}>Next</Button>
      </div>
    </div>
  );
}
