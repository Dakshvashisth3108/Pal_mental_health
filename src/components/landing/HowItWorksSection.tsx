'use client';

import { motion } from 'framer-motion';

const steps = [
  {
    number: 1,
    title: 'Share your context',
    description:
      'Tell Pal about your exam, preparation stage, and what stresses you most.',
  },
  {
    number: 2,
    title: 'Check in daily',
    description:
      'Log your mood, stress, energy, and thoughts in a quick daily check-in.',
  },
  {
    number: 3,
    title: 'Get insights',
    description:
      'Receive AI-powered emotional analysis, coping strategies, and weekly trend reports.',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' as const } },
};

export default function HowItWorksSection() {
  return (
    <section className="bg-bg-app px-6 py-20 md:px-16 lg:px-24">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          className="text-2xl md:text-3xl font-semibold text-text-heading text-center mb-12"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5 }}
        >
          How Pal works
        </motion.h2>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          {steps.map(({ number, title, description }) => (
            <motion.div
              key={number}
              variants={cardVariants}
              className="flex flex-col items-start gap-4 p-6 rounded-lg bg-bg-card-elevated shadow-card-elevated"
            >
              <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary text-charcoal font-semibold text-sm">
                {number}
              </div>
              <h3 className="text-lg font-semibold text-text-heading">
                {title}
              </h3>
              <p className="text-sm text-text-secondary leading-relaxed">
                {description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
