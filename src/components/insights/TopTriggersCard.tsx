import { Card } from '@/components/ui';

interface TopTriggersCardProps {
  triggers: string[];
}

export default function TopTriggersCard({ triggers }: TopTriggersCardProps) {
  return (
    <Card variant="default">
      <h3 className="text-lg font-semibold text-text-heading mb-3">Top Triggers</h3>
      {triggers.length === 0 ? (
        <p className="text-text-muted text-sm">No triggers identified this week.</p>
      ) : (
        <div className="flex flex-wrap gap-2">
          {triggers.map((trigger, idx) => (
            <span
              key={idx}
              className="inline-block px-3 py-1 text-sm rounded-full bg-peach-100 text-peach-700 border border-peach-200"
            >
              {trigger}
            </span>
          ))}
        </div>
      )}
    </Card>
  );
}
