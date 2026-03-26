import React from 'react';
import { motion } from 'framer-motion';
import { STATS } from '../constants';

export const StatsSection = () => {
  return (
    <section className="py-12 sm:py-24 px-4 sm:px-6 bg-secondary relative overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-12">
        {STATS.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="text-center"
          >
            <div className="text-3xl sm:text-5xl md:text-7xl font-black text-white mb-1 sm:mb-2 tracking-tighter">
              {stat.value}<span className="text-accent">{stat.suffix}</span>
            </div>
            <div className="text-xs uppercase tracking-[0.3em] text-slate-500 font-bold">
              {stat.label}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
