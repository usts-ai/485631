import React from 'react';
import { motion } from 'framer-motion';
import { Coach } from '../data/mockData';

interface CoachCardProps {
  coach: Coach;
  index: number;
}

const CoachCard: React.FC<CoachCardProps> = ({ coach, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ y: -6 }}
      className="group relative bg-white/[0.03] border border-white/5 rounded-2xl overflow-hidden hover:border-[#007BFF]/30 transition-colors duration-500"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={coach.image}
          alt={coach.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0F] via-transparent to-transparent" />
        <span className="absolute top-3 left-3 text-xs font-semibold px-3 py-1 rounded-full bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] text-[#0A0A0F]">
          {coach.badge}
        </span>
        <div className="absolute top-3 right-3 flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/50 backdrop-blur-sm">
          <svg className="w-3.5 h-3.5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
          <span className="text-xs text-white font-medium">{coach.rating}</span>
        </div>
      </div>

      <div className="p-5">
        <h3 className="text-lg font-bold text-white mb-1">{coach.name}</h3>
        <p className="text-sm text-[#40E0D0] mb-2">{coach.discipline}</p>
        <div className="flex items-center gap-1.5 text-white/40 text-sm mb-4">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          {coach.location}
        </div>
        <div className="flex items-center justify-between">
          <div>
            <span className="text-2xl font-bold text-white">{coach.price}€</span>
            <span className="text-sm text-white/40"> /seance</span>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-4 py-2 text-sm font-semibold text-[#0A0A0F] bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] rounded-xl"
          >
            Reserver
          </motion.button>
        </div>
        <p className="text-xs text-white/30 mt-3">{coach.reviews} avis verifies</p>
      </div>
    </motion.div>
  );
};

export default CoachCard;
