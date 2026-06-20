'use client';

interface MoodSliderProps {
  value: number;
  onChange: (value: number) => void;
  label: string;
  min?: number;
  max?: number;
}

function getMoodColor(value: number, max: number): string {
  // Interpolate: 7+ = calm (green), 4-6 = stressed (peach), 1-3 = overwhelmed (terracotta)
  const ratio = value / max;
  if (ratio >= 0.7) return 'var(--color-mood-calm)';
  if (ratio >= 0.4) return 'var(--color-mood-stressed)';
  return 'var(--color-mood-overwhelmed)';
}

export default function MoodSlider({
  value,
  onChange,
  label,
  min = 1,
  max = 10,
}: MoodSliderProps) {
  const moodColor = getMoodColor(value, max);

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <label className="text-sm font-medium text-text-secondary">
          {label}
        </label>
        <span
          className="text-lg font-semibold rounded-full w-8 h-8 flex items-center justify-center"
          style={{ color: moodColor }}
        >
          {value}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        aria-label={label}
        aria-valuenow={value}
        aria-valuemin={min}
        aria-valuemax={max}
        className="mood-slider w-full h-2 rounded-full appearance-none cursor-pointer"
        style={{
          background: `linear-gradient(to right, var(--color-primary) 0%, var(--color-primary) ${((value - min) / (max - min)) * 100}%, var(--color-fog-200) ${((value - min) / (max - min)) * 100}%, var(--color-fog-200) 100%)`,
        }}
      />
      <div className="flex justify-between text-xs text-text-muted">
        <span>{min}</span>
        <span>{max}</span>
      </div>
    </div>
  );
}
