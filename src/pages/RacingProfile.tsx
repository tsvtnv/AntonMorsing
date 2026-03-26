import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Calendar, MapPin, Flag } from 'lucide-react';
import { IMAGES } from '../images';

export const RacingProfile = () => {
  return (
    <div className="pt-24 sm:pt-32 pb-16 sm:pb-20 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-20"
        >
          <span className="text-accent text-xs font-bold uppercase tracking-[0.3em] mb-4 block">The Stats</span>
          <h1 className="text-4xl sm:text-6xl md:text-9xl font-black tracking-tighter leading-none mb-8 sm:mb-12">
            RACING <span className="text-accent italic">PROFILE</span>
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
            <div className="md:col-span-1">
              <div className="bg-secondary p-5 sm:p-8 rounded-sm border border-white/5 sticky top-24 sm:top-32">
                <div className="aspect-square bg-primary rounded-sm overflow-hidden mb-8 border border-white/10">
                  <img src={IMAGES.podiumFull} alt="Anton Morsing" className="w-full h-full object-cover" />
                </div>
                <div className="space-y-6">
                  {[
                    { label: 'Nationality', value: 'Danish' },
                    { label: 'Team', value: 'Racar Motorsport' },
                    { label: 'Series', value: 'Formula 4 / GT' },
                    { label: 'Car Number', value: '#24' },
                  ].map((item, i) => (
                    <div key={i} className="flex justify-between items-center border-b border-white/5 pb-4">
                      <span className="text-slate-500 text-xs uppercase font-bold tracking-widest">{item.label}</span>
                      <span className="text-white font-bold uppercase">{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="md:col-span-2 space-y-12">
              <section>
                <h3 className="text-2xl sm:text-3xl font-black mb-6 sm:mb-8 tracking-tighter flex items-center gap-3">
                  <Trophy className="text-accent" />
                  CAREER HIGHLIGHTS
                </h3>
                <div className="grid grid-cols-1 gap-4">
                  {[
                    "Multiple Karting Championship Podiums",
                    "Top 5 Finish in Junior Formula Debut",
                    "Fastest Lap Award - National Karting Series",
                    "Official Driver for Racar Motorsport",
                  ].map((item, i) => (
                    <div key={i} className="p-4 sm:p-6 bg-secondary border border-white/5 rounded-sm flex items-center gap-4 sm:gap-6 group hover:border-accent/30 transition-all">
                      <div className="text-accent font-black text-2xl italic">0{i+1}</div>
                      <div className="text-white font-bold uppercase tracking-tight">{item}</div>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h3 className="text-2xl sm:text-3xl font-black mb-6 sm:mb-8 tracking-tighter flex items-center gap-3">
                  <Calendar className="text-accent" />
                  SEASON SCHEDULE
                </h3>
                <div className="space-y-4">
                  {[
                    { date: 'APR 12-14', track: 'Jyllandsringen', event: 'Season Opener', status: 'Upcoming' },
                    { date: 'MAY 24-26', track: 'Padborg Park', event: 'Round 2', status: 'Upcoming' },
                    { date: 'JUN 14-16', track: 'Ring Djursland', event: 'Summer Trophy', status: 'Upcoming' },
                    { date: 'AUG 02-04', track: 'Copenhagen', event: 'Grand Prix', status: 'Upcoming' },
                  ].map((item, i) => (
                    <div key={i} className="p-4 sm:p-6 bg-secondary border border-white/5 rounded-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4 sm:gap-6">
                      <div className="flex items-center gap-6 w-full md:w-auto">
                        <div className="text-accent font-black text-xl italic w-24">{item.date}</div>
                        <div>
                          <div className="text-white font-bold uppercase tracking-tight">{item.event}</div>
                          <div className="text-slate-500 text-xs uppercase font-bold tracking-widest flex items-center gap-1">
                            <MapPin className="w-3 h-3" /> {item.track}
                          </div>
                        </div>
                      </div>
                      <div className="px-4 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-black uppercase tracking-widest text-slate-400">
                        {item.status}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
