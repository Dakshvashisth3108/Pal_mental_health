'use client';

import { motion } from 'framer-motion';
import { Card } from '@/components/ui';
import type { CheckInAnalysis } from '@/types/index';

interface LastInsightCardProps {
  lastAnalysis: CheckInAnalysis | null;
}

function getBurnoutBadgeStyles(signal: string): { bg: string; text: string } {
  switch (signal) {
    case 'high':
      return { bg: 'bg-peach-100', text: 'text-peach-700' };
    case 'moderate':
      return { bg: 'bg-amber-100', text: 'text-amber-700' };
    default:
      return { bg: 'bg-sage-100', text: 'text-sage-700' };
  }
}

function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength).trimEnd() + '…';
}

export default function LastInsightCard({ lastAnalysis }: LastInsightCardProps) {
  if (!lastAnalysis) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.3 }}
      >
        <Card variant="default" className="h-full">
          <h3 className="text-sm font-medium text-text-secondary">Latest Insight</h3>
          <p className="mt-3 text-sm text-text-secondary">
            Complete your first check-in to see insights
          </p>
        </Card>
      </motion.div>
    );
  }

  const badgeStyles = getBurnoutBadgeStyles(lastAnalysis.burnoutSignal);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.3 }}
    >
      <Card variant="default" className="h-full">
        <h3 className="text-sm font-medium text-text-secondary">Latest Insight</h3>
        <p className="mt-3 text-sm text-text-primary leading-relaxed">
          {truncate(lastAnalysis.emotionalSummary, 120)}
        </p>
        <div className="mt-3">
          <span
            className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${badgeStyles.bg} ${badgeStyles.text}`}
          >
            Burnout: {lastAnalysis.burnoutSignal}
          </span>
        </div>
      </Card>
    </motion.div>
  );
}
