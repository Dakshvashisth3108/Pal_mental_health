import { Card } from '@/components/ui';

interface WeeklySummaryCardProps {
  summary: string;
}

export default function WeeklySummaryCard({ summary }: WeeklySummaryCardProps) {
  return (
    <Card variant="elevated">
      <h3 className="text-lg font-semibold text-text-heading mb-2">Weekly Summary</h3>
      <p className="text-text-secondary leading-relaxed">{summary}</p>
    </Card>
  );
}
