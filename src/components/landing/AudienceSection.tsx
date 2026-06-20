'use client';

import { motion } from 'framer-motion';
import {
  GraduationCap,
  Stethoscope,
  Briefcase,
  Cpu,
  Landmark,
  BookOpen,
} from 'lucide-react';

const exams = [
  { name: 'JEE', icon: GraduationCap },
  { name: 'NEET', icon: Stethoscope },
  { name: 'CAT', icon: Briefcase },
  { name: 'GATE', icon: Cpu },
  { name: 'UPSC', icon: Landmark },
  { name: 'Boards', icon: BookOpen },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' as const } },
};

export default function AudienceSection() {
  return (
    <section className="bg-bg-section px-6 py-20 md:px-16 lg:px-24">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          className="text-2xl md:text-3xl font-semibold text-text-heading text-center mb-12"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5 }}
        >
          Built for students like you
        </motion.h2>

        <motion.div
          className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          {exams.map(({ name, icon: Icon }) => (
            <motion.div
              key={name}
              variants={cardVariants}
              className="flex flex-col items-center gap-3 p-6 rounded-lg bg-bg-card shadow-card"
            >
              <Icon className="w-8 h-8 text-primary" strokeWidth={1.5} />
              <span className="text-sm font-medium text-text-primary">
                {name}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
