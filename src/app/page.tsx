import { HeroSection, AudienceSection, HowItWorksSection, CTASection } from '@/components/landing';

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-bg-app scroll-smooth">
      <HeroSection />
      <AudienceSection />
      <HowItWorksSection />
      <CTASection />
    </main>
  );
}
