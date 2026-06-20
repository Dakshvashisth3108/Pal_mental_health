type SkeletonVariant = 'card' | 'text' | 'circle' | 'chart';

interface LoadingSkeletonProps {
  variant?: SkeletonVariant;
  className?: string;
}

const variantStyles: Record<SkeletonVariant, string> = {
  card: 'rounded-lg h-40 w-full',
  text: 'rounded h-4 w-3/4',
  circle: 'rounded-full h-10 w-10',
  chart: 'rounded-lg h-48 w-full',
};

export default function LoadingSkeleton({
  variant = 'text',
  className = '',
}: LoadingSkeletonProps) {
  return (
    <div
      className={`bg-fog-100 animate-pulse ${variantStyles[variant]} ${className}`}
      aria-hidden="true"
    />
  );
}
