export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

export interface CheckInInput {
  moodScore?: number | null;
  stressLevel?: string | null;
  energyLevel?: string | null;
  sleepHours?: number | null;
  studyConfidence?: number | null;
  journalEntry?: string | null;
  triggerText?: string | null;
}

const VALID_STRESS_LEVELS = ['calm', 'okay', 'tense', 'overwhelmed'] as const;
const VALID_ENERGY_LEVELS = ['low', 'medium', 'high'] as const;

export function validateCheckIn(data: CheckInInput): ValidationResult {
  const errors: Record<string, string> = {};

  // moodScore: must be a number, integer, between 1 and 10 (inclusive)
  if (
    data.moodScore == null ||
    typeof data.moodScore !== 'number' ||
    Number.isNaN(data.moodScore) ||
    !Number.isInteger(data.moodScore) ||
    data.moodScore < 1 ||
    data.moodScore > 10
  ) {
    errors.moodScore = 'Mood score must be between 1 and 10';
  }

  // stressLevel: must be one of the valid options
  if (
    data.stressLevel == null ||
    typeof data.stressLevel !== 'string' ||
    !(VALID_STRESS_LEVELS as readonly string[]).includes(data.stressLevel)
  ) {
    errors.stressLevel = 'Please select a stress level';
  }

  // energyLevel: must be one of the valid options
  if (
    data.energyLevel == null ||
    typeof data.energyLevel !== 'string' ||
    !(VALID_ENERGY_LEVELS as readonly string[]).includes(data.energyLevel)
  ) {
    errors.energyLevel = 'Please select an energy level';
  }

  // sleepHours: must be a number, between 0 and 24 (inclusive)
  if (
    data.sleepHours == null ||
    typeof data.sleepHours !== 'number' ||
    Number.isNaN(data.sleepHours) ||
    data.sleepHours < 0 ||
    data.sleepHours > 24
  ) {
    errors.sleepHours = 'Sleep hours must be between 0 and 24';
  }

  // studyConfidence: must be a number, integer, between 1 and 10 (inclusive)
  if (
    data.studyConfidence == null ||
    typeof data.studyConfidence !== 'number' ||
    Number.isNaN(data.studyConfidence) ||
    !Number.isInteger(data.studyConfidence) ||
    data.studyConfidence < 1 ||
    data.studyConfidence > 10
  ) {
    errors.studyConfidence = 'Study confidence must be between 1 and 10';
  }

  // journalEntry: must be a non-empty string (after trimming)
  if (
    data.journalEntry == null ||
    typeof data.journalEntry !== 'string' ||
    data.journalEntry.trim() === ''
  ) {
    errors.journalEntry = 'Please write a brief journal entry';
  }

  // triggerText is optional — never validate it

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
