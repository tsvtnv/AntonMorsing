import React from 'react';
import { motion } from 'framer-motion';
import { SPONSORS } from '../constants';

export const SponsorStrip = () => {
  return (
    <section className="py-12 border-y border-white/5 bg-primary/50 overflow-hidden">
      <div className="flex whitespace-nowrap">
        <motion.div
          animate={{ x: [0, -1000] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="flex items-center gap-20 px-10"
        >
          {[...SPONSORS, ...SPONSORS].map((sponsor, i) => (
            <div key={i} className="flex items-center gap-4 grayscale opacity-30 hover:grayscale-0 hover:opacity-100 transition-all cursor-pointer">
              <img src={sponsor.logo} alt={sponsor.name} className="h-8 object-contain" referrerPolicy="no-referrer" />
              <span className="text-white font-black uppercase tracking-tighter text-xl italic">{sponsor.name}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
