'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Button } from '@/components/ui';

export default function CTASection() {
  return (
    <section className="bg-bg-section px-6 py-20 md:px-16 lg:px-24">
      <div className="max-w-2xl mx-auto text-center">
        <motion.h2
          className="text-2xl md:text-3xl font-semibold text-text-heading mb-4"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5 }}
        >
          Ready to take care of yourself?
        </motion.h2>

        <motion.p
          className="text-text-secondary text-base md:text-lg mb-10"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          Start your wellness journey in less than 2 minutes. No account needed.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Link href="/onboarding">
            <Button size="lg" variant="primary">
              Get Started
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
