'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Button } from '@/components/ui';

export default function HeroSection() {
  return (
    <section className="min-h-[80vh] flex items-center bg-bg-app px-6 py-20 md:px-16 lg:px-24">
      <div className="max-w-3xl">
        <motion.h1
          className="text-4xl md:text-5xl lg:text-6xl font-bold text-text-heading leading-tight tracking-tight"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          Your calm companion through exam preparation
        </motion.h1>

        <motion.p
          className="mt-6 text-lg md:text-xl text-text-secondary leading-relaxed max-w-2xl"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.15 }}
        >
          Pal helps you track your emotional well-being, understand your stress
          patterns, and get empathetic support — designed for students preparing
          for JEE, NEET, CAT, GATE, UPSC, and board exams.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.3 }}
          className="mt-10"
        >
          <Link href="/onboarding">
            <Button size="lg" variant="primary">
              Start Your Journey
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
