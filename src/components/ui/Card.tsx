import { ReactNode } from 'react';

type CardVariant = 'default' | 'elevated' | 'wellness' | 'journal' | 'crisis';

interface CardProps {
  variant?: CardVariant;
  accentColor?: string;
  className?: string;
  children: ReactNode;
}

const variantStyles: Record<CardVariant, string> = {
  default: 'bg-bg-card border border-border-light shadow-card rounded-lg',
  elevated: 'bg-bg-card-elevated border border-border-default rounded-lg',
  wellness: 'bg-bg-card border border-border-light shadow-card rounded-lg',
  journal: 'bg-bg-input border border-border-default rounded-lg',
  crisis: 'bg-error-soft border border-error shadow-crisis rounded-lg',
};

export default function Card({
  variant = 'default',
  accentColor,
  className = '',
  children,
}: CardProps) {
  const baseStyles = variantStyles[variant];

  // Wellness variant gets a left accent border
  const wellnessStyle =
    variant === 'wellness' && accentColor
      ? { borderLeftWidth: '4px', borderLeftColor: accentColor }
      : undefined;

  return (
    <div
      className={`p-6 ${baseStyles} ${className}`}
      style={wellnessStyle}
    >
      {children}
    </div>
  );
}
