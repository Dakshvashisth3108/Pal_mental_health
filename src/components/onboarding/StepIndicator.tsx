'use client';

interface StepIndicatorProps {
  currentStep: number;
  totalSteps: number;
}

export default function StepIndicator({ currentStep, totalSteps }: StepIndicatorProps) {
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="flex items-center gap-2">
        {Array.from({ length: totalSteps }, (_, i) => {
          const isCompleted = i < currentStep;
          const isCurrent = i === currentStep;
          return (
            <div
              key={i}
              className={`h-2.5 w-2.5 rounded-full transition-all duration-300 ${
                isCompleted
                  ? 'bg-primary'
                  : isCurrent
                  ? 'bg-primary animate-pulse scale-125'
                  : 'bg-fog-200'
              }`}
              aria-label={`Step ${i + 1}${isCurrent ? ' (current)' : isCompleted ? ' (completed)' : ''}`}
            />
          );
        })}
      </div>
      <p className="text-sm text-text-secondary">
        Step {currentStep + 1} of {totalSteps}
      </p>
    </div>
  );
}
