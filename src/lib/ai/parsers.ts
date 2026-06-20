import type { CheckInAnalysis, WeeklyInsight } from '@/types/index';
import { PalError } from '@/types/errors';

function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.length > 0;
}

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === 'string');
}

function isBurnoutSignal(value: unknown): value is 'low' | 'moderate' | 'high' {
  return value === 'low' || value === 'moderate' || value === 'high';
}

function isRiskLevel(value: unknown): value is 'safe' | 'watch' | 'high-risk' {
  return value === 'safe' || value === 'watch' || value === 'high-risk';
}

export function parseAnalysisResponse(raw: string): CheckInAnalysis {
  let parsed: Record<string, unknown>;

  try {
    parsed = JSON.parse(raw);
  } catch {
    throw new PalError(
      `Failed to parse analysis response as JSON: ${raw.slice(0, 100)}`,
      'PARSE_ERROR',
      'Pal received an unexpected response. Please try again.',
      true
    );
  }

  if (!parsed || typeof parsed !== 'object') {
    throw new PalError(
      'Analysis response is not a JSON object',
      'PARSE_ERROR',
      'Pal received an unexpected response. Please try again.',
      true
    );
  }

  const {
    emotionalSummary,
    primaryEmotion,
    likelyTriggers,
    thoughtPatterns,
    burnoutSignal,
    supportMessage,
    copingAction,
    nextStep,
    riskLevel,
    crisisDetected,
  } = parsed;

  if (!isNonEmptyString(emotionalSummary)) {
    throw new PalError(
      'Missing or invalid field: emotionalSummary',
      'PARSE_ERROR',
      'Pal received an incomplete response. Please try again.',
      true
    );
  }

  if (!isNonEmptyString(primaryEmotion)) {
    throw new PalError(
      'Missing or invalid field: primaryEmotion',
      'PARSE_ERROR',
      'Pal received an incomplete response. Please try again.',
      true
    );
  }

  if (!isStringArray(likelyTriggers)) {
    throw new PalError(
      'Missing or invalid field: likelyTriggers',
      'PARSE_ERROR',
      'Pal received an incomplete response. Please try again.',
      true
    );
  }

  if (!isStringArray(thoughtPatterns)) {
    throw new PalError(
      'Missing or invalid field: thoughtPatterns',
      'PARSE_ERROR',
      'Pal received an incomplete response. Please try again.',
      true
    );
  }

  if (!isBurnoutSignal(burnoutSignal)) {
    throw new PalError(
      'Missing or invalid field: burnoutSignal',
      'PARSE_ERROR',
      'Pal received an incomplete response. Please try again.',
      true
    );
  }

  if (!isNonEmptyString(supportMessage)) {
    throw new PalError(
      'Missing or invalid field: supportMessage',
      'PARSE_ERROR',
      'Pal received an incomplete response. Please try again.',
      true
    );
  }

  if (!isNonEmptyString(copingAction)) {
    throw new PalError(
      'Missing or invalid field: copingAction',
      'PARSE_ERROR',
      'Pal received an incomplete response. Please try again.',
      true
    );
  }

  if (!isNonEmptyString(nextStep)) {
    throw new PalError(
      'Missing or invalid field: nextStep',
      'PARSE_ERROR',
      'Pal received an incomplete response. Please try again.',
      true
    );
  }

  if (!isRiskLevel(riskLevel)) {
    throw new PalError(
      'Missing or invalid field: riskLevel',
      'PARSE_ERROR',
      'Pal received an incomplete response. Please try again.',
      true
    );
  }

  if (typeof crisisDetected !== 'boolean') {
    throw new PalError(
      'Missing or invalid field: crisisDetected',
      'PARSE_ERROR',
      'Pal received an incomplete response. Please try again.',
      true
    );
  }

  return {
    id: '',
    checkInId: '',
    emotionalSummary,
    primaryEmotion,
    likelyTriggers,
    thoughtPatterns,
    burnoutSignal,
    supportMessage,
    copingAction,
    nextStep,
    riskLevel,
    crisisDetected,
    createdAt: new Date().toISOString(),
  };
}

export function parseWeeklyResponse(raw: string): WeeklyInsight {
  let parsed: Record<string, unknown>;

  try {
    parsed = JSON.parse(raw);
  } catch {
    throw new PalError(
      `Failed to parse weekly response as JSON: ${raw.slice(0, 100)}`,
      'PARSE_ERROR',
      'Pal received an unexpected response. Please try again.',
      true
    );
  }

  if (!parsed || typeof parsed !== 'object') {
    throw new PalError(
      'Weekly response is not a JSON object',
      'PARSE_ERROR',
      'Pal received an unexpected response. Please try again.',
      true
    );
  }

  const {
    summary,
    topTriggers,
    recurringPatterns,
    moodTrendSummary,
    burnoutRisk,
    recommendation,
  } = parsed;

  if (!isNonEmptyString(summary)) {
    throw new PalError(
      'Missing or invalid field: summary',
      'PARSE_ERROR',
      'Pal received an incomplete response. Please try again.',
      true
    );
  }

  if (!isStringArray(topTriggers)) {
    throw new PalError(
      'Missing or invalid field: topTriggers',
      'PARSE_ERROR',
      'Pal received an incomplete response. Please try again.',
      true
    );
  }

  if (!isStringArray(recurringPatterns)) {
    throw new PalError(
      'Missing or invalid field: recurringPatterns',
      'PARSE_ERROR',
      'Pal received an incomplete response. Please try again.',
      true
    );
  }

  if (!isNonEmptyString(moodTrendSummary)) {
    throw new PalError(
      'Missing or invalid field: moodTrendSummary',
      'PARSE_ERROR',
      'Pal received an incomplete response. Please try again.',
      true
    );
  }

  if (!isBurnoutSignal(burnoutRisk)) {
    throw new PalError(
      'Missing or invalid field: burnoutRisk',
      'PARSE_ERROR',
      'Pal received an incomplete response. Please try again.',
      true
    );
  }

  if (!isNonEmptyString(recommendation)) {
    throw new PalError(
      'Missing or invalid field: recommendation',
      'PARSE_ERROR',
      'Pal received an incomplete response. Please try again.',
      true
    );
  }

  return {
    id: '',
    weekRange: '',
    summary,
    topTriggers,
    recurringPatterns,
    moodTrendSummary,
    burnoutRisk,
    recommendation,
    createdAt: new Date().toISOString(),
  };
}
