import { Card } from '@/components/ui';

interface RecommendationCardProps {
  recommendation: string;
}

export default function RecommendationCard({ recommendation }: RecommendationCardProps) {
  return (
    <Card variant="wellness" accentColor="#A8C7B8">
      <h3 className="text-lg font-semibold text-text-heading mb-2">Recommendation</h3>
      <p className="text-text-secondary leading-relaxed">{recommendation}</p>
    </Card>
  );
}
