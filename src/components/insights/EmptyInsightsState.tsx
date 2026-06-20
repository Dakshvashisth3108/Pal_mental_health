import Link from 'next/link';
import { TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui';

export default function EmptyInsightsState() {
  return (
    <div className="flex flex-col items-center justify-center text-center py-16 px-6">
      <div className="w-16 h-16 rounded-full bg-sage-100 flex items-center justify-center mb-6">
        <TrendingUp className="w-8 h-8 text-sage-500" />
      </div>
      <h2 className="text-xl font-semibold text-text-heading mb-2">
        Keep checking in to unlock your weekly insights
      </h2>
      <p className="text-text-secondary text-sm max-w-md mb-8">
        At least 3 check-ins are needed to generate your weekly report
      </p>
      <Link href="/check-in">
        <Button variant="primary" size="md">
          Start a Check-In
        </Button>
      </Link>
    </div>
  );
}
