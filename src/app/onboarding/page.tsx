'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useProfile } from '@/app/providers';
import { generateId } from '@/lib/utils/mood';
import StepIndicator from '@/components/onboarding/StepIndicator';
import NameStep from '@/components/onboarding/NameStep';
import ExamTypeStep from '@/components/onboarding/ExamTypeStep';
import PrepStageStep from '@/components/onboarding/PrepStageStep';
import StressSourcesStep from '@/components/onboarding/StressSourcesStep';
import SupportToneStep from '@/components/onboarding/SupportToneStep';
import type { UserProfile } from '@/app/providers';

const TOTAL_STEPS = 5;

interface FormData {
  name: string;
  examType: string;
  prepStage: string;
  stressSources: string[];
  supportTone: string;
}

export default function OnboardingPage() {
  const router = useRouter();
  const { setProfile } = useProfile();
  const [currentStep, setCurrentStep] = useState(0);
  const [direction, setDirection] = useState(1); // 1 = forward, -1 = backward
  const [formData, setFormData] = useState<FormData>({
    name: '',
    examType: '',
    prepStage: '',
    stressSources: [],
    supportTone: '',
  });

  const goNext = () => {
    setDirection(1);
    setCurrentStep((prev) => Math.min(prev + 1, TOTAL_STEPS - 1));
  };

  const goBack = () => {
    setDirection(-1);
    setCurrentStep((prev) => Math.max(prev - 1, 0));
  };

  const handleComplete = (tone: string) => {
    const now = new Date().toISOString();
    const profile: UserProfile = {
      id: generateId(),
      name: formData.name,
      examType: formData.examType as UserProfile['examType'],
      prepStage: formData.prepStage as UserProfile['prepStage'],
      stressSources: formData.stressSources,
      supportTone: tone as UserProfile['supportTone'],
      createdAt: now,
      updatedAt: now,
    };
    setProfile(profile);
    router.push('/dashboard');
  };

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 80 : -80,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -80 : 80,
      opacity: 0,
    }),
  };

  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return (
          <NameStep
            value={formData.name}
            onNext={(name) => {
              setFormData((prev) => ({ ...prev, name }));
              goNext();
            }}
          />
        );
      case 1:
        return (
          <ExamTypeStep
            value={formData.examType}
            onNext={(examType) => {
              setFormData((prev) => ({ ...prev, examType }));
              goNext();
            }}
            onBack={goBack}
          />
        );
      case 2:
        return (
          <PrepStageStep
            value={formData.prepStage}
            onNext={(prepStage) => {
              setFormData((prev) => ({ ...prev, prepStage }));
              goNext();
            }}
            onBack={goBack}
          />
        );
      case 3:
        return (
          <StressSourcesStep
            value={formData.stressSources}
            onNext={(stressSources) => {
              setFormData((prev) => ({ ...prev, stressSources }));
              goNext();
            }}
            onBack={goBack}
          />
        );
      case 4:
        return (
          <SupportToneStep
            value={formData.supportTone}
            onComplete={(tone) => {
              setFormData((prev) => ({ ...prev, supportTone: tone }));
              handleComplete(tone);
            }}
            onBack={goBack}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-bg-app flex items-center justify-center p-4">
      <div className="w-full max-w-lg bg-bg-card rounded-xl p-8 shadow-sm">
        <div className="mb-8">
          <StepIndicator currentStep={currentStep} totalSteps={TOTAL_STEPS} />
        </div>

        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={currentStep}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.25, ease: 'easeInOut' }}
          >
            {renderStep()}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
