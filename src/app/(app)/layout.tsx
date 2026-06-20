'use client';

import { useProfile } from '../providers';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import NavShell from '@/components/layout/NavShell';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const { isOnboarded } = useProfile();
  const router = useRouter();

  useEffect(() => {
    // Redirect to onboarding if no profile exists
    if (!isOnboarded) {
      router.replace('/onboarding');
    }
  }, [isOnboarded, router]);

  // While checking profile or redirecting, show nothing to avoid flash
  if (!isOnboarded) {
    return null;
  }

  return <NavShell>{children}</NavShell>;
}
