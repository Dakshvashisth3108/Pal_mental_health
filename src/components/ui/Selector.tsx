'use client';

interface SelectorOption {
  value: string;
  label: string;
}

interface SelectorProps {
  options: SelectorOption[];
  selected: string | string[];
  onChange: (value: string | string[]) => void;
  label?: string;
  multiSelect?: boolean;
}

export default function Selector({
  options,
  selected,
  onChange,
  label,
  multiSelect = false,
}: SelectorProps) {
  const selectedArray = Array.isArray(selected) ? selected : [selected];

  const handleSelect = (value: string) => {
    if (multiSelect) {
      const current = Array.isArray(selected) ? selected : [selected];
      const next = current.includes(value)
        ? current.filter((v) => v !== value)
        : [...current, value];
      onChange(next);
    } else {
      onChange(value);
    }
  };

  return (
    <div className="flex flex-col gap-3">
      {label && (
        <span className="text-sm font-medium text-text-secondary">{label}</span>
      )}
      <div className="flex flex-wrap gap-2" role="group" aria-label={label}>
        {options.map((option) => {
          const isActive = selectedArray.includes(option.value);
          return (
            <button
              key={option.value}
              type="button"
              onClick={() => handleSelect(option.value)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-primary text-charcoal'
                  : 'bg-fog-100 text-text-secondary border border-border-default hover:bg-fog-200'
              }`}
              aria-pressed={isActive}
            >
              {option.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
