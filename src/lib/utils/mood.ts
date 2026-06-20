/**
 * Returns a human-readable label for a mood score (1-10).
 * 1-3: "Low", 4-6: "Okay", 7-8: "Good", 9-10: "Great"
 */
export function getMoodLabel(score: number): string {
  if (score <= 3) return 'Low';
  if (score <= 6) return 'Okay';
  if (score <= 8) return 'Good';
  return 'Great';
}

/**
 * Returns a CSS variable string for the given stress level.
 */
export function getStressColor(level: string): string {
  switch (level) {
    case 'calm':
      return 'var(--color-mood-calm)';
    case 'okay':
      return 'var(--color-mood-okay)';
    case 'tense':
      return 'var(--color-mood-tense)';
    case 'overwhelmed':
      return 'var(--color-mood-overwhelmed)';
    default:
      return 'var(--color-text-secondary)';
  }
}

/**
 * Generates a simple unique ID using timestamp and random characters.
 */
export function generateId(): string {
  const timestamp = Date.now().toString(36);
  const random = Math.random().toString(36).substring(2, 8);
  return `${timestamp}-${random}`;
}
