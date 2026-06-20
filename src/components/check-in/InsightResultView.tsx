'use client';

import { motion } from 'framer-motion';
import { Button, Card } from '@/components/ui';
import type { CheckInAnalysis } from '@/types/index';

interface InsightResultViewProps {
  analysis: CheckInAnalysis;
  onDismiss: () => void;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring' as const, stiffness: 300, damping: 24 },
  },
};

function getBurnoutBadgeStyles(signal: string): string {
  switch (signal) {
    case 'low':
      return 'bg-sage-100 text-sage-700 border-sage-300';
    case 'moderate':
      return 'bg-peach-100 text-peach-700 border-peach-300';
    case 'high':
      return 'bg-error-soft text-peach-800 border-error';
    default:
      return 'bg-fog-100 text-text-secondary border-border-default';
  }
}

export default function InsightResultView({ analysis, onDismiss }: InsightResultViewProps) {
  return (
    <motion.div
      className="flex flex-col gap-5"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Crisis warning (simple placeholder) */}
      {analysis.crisisDetected && (
        <motion.div variants={cardVariants}>
          <Card variant="crisis" className="flex flex-col gap-3">
            <p className="text-sm font-semibold text-peach-800">
              ⚠️ We noticed some concerning language in your entry.
            </p>
            <p className="text-sm text-text-secondary">
              If you&apos;re in crisis, please reach out to a trusted person or call a helpline.
              You are not alone.
            </p>
            <p className="text-xs text-text-muted">
              988 Suicide &amp; Crisis Lifeline &bull; iCall India: 9152987821
            </p>
          </Card>
        </motion.div>
      )}

      {/* Card 1: Emotional Summary */}
      <motion.div variants={cardVariants}>
        <Card variant="default">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-medium text-text-muted">Emotional Summary</h3>
              <span className="inline-flex items-center rounded-full bg-primary-soft px-3 py-0.5 text-xs font-medium text-sage-700">
                {analysis.primaryEmotion}
              </span>
            </div>
            <p className="text-text-primary leading-relaxed">{analysis.emotionalSummary}</p>
          </div>
        </Card>
      </motion.div>

      {/* Card 2: Likely Triggers */}
      <motion.div variants={cardVariants}>
        <Card variant="default">
          <h3 className="text-sm font-medium text-text-muted mb-3">Likely Triggers</h3>
          <div className="flex flex-wrap gap-2">
            {analysis.likelyTriggers.map((trigger, i) => (
              <span
                key={i}
                className="inline-flex items-center rounded-full bg-fog-100 border border-border-default px-3 py-1 text-sm text-text-secondary"
              >
                {trigger}
              </span>
            ))}
          </div>
        </Card>
      </motion.div>

      {/* Card 3: Thought Patterns */}
      <motion.div variants={cardVariants}>
        <Card variant="default">
          <h3 className="text-sm font-medium text-text-muted mb-3">Thought Patterns</h3>
          <ul className="flex flex-col gap-2">
            {analysis.thoughtPatterns.map((pattern, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-text-primary">
                <span className="text-primary mt-0.5">•</span>
                <span>{pattern}</span>
              </li>
            ))}
          </ul>
        </Card>
      </motion.div>

      {/* Card 4: Burnout Signal */}
      <motion.div variants={cardVariants}>
        <Card variant="default">
          <h3 className="text-sm font-medium text-text-muted mb-3">Burnout Signal</h3>
          <span
            className={`inline-flex items-center rounded-full border px-4 py-1.5 text-sm font-medium capitalize ${getBurnoutBadgeStyles(analysis.burnoutSignal)}`}
          >
            {analysis.burnoutSignal}
          </span>
        </Card>
      </motion.div>

      {/* Card 5: Support Message */}
      <motion.div variants={cardVariants}>
        <Card variant="elevated">
          <p className="text-lg text-text-primary leading-relaxed font-medium">
            {analysis.supportMessage}
          </p>
        </Card>
      </motion.div>

      {/* Card 6: Coping Action + Next Step */}
      <motion.div variants={cardVariants}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Card variant="wellness" accentColor="var(--color-primary)">
            <h3 className="text-sm font-medium text-text-muted mb-2">Coping Action</h3>
            <p className="text-sm text-text-primary">{analysis.copingAction}</p>
          </Card>
          <Card variant="wellness" accentColor="var(--color-accent-cool)">
            <h3 className="text-sm font-medium text-text-muted mb-2">Next Step</h3>
            <p className="text-sm text-text-primary">{analysis.nextStep}</p>
          </Card>
        </div>
      </motion.div>

      {/* Back to Dashboard button */}
      <motion.div variants={cardVariants} className="pt-2">
        <Button
          variant="secondary"
          size="lg"
          className="w-full"
          onClick={onDismiss}
        >
          Back to Dashboard
        </Button>
      </motion.div>
    </motion.div>
  );
}
