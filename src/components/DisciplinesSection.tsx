import React from 'react';
import { motion } from 'framer-motion';
import { disciplines } from '../data/mockData';

const DisciplinesSection: React.FC = () => {
  return (
    <section id="disciplines" className="py-24 sm:py-32 bg-[#0A0A0F] relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#007BFF]/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold text-[#40E0D0] uppercase tracking-widest mb-4 block">
            Disciplines
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-4">
            Choisissez votre{' '}
            <span className="bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] bg-clip-text text-transparent">
              art martial
            </span>
          </h2>
          <p className="text-white/50 max-w-2xl mx-auto text-lg">
            Boxe, MMA, Muay Thai, Jiu-Jitsu et bien plus. Trouvez le coach parfait pour votre discipline.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {disciplines.map((discipline, i) => (
            <motion.div
              key={discipline.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              whileHover={{ y: -8 }}
              className="group relative rounded-2xl overflow-hidden cursor-pointer"
            >
              <div className="aspect-[3/4] relative">
                <img
                  src={discipline.image}
                  alt={discipline.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0F] via-[#0A0A0F]/40 to-transparent" />
                <div className="absolute inset-0 bg-[#007BFF]/0 group-hover:bg-[#007BFF]/10 transition-colors duration-500" />
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xl sm:text-2xl font-bold text-white">{discipline.name}</h3>
                  <span className="text-xs font-medium text-[#40E0D0] bg-[#40E0D0]/10 px-2.5 py-1 rounded-full">
                    {discipline.coaches} coachs
                  </span>
                </div>
                <p className="text-sm text-white/60 leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {discipline.description}
                </p>
                <motion.div
                  className="mt-3 h-0.5 bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] rounded-full"
                  initial={{ width: 0 }}
                  whileInView={{ width: '100%' }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.1, duration: 0.8 }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DisciplinesSection;
