'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { LoadingSkeleton } from '@/components/ui';
import { generateId } from '@/lib/utils/mood';
import { getToday } from '@/lib/utils/date';
import { saveCheckIn, saveAnalysis } from '@/lib/storage/local-storage';
import { getProfile } from '@/lib/storage/local-storage';
import CheckInForm from '@/components/check-in/CheckInForm';
import InsightResultView from '@/components/check-in/InsightResultView';
import type { DailyCheckIn, CheckInAnalysis } from '@/types/index';

type PageState = 'form' | 'loading' | 'result' | 'error';

export default function CheckInPage() {
  const router = useRouter();
  const [pageState, setPageState] = useState<PageState>('form');
  const [analysis, setAnalysis] = useState<CheckInAnalysis | null>(null);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (data: {
    moodScore: number;
    stressLevel: string;
    energyLevel: string;
    sleepHours: number;
    studyConfidence: number;
    journalEntry: string;
    triggerText?: string;
  }) => {
    // Build the check-in record
    const checkIn: DailyCheckIn = {
      id: generateId(),
      date: getToday(),
      moodScore: data.moodScore,
      stressLevel: data.stressLevel as DailyCheckIn['stressLevel'],
      energyLevel: data.energyLevel as DailyCheckIn['energyLevel'],
      sleepHours: data.sleepHours,
      studyConfidence: data.studyConfidence,
      journalEntry: data.journalEntry,
      triggerText: data.triggerText,
      createdAt: new Date().toISOString(),
    };

    // Save check-in to localStorage
    saveCheckIn(checkIn);

    // Show loading state
    setPageState('loading');

    try {
      // Get profile for API call
      const profile = getProfile();

      // POST to /api/analyze-checkin
      const response = await fetch('/api/analyze-checkin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          checkIn: {
            moodScore: data.moodScore,
            stressLevel: data.stressLevel,
            energyLevel: data.energyLevel,
            sleepHours: data.sleepHours,
            studyConfidence: data.studyConfidence,
            journalEntry: data.journalEntry,
            triggerText: data.triggerText,
          },
          profile: profile
            ? {
                name: profile.name,
                examType: profile.examType,
                prepStage: profile.prepStage,
                stressSources: profile.stressSources,
                supportTone: profile.supportTone,
              }
            : null,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => null);
        throw new Error(
          errorData?.error || 'Something went wrong while analyzing your check-in.'
        );
      }

      const result = await response.json();
      const analysisData: CheckInAnalysis = {
        ...result.analysis,
        checkInId: checkIn.id,
      };

      // Save analysis to localStorage
      saveAnalysis(analysisData);

      setAnalysis(analysisData);
      setPageState('result');
    } catch (err) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'Something went wrong. Your check-in has been saved.'
      );
      setPageState('error');
    }
  };

  const handleRetry = () => {
    setPageState('form');
    setErrorMessage('');
  };

  const handleDismiss = () => {
    router.push('/dashboard');
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      {/* Page Header */}
      {pageState === 'form' && (
        <div className="mb-8">
          <h1 className="text-2xl font-semibold text-text-heading">Daily Check-In</h1>
          <p className="mt-2 text-text-secondary">How are you feeling today?</p>
        </div>
      )}

      {/* Form State */}
      {pageState === 'form' && (
        <CheckInForm onSubmit={handleSubmit} isSubmitting={false} />
      )}

      {/* Loading State */}
      {pageState === 'loading' && (
        <div className="flex flex-col gap-5">
          <div className="mb-4">
            <h1 className="text-2xl font-semibold text-text-heading">Analyzing...</h1>
            <p className="mt-2 text-text-secondary">
              Taking a moment to understand how you&apos;re feeling.
            </p>
          </div>
          <LoadingSkeleton variant="card" />
          <LoadingSkeleton variant="card" />
          <LoadingSkeleton variant="card" className="h-24" />
        </div>
      )}

      {/* Result State */}
      {pageState === 'result' && analysis && (
        <div>
          <div className="mb-6">
            <h1 className="text-2xl font-semibold text-text-heading">Your Insights</h1>
            <p className="mt-2 text-text-secondary">
              Here&apos;s what we picked up from your check-in.
            </p>
          </div>
          <InsightResultView analysis={analysis} onDismiss={handleDismiss} />
        </div>
      )}

      {/* Error State */}
      {pageState === 'error' && (
        <div className="flex flex-col items-center gap-5 py-12 text-center">
          <div className="rounded-full bg-peach-100 p-4">
            <svg
              className="h-8 w-8 text-peach-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z"
              />
            </svg>
          </div>
          <div>
            <h2 className="text-lg font-medium text-text-heading">
              Couldn&apos;t complete analysis
            </h2>
            <p className="mt-2 text-sm text-text-secondary max-w-sm">
              {errorMessage}
            </p>
            <p className="mt-1 text-xs text-text-muted">
              Don&apos;t worry — your check-in has been saved.
            </p>
          </div>
          <button
            onClick={handleRetry}
            className="mt-4 rounded-md bg-primary px-6 py-3 text-sm font-medium text-charcoal hover:bg-primary-hover transition-colors"
          >
            Try Again
          </button>
        </div>
      )}
    </div>
  );
}
