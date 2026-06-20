'use client';

import { useEffect, useState } from 'react';
import { useProfile } from '@/app/providers';
import { getCheckIns, getAnalyses } from '@/lib/storage/local-storage';
import WelcomeCard from '@/components/dashboard/WelcomeCard';
import QuickCheckInCTA from '@/components/dashboard/QuickCheckInCTA';
import RecentMoodCard from '@/components/dashboard/RecentMoodCard';
import LastInsightCard from '@/components/dashboard/LastInsightCard';
import type { DailyCheckIn, CheckInAnalysis } from '@/types/index';

export default function DashboardPage() {
  const { profile } = useProfile();
  const [checkIns, setCheckIns] = useState<DailyCheckIn[]>([]);
  const [analyses, setAnalyses] = useState<CheckInAnalysis[]>([]);

  useEffect(() => {
    setCheckIns(getCheckIns());
    setAnalyses(getAnalyses());
  }, []);

  const lastCheckIn = checkIns.length > 0 ? checkIns[checkIns.length - 1] : null;
  const lastAnalysis = analyses.length > 0 ? analyses[analyses.length - 1] : null;

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {/* Welcome — full width */}
        <div className="sm:col-span-2">
          <WelcomeCard
            name={profile?.name ?? 'there'}
            examType={profile?.examType ?? 'Exam'}
          />
        </div>

        {/* Quick Check-In CTA */}
        <QuickCheckInCTA />

        {/* Recent Mood */}
        <RecentMoodCard lastCheckIn={lastCheckIn} />

        {/* Last Insight — full width */}
        <div className="sm:col-span-2">
          <LastInsightCard lastAnalysis={lastAnalysis} />
        </div>
      </div>
    </div>
  );
}
