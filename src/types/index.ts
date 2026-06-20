export interface UserProfile {
  id: string;
  name: string;
  examType: 'JEE' | 'NEET' | 'CAT' | 'GATE' | 'UPSC' | 'Boards' | 'Other';
  prepStage: 'early' | 'mid' | 'near-exam' | 'results';
  stressSources: StressSource[];
  supportTone: 'gentle' | 'practical' | 'motivational' | 'older-sibling';
  createdAt: string;
  updatedAt: string;
}

export type StressSource =
  | 'syllabus-backlog'
  | 'parental-pressure'
  | 'mock-performance'
  | 'lack-of-focus'
  | 'fear-of-failure'
  | 'peer-comparison'
  | 'sleep-issues'
  | 'future-uncertainty'
  | 'burnout';

export type StressLevel = 'calm' | 'okay' | 'tense' | 'overwhelmed';
export type EnergyLevel = 'low' | 'medium' | 'high';
export type BurnoutSignal = 'low' | 'moderate' | 'high';
export type RiskLevel = 'safe' | 'watch' | 'high-risk';

export interface DailyCheckIn {
  id: string;
  date: string;                    // ISO date string (YYYY-MM-DD)
  moodScore: number;               // 1-10
  stressLevel: StressLevel;
  energyLevel: EnergyLevel;
  sleepHours: number;              // 0-24
  studyConfidence: number;         // 1-10
  journalEntry: string;
  triggerText?: string;
  createdAt: string;               // ISO timestamp
}

export interface CheckInAnalysis {
  id: string;
  checkInId: string;
  emotionalSummary: string;
  primaryEmotion: string;
  likelyTriggers: string[];
  thoughtPatterns: string[];
  burnoutSignal: BurnoutSignal;
  supportMessage: string;
  copingAction: string;
  nextStep: string;
  riskLevel: RiskLevel;
  crisisDetected: boolean;
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: string;
}

export interface WeeklyInsight {
  id: string;
  weekRange: string;
  summary: string;
  topTriggers: string[];
  recurringPatterns: string[];
  moodTrendSummary: string;
  burnoutRisk: BurnoutSignal;
  recommendation: string;
  createdAt: string;
}
