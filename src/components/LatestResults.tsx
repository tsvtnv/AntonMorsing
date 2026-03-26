import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Award, Timer } from 'lucide-react';

export const LatestResults = () => {
  const results = [
    { event: 'Danish F4 Championship', track: 'Jyllandsringen', pos: 'P1', date: 'Oct 2025' },
    { event: 'Nordic Karting Cup', track: 'Kristianstad', pos: 'P3', date: 'Aug 2025' },
    { event: 'Formula Junior Series', track: 'Padborg Park', pos: 'P2', date: 'Jun 2025' },
  ];

  return (
    <section className="py-16 sm:py-32 px-4 sm:px-6 bg-primary">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-accent text-xs font-bold uppercase tracking-[0.3em] mb-4 block">Performance</span>
            <h2 className="text-3xl sm:text-5xl md:text-7xl font-black tracking-tighter">RECENT <span className="text-accent italic">RESULTS</span></h2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-4 text-slate-500 text-xs font-bold uppercase tracking-widest"
          >
            <Timer className="w-4 h-4 text-accent" />
            Last Updated: March 2026
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {results.map((result, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -10 }}
              className="p-5 sm:p-8 bg-secondary border border-white/5 rounded-sm relative group overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <Trophy className="w-20 h-20 text-accent" />
              </div>
              <div className="text-accent font-black text-4xl italic mb-4">{result.pos}</div>
              <h3 className="text-xl font-black text-white mb-2 tracking-tighter uppercase">{result.event}</h3>
              <div className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-6">{result.track}</div>
              <div className="text-slate-400 text-sm">{result.date}</div>
              <div className="mt-6 w-full h-[1px] bg-white/5 group-hover:bg-accent/30 transition-colors" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
