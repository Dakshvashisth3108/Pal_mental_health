'use client';

import { createContext, useContext, useEffect, useState, useCallback, ReactNode } from 'react';

// ─── Theme Context ───────────────────────────────────────────────────────────

type ThemeMode = 'light' | 'dark' | 'system';

interface ThemeContextValue {
  theme: ThemeMode;
  setTheme: (mode: ThemeMode) => void;
  resolvedTheme: 'light' | 'dark';
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within a ThemeProvider');
  return ctx;
}

// ─── Profile Context ─────────────────────────────────────────────────────────

export interface UserProfile {
  id: string;
  name: string;
  examType: 'JEE' | 'NEET' | 'CAT' | 'GATE' | 'UPSC' | 'Boards' | 'Other';
  prepStage: 'early' | 'mid' | 'near-exam' | 'results';
  stressSources: string[];
  supportTone: 'gentle' | 'practical' | 'motivational' | 'older-sibling';
  createdAt: string;
  updatedAt: string;
}

interface ProfileContextValue {
  profile: UserProfile | null;
  setProfile: (profile: UserProfile) => void;
  isOnboarded: boolean;
}

const ProfileContext = createContext<ProfileContextValue | undefined>(undefined);

export function useProfile() {
  const ctx = useContext(ProfileContext);
  if (!ctx) throw new Error('useProfile must be used within a ProfileProvider');
  return ctx;
}

// ─── Providers Component ─────────────────────────────────────────────────────

function getSystemTheme(): 'light' | 'dark' {
  if (typeof window === 'undefined') return 'light';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function applyThemeClass(resolved: 'light' | 'dark') {
  const root = document.documentElement;
  if (resolved === 'dark') {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }
}

export default function Providers({ children }: { children: ReactNode }) {
  // ── Theme state ──
  const [theme, setThemeState] = useState<ThemeMode>('system');
  const [resolvedTheme, setResolvedTheme] = useState<'light' | 'dark'>('light');

  // Read saved theme on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem('pal_theme') as ThemeMode | null;
      if (saved && ['light', 'dark', 'system'].includes(saved)) {
        setThemeState(saved);
      }
    } catch {
      // localStorage unavailable — stay with default
    }
  }, []);

  // Resolve and apply theme
  useEffect(() => {
    const resolved = theme === 'system' ? getSystemTheme() : theme;
    setResolvedTheme(resolved);
    applyThemeClass(resolved);
  }, [theme]);

  // Listen for system preference changes when in 'system' mode
  useEffect(() => {
    if (theme !== 'system') return;

    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = (e: MediaQueryListEvent) => {
      const resolved = e.matches ? 'dark' : 'light';
      setResolvedTheme(resolved);
      applyThemeClass(resolved);
    };

    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, [theme]);

  const setTheme = useCallback((mode: ThemeMode) => {
    setThemeState(mode);
    try {
      localStorage.setItem('pal_theme', mode);
    } catch {
      // localStorage unavailable
    }
  }, []);

  // ── Profile state ──
  const [profile, setProfileState] = useState<UserProfile | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('pal_user_profile');
      if (saved) {
        setProfileState(JSON.parse(saved));
      }
    } catch {
      // localStorage unavailable or invalid JSON
    }
  }, []);

  const setProfile = useCallback((newProfile: UserProfile) => {
    setProfileState(newProfile);
    try {
      localStorage.setItem('pal_user_profile', JSON.stringify(newProfile));
    } catch {
      // localStorage unavailable
    }
  }, []);

  const isOnboarded = profile !== null;

  return (
    <ThemeContext.Provider value={{ theme, setTheme, resolvedTheme }}>
      <ProfileContext.Provider value={{ profile, setProfile, isOnboarded }}>
        {children}
      </ProfileContext.Provider>
    </ThemeContext.Provider>
  );
}
