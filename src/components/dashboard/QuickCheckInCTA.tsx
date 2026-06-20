'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Card, Button } from '@/components/ui';

export default function QuickCheckInCTA() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.1 }}
    >
      <Card variant="default" className="flex flex-col items-center text-center">
        <p className="text-lg font-medium text-text-heading">
          How are you feeling today?
        </p>
        <p className="mt-1 text-sm text-text-secondary">
          Take a moment to check in
        </p>
        <Link href="/check-in" className="mt-4 w-full sm:w-auto">
          <Button variant="primary" size="lg" className="w-full sm:w-auto">
            Start Check-In
          </Button>
        </Link>
      </Card>
    </motion.div>
  );
}
