import type {
  UserProfile,
  DailyCheckIn,
  CheckInAnalysis,
  ChatMessage,
  WeeklyInsight,
} from '@/types/index';

// Namespaced localStorage keys
const PROFILE_KEY = 'pal_user_profile';
const CHECKINS_KEY = 'pal_checkins';
const ANALYSES_KEY = 'pal_checkin_analyses';
const CHAT_KEY = 'pal_chat_history';
const WEEKLY_KEY = 'pal_weekly_insights';

/**
 * Tests whether localStorage is available by performing a write-read-delete probe.
 */
export function isAvailable(): boolean {
  try {
    const testKey = '__pal_storage_test__';
    localStorage.setItem(testKey, 'test');
    const value = localStorage.getItem(testKey);
    localStorage.removeItem(testKey);
    return value === 'test';
  } catch {
    return false;
  }
}

// --- Profile ---

export function getProfile(): UserProfile | null {
  try {
    const raw = localStorage.getItem(PROFILE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as UserProfile;
  } catch {
    return null;
  }
}

export function saveProfile(profile: UserProfile): void {
  try {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
  } catch {
    // Silently fail — caller can check isAvailable() beforehand
  }
}

// --- Check-Ins ---

export function getCheckIns(): DailyCheckIn[] {
  try {
    const raw = localStorage.getItem(CHECKINS_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as DailyCheckIn[];
  } catch {
    return [];
  }
}

export function getRecentCheckIns(days: number): DailyCheckIn[] {
  const allCheckIns = getCheckIns();
  const now = new Date();
  const cutoff = new Date(now.getFullYear(), now.getMonth(), now.getDate() - days + 1);

  return allCheckIns.filter((checkIn) => {
    const checkInDate = new Date(checkIn.date);
    return checkInDate >= cutoff;
  });
}

export function saveCheckIn(checkIn: DailyCheckIn): void {
  try {
    const existing = getCheckIns();
    existing.push(checkIn);
    localStorage.setItem(CHECKINS_KEY, JSON.stringify(existing));
  } catch {
    // Silently fail
  }
}

// --- Analyses ---

export function getAnalyses(): CheckInAnalysis[] {
  try {
    const raw = localStorage.getItem(ANALYSES_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as CheckInAnalysis[];
  } catch {
    return [];
  }
}

export function getAnalysisForCheckIn(checkInId: string): CheckInAnalysis | null {
  const analyses = getAnalyses();
  return analyses.find((a) => a.checkInId === checkInId) ?? null;
}

export function saveAnalysis(analysis: CheckInAnalysis): void {
  try {
    const existing = getAnalyses();
    existing.push(analysis);
    localStorage.setItem(ANALYSES_KEY, JSON.stringify(existing));
  } catch {
    // Silently fail
  }
}

// --- Chat ---

export function getChatHistory(): ChatMessage[] {
  try {
    const raw = localStorage.getItem(CHAT_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as ChatMessage[];
  } catch {
    return [];
  }
}

export function getRecentChatHistory(count: number): ChatMessage[] {
  const history = getChatHistory();
  return history.slice(-count);
}

export function saveChatMessage(message: ChatMessage): void {
  try {
    const existing = getChatHistory();
    existing.push(message);
    localStorage.setItem(CHAT_KEY, JSON.stringify(existing));
  } catch {
    // Silently fail
  }
}

// --- Weekly Insights ---

export function getWeeklyInsights(): WeeklyInsight[] {
  try {
    const raw = localStorage.getItem(WEEKLY_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as WeeklyInsight[];
  } catch {
    return [];
  }
}

export function saveWeeklyInsight(insight: WeeklyInsight): void {
  try {
    const existing = getWeeklyInsights();
    existing.push(insight);
    localStorage.setItem(WEEKLY_KEY, JSON.stringify(existing));
  } catch {
    // Silently fail
  }
}

// --- Utility ---

/**
 * Removes all pal_* keys from localStorage.
 */
export function clear(): void {
  try {
    localStorage.removeItem(PROFILE_KEY);
    localStorage.removeItem(CHECKINS_KEY);
    localStorage.removeItem(ANALYSES_KEY);
    localStorage.removeItem(CHAT_KEY);
    localStorage.removeItem(WEEKLY_KEY);
  } catch {
    // Silently fail
  }
}
