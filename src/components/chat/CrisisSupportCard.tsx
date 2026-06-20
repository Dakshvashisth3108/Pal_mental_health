'use client';

import { Card, Button } from '@/components/ui';

interface CrisisSupportCardProps {
  visible: boolean;
  onAcknowledge: () => void;
}

export default function CrisisSupportCard({ visible, onAcknowledge }: CrisisSupportCardProps) {
  if (!visible) return null;

  return (
    <div className="px-4 py-3">
      <Card variant="crisis" className="space-y-4">
        <h3 className="text-lg font-semibold text-text-heading">We&apos;re here for you</h3>
        <p className="text-sm text-text-primary">
          It sounds like you might be going through something really difficult. Please know that
          you&apos;re not alone, and it&apos;s okay to ask for help.
        </p>
        <p className="text-sm text-text-secondary italic">
          Pal is not a replacement for professional mental health support.
        </p>
        <div className="space-y-2">
          <p className="text-sm font-medium text-text-heading">Helplines:</p>
          <ul className="space-y-1 text-sm text-text-primary">
            <li>• 988 Suicide and Crisis Lifeline</li>
            <li>• iCall India: 9152987821</li>
            <li>• Vandrevala Foundation: 1860-2662-345</li>
          </ul>
        </div>
        <Button variant="secondary" size="sm" onClick={onAcknowledge}>
          I understand
        </Button>
      </Card>
    </div>
  );
}
