import { UserProfile, DailyCheckIn, CheckInAnalysis, ChatMessage, WeeklyInsight } from './index';

export interface AnalyzeCheckInRequest {
  checkIn: {
    moodScore: number;
    stressLevel: string;
    energyLevel: string;
    sleepHours: number;
    studyConfidence: number;
    journalEntry: string;
    triggerText?: string;
  };
  profile: {
    name: string;
    examType: string;
    prepStage: string;
    stressSources: string[];
    supportTone: string;
  };
  recentCheckIns?: DailyCheckIn[];
}

export interface AnalyzeCheckInResponse {
  analysis: CheckInAnalysis;
}

export interface ChatRequest {
  message: string;
  context: {
    profile: UserProfile;
    recentCheckIns: DailyCheckIn[];
    recentAnalyses: CheckInAnalysis[];
    chatHistory: ChatMessage[];
  };
}

export interface ChatResponse {
  reply: string;
  crisisDetected: boolean;
}

export interface WeeklyInsightsRequest {
  checkIns: DailyCheckIn[];
  analyses: CheckInAnalysis[];
  profile: UserProfile;
}

export interface WeeklyInsightsResponse {
  insight: WeeklyInsight;
}

export interface ApiErrorResponse {
  error: string;
  code: 'AI_UNAVAILABLE' | 'PARSE_ERROR' | 'RATE_LIMITED' | 'INVALID_INPUT';
}
