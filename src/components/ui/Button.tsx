'use client';

import { ButtonHTMLAttributes, ReactNode } from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'destructive' | 'disabled';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends Omit<HTMLMotionProps<'button'>, 'children'> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
  disabled?: boolean;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary: 'bg-primary text-charcoal hover:bg-primary-hover',
  secondary: 'bg-transparent border border-border-default text-text-primary hover:bg-fog-100',
  ghost: 'bg-transparent text-text-secondary hover:bg-bg-tinted-sage',
  destructive: 'bg-peach-500 text-text-inverse hover:bg-peach-600',
  disabled: 'bg-disabled text-disabled-text cursor-not-allowed',
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-base',
};

export default function Button({
  variant = 'primary',
  size = 'md',
  children,
  className = '',
  disabled = false,
  ...props
}: ButtonProps) {
  const resolvedVariant = disabled ? 'disabled' : variant;

  return (
    <motion.button
      className={`inline-flex items-center justify-center rounded-md font-medium transition-colors ${variantStyles[resolvedVariant]} ${sizeStyles[size]} ${className}`}
      whileHover={disabled ? undefined : { scale: 1.02 }}
      whileTap={disabled ? undefined : { scale: 0.98 }}
      transition={{ duration: 0.15 }}
      disabled={disabled}
      {...props}
    >
      {children}
    </motion.button>
  );
}
