'use client';

import { motion } from 'framer-motion';
import { Card } from '@/components/ui';
import { getMoodLabel } from '@/lib/utils/mood';
import type { DailyCheckIn } from '@/types/index';

interface RecentMoodCardProps {
  lastCheckIn: DailyCheckIn | null;
}

function getMoodColor(score: number): string {
  if (score <= 3) return 'var(--color-mood-overwhelmed)';
  if (score <= 5) return 'var(--color-mood-tense)';
  if (score <= 7) return 'var(--color-mood-okay)';
  return 'var(--color-mood-calm)';
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export default function RecentMoodCard({ lastCheckIn }: RecentMoodCardProps) {
  if (!lastCheckIn) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.2 }}
      >
        <Card variant="default" className="h-full">
          <h3 className="text-sm font-medium text-text-secondary">Recent Mood</h3>
          <p className="mt-3 text-sm text-text-secondary">No check-ins yet</p>
        </Card>
      </motion.div>
    );
  }

  const moodColor = getMoodColor(lastCheckIn.moodScore);
  const moodLabel = getMoodLabel(lastCheckIn.moodScore);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.2 }}
    >
      <Card variant="default" className="h-full">
        <h3 className="text-sm font-medium text-text-secondary">Recent Mood</h3>
        <div className="mt-3 flex items-baseline gap-2">
          <span
            className="text-3xl font-bold"
            style={{ color: moodColor }}
          >
            {lastCheckIn.moodScore}
          </span>
          <span className="text-sm text-text-secondary">/10</span>
          <span
            className="ml-2 inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium"
            style={{ backgroundColor: moodColor, color: '#fff' }}
          >
            {moodLabel}
          </span>
        </div>
        <p className="mt-2 text-xs text-text-secondary">
          {formatDate(lastCheckIn.createdAt)}
        </p>
      </Card>
    </motion.div>
  );
}
