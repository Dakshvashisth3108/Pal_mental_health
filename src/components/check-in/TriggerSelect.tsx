'use client';

interface TriggerSelectProps {
  value: string;
  onChange: (value: string) => void;
}

const TRIGGER_CHIPS = [
  'Mock test',
  'Sleep deprivation',
  'Family pressure',
  'Social comparison',
  'Syllabus burden',
  'Focus issues',
];

export default function TriggerSelect({ value, onChange }: TriggerSelectProps) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-baseline gap-2">
        <span className="text-sm font-medium text-text-secondary">
          What triggered you most today?
        </span>
        <span className="text-xs text-text-muted">(optional)</span>
      </div>

      <div className="flex flex-wrap gap-2" role="group" aria-label="Trigger options">
        {TRIGGER_CHIPS.map((chip) => {
          const isActive = value === chip;
          return (
            <button
              key={chip}
              type="button"
              onClick={() => onChange(isActive ? '' : chip)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-primary text-charcoal'
                  : 'bg-fog-100 text-text-secondary border border-border-default hover:bg-fog-200'
              }`}
              aria-pressed={isActive}
            >
              {chip}
            </button>
          );
        })}
      </div>

      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Or type your own..."
        className="w-full rounded-md border border-border-default bg-bg-input px-4 py-3 text-sm text-text-primary placeholder:text-text-muted transition-colors focus:outline-none focus:ring-2 focus:ring-accent-cool/50 focus:border-primary"
        aria-label="Custom trigger text"
      />
    </div>
  );
}
