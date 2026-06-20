'use client';

import { motion } from 'framer-motion';
import { Card } from '@/components/ui';

interface WelcomeCardProps {
  name: string;
  examType: string;
}

function getTimeOfDayGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

function getSupportiveMessage(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'A fresh start to your day — you\'ve got this.';
  if (hour < 17) return 'Keep going steady. Small steps count.';
  return 'Wind down when you can. Rest fuels progress.';
}

export default function WelcomeCard({ name, examType }: WelcomeCardProps) {
  const greeting = getTimeOfDayGreeting();
  const supportiveMessage = getSupportiveMessage();

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <Card variant="elevated" className="col-span-full">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold text-text-heading">
              {greeting}, {name}
            </h2>
            <p className="mt-1 text-sm text-text-secondary">
              {supportiveMessage}
            </p>
          </div>
          <span className="inline-flex items-center rounded-full bg-bg-tinted-sage px-3 py-1 text-xs font-medium text-text-primary">
            {examType}
          </span>
        </div>
      </Card>
    </motion.div>
  );
}
