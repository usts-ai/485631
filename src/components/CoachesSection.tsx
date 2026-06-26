import React from 'react';
import { motion } from 'framer-motion';
import { coaches } from '../data/mockData';
import CoachCard from './CoachCard';

const CoachesSection: React.FC = () => {
  return (
    <section id="coachs" className="py-24 sm:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0F] via-[#0D0D18] to-[#0A0A0F]" />
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-[#7B1FA2]/10 rounded-full blur-3xl -translate-y-1/2" />
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-[#007BFF]/10 rounded-full blur-3xl -translate-y-1/2" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12"
        >
          <div>
            <span className="text-sm font-semibold text-[#40E0D0] uppercase tracking-widest mb-4 block">
              Coachs populaires
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white">
              Les meilleurs{' '}
              <span className="bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] bg-clip-text text-transparent">
                a cote de vous
              </span>
            </h2>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="self-start sm:self-auto px-6 py-3 text-sm font-semibold text-white border border-white/10 rounded-xl hover:border-[#007BFF]/50 transition-colors"
          >
            Voir tous les coachs
          </motion.button>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {coaches.map((coach, i) => (
            <CoachCard key={coach.id} coach={coach} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CoachesSection;
