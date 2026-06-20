'use client';

import { useEffect, useState } from 'react';
import { LoadingSkeleton } from '@/components/ui';
import {
  getRecentCheckIns,
  getWeeklyInsights,
  saveWeeklyInsight,
} from '@/lib/storage/local-storage';
import type { DailyCheckIn, WeeklyInsight } from '@/types/index';

import MoodTrendChart from '@/components/insights/MoodTrendChart';
import StressTrendChart from '@/components/insights/StressTrendChart';
import SleepTrendChart from '@/components/insights/SleepTrendChart';
import WeeklySummaryCard from '@/components/insights/WeeklySummaryCard';
import TopTriggersCard from '@/components/insights/TopTriggersCard';
import PatternsCard from '@/components/insights/PatternsCard';
import RecommendationCard from '@/components/insights/RecommendationCard';
import EmptyInsightsState from '@/components/insights/EmptyInsightsState';

function getWeekRange(): string {
  const now = new Date();
  const startOfWeek = new Date(now);
  startOfWeek.setDate(now.getDate() - 6);
  const fmt = (d: Date) =>
    d.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' });
  return `${fmt(startOfWeek)} – ${fmt(now)}`;
}

export default function InsightsPage() {
  const [checkIns, setCheckIns] = useState<DailyCheckIn[]>([]);
  const [insight, setInsight] = useState<WeeklyInsight | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const recentCheckIns = getRecentCheckIns(7);
    setCheckIns(recentCheckIns);

    if (recentCheckIns.length < 3) {
      setLoading(false);
      return;
    }

    // Check for cached insight for this week range
    const weekRange = getWeekRange();
    const existingInsights = getWeeklyInsights();
    const cached = existingInsights.find((i) => i.weekRange === weekRange);

    if (cached) {
      setInsight(cached);
      setLoading(false);
      return;
    }

    // Fetch from API
    async function fetchInsight() {
      try {
        const response = await fetch('/api/generate-weekly-insights', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ checkIns: recentCheckIns }),
        });

        if (!response.ok) {
          throw new Error('Failed to generate insights');
        }

        const data = (await response.json()) as WeeklyInsight;
        saveWeeklyInsight(data);
        setInsight(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Something went wrong');
      } finally {
        setLoading(false);
      }
    }

    fetchInsight();
  }, []);

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
        <h1 className="text-2xl font-semibold text-text-heading">Weekly Insights</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <LoadingSkeleton variant="chart" />
          <LoadingSkeleton variant="chart" />
        </div>
        <LoadingSkeleton variant="chart" />
        <LoadingSkeleton variant="card" />
      </div>
    );
  }

  if (checkIns.length < 3) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-semibold text-text-heading mb-6">Weekly Insights</h1>
        <EmptyInsightsState />
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-semibold text-text-heading mb-4">Weekly Insights</h1>
        <p className="text-error text-sm">{error}</p>
      </div>
    );
  }

  // Prepare chart data from check-ins
  const moodData = checkIns.map((c) => ({ date: c.date, score: c.moodScore }));
  const stressData = checkIns.map((c) => ({ date: c.date, stressLevel: c.stressLevel }));
  const sleepData = checkIns.map((c) => ({ date: c.date, hours: c.sleepHours }));

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
      <h1 className="text-2xl font-semibold text-text-heading">Weekly Insights</h1>
      <p className="text-text-secondary text-sm">{getWeekRange()}</p>

      {/* Charts grid: mood + stress side by side, sleep full width */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-bg-card border border-border-light rounded-lg p-4">
          <h3 className="text-sm font-medium text-text-secondary mb-3">Mood Trend</h3>
          <MoodTrendChart data={moodData} />
        </div>
        <div className="bg-bg-card border border-border-light rounded-lg p-4">
          <h3 className="text-sm font-medium text-text-secondary mb-3">Stress Levels</h3>
          <StressTrendChart data={stressData} />
        </div>
      </div>

      <div className="bg-bg-card border border-border-light rounded-lg p-4">
        <h3 className="text-sm font-medium text-text-secondary mb-3">Sleep Hours</h3>
        <SleepTrendChart data={sleepData} />
      </div>

      {/* AI insight cards */}
      {insight && (
        <div className="space-y-4">
          <WeeklySummaryCard summary={insight.summary} />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <TopTriggersCard triggers={insight.topTriggers} />
            <PatternsCard patterns={insight.recurringPatterns} />
          </div>

          <RecommendationCard recommendation={insight.recommendation} />
        </div>
      )}
    </div>
  );
}
