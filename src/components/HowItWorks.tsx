import React from 'react';
import { motion } from 'framer-motion';
import { steps } from '../data/mockData';

const HowItWorks: React.FC = () => {
  return (
    <section id="fonctionnement" className="py-24 sm:py-32 bg-[#0A0A0F] relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-b from-[#007BFF]/5 to-transparent rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold text-[#40E0D0] uppercase tracking-widest mb-4 block">
            Comment ca marche
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-4">
            Trois etapes vers{' '}
            <span className="bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] bg-clip-text text-transparent">
              la victoire
            </span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          <div className="hidden md:block absolute top-16 left-[20%] right-[20%] h-px bg-gradient-to-r from-[#00C9FF]/0 via-[#00C9FF]/30 to-[#00C9FF]/0" />

          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              className="relative text-center group"
            >
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-[#00C9FF]/20 to-[#92FE9D]/20 border border-white/10 flex items-center justify-center relative"
              >
                <span className="text-2xl font-black bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] bg-clip-text text-transparent">
                  {step.number}
                </span>
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#00C9FF] to-[#92FE9D] opacity-0 group-hover:opacity-10 transition-opacity duration-500" />
              </motion.div>
              <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
              <p className="text-white/50 leading-relaxed max-w-xs mx-auto">{step.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 rounded-3xl overflow-hidden relative"
        >
          <img
            src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=1200&q=80"
            alt="Seance de coaching"
            className="w-full h-48 sm:h-64 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0F]/90 via-[#0A0A0F]/60 to-transparent flex items-center">
            <div className="p-6 sm:p-10 max-w-lg">
              <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3">
                Paiement securise et calendrier integre
              </h3>
              <p className="text-white/60">
                Reservez en un clic, payez en toute securite et recevez des rappels automatiques pour ne jamais manquer une seance.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HowItWorks;
