export interface CrisisDetectionResult {
  detected: boolean;
  severity: 'none' | 'low' | 'moderate' | 'severe';
  matchedPatterns: string[];
}

const SEVERE_PATTERNS: string[] = [
  'i want to die',
  'i want to end it',
  "i don't want to live",
  'i dont want to live',
  'i want to kill myself',
  'i want to disappear forever',
  'there is no point in living',
  "there's no point in living",
  'better off dead',
  'better off without me',
  'end my life',
  'no reason to live',
  'want to hurt myself',
  'self harm',
  'self-harm',
  'suicide',
  'suicidal',
];

const MODERATE_PATTERNS: string[] = [
  'no one cares',
  'nobody cares',
  "can't take this anymore",
  'cant take this anymore',
  "what's the point",
  'whats the point',
  'give up on everything',
  'nothing matters',
  "i'm worthless",
  'im worthless',
  "i'm a failure",
  'im a failure',
  'i hate myself',
  "can't go on",
  'cant go on',
];

export function detectCrisis(text: string): CrisisDetectionResult {
  if (!text) {
    return { detected: false, severity: 'none', matchedPatterns: [] };
  }

  const lowerText = text.toLowerCase();
  const matchedPatterns: string[] = [];

  let hasSevere = false;
  let hasModerate = false;

  for (const pattern of SEVERE_PATTERNS) {
    if (lowerText.includes(pattern)) {
      hasSevere = true;
      matchedPatterns.push(pattern);
    }
  }

  for (const pattern of MODERATE_PATTERNS) {
    if (lowerText.includes(pattern)) {
      hasModerate = true;
      matchedPatterns.push(pattern);
    }
  }

  if (hasSevere) {
    return { detected: true, severity: 'severe', matchedPatterns };
  }

  if (hasModerate) {
    return { detected: true, severity: 'moderate', matchedPatterns };
  }

  return { detected: false, severity: 'none', matchedPatterns: [] };
}
