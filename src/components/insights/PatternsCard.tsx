import { Card } from '@/components/ui';

interface PatternsCardProps {
  patterns: string[];
}

export default function PatternsCard({ patterns }: PatternsCardProps) {
  return (
    <Card variant="default">
      <h3 className="text-lg font-semibold text-text-heading mb-3">Recurring Patterns</h3>
      {patterns.length === 0 ? (
        <p className="text-text-muted text-sm">No patterns identified yet.</p>
      ) : (
        <ul className="space-y-2">
          {patterns.map((pattern, idx) => (
            <li key={idx} className="flex items-start gap-2 text-sm text-text-secondary">
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-sage-400 shrink-0" />
              {pattern}
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}
