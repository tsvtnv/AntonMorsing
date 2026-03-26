import React from 'react';
import { motion } from 'framer-motion';
import { Instagram, Users, BarChart3, Globe2 } from 'lucide-react';

export const DigitalAudience = () => {
  return (
    <section className="py-16 sm:py-32 px-4 sm:px-6 bg-secondary relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-accent/5 -skew-x-12 translate-x-1/2 z-0" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 sm:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-accent text-xs font-bold uppercase tracking-[0.3em] mb-4 block">Reach</span>
            <h2 className="text-3xl sm:text-5xl md:text-7xl font-black tracking-tighter mb-6 sm:mb-8 leading-none">
              DIGITAL <br />
              <span className="text-accent italic">AUDIENCE</span>
            </h2>
            <p className="text-slate-400 text-base sm:text-lg mb-8 sm:mb-10 leading-relaxed max-w-lg">
              Anton has built a significant digital footprint, engaging with a global audience of motorsport enthusiasts, young drivers, and automotive brands.
            </p>
            
            <div className="grid grid-cols-2 gap-4 sm:gap-8">
              {[
                { icon: Users, label: 'Total Reach', value: '120K+' },
                { icon: Globe2, label: 'Countries', value: '45+' },
                { icon: BarChart3, label: 'Avg. Engagement', value: '8.4%' },
                { icon: Instagram, label: 'IG Followers', value: '88.9K' },
              ].map((stat, i) => (
                <div key={i} className="space-y-1">
                  <div className="flex items-center gap-2 text-accent">
                    <stat.icon className="w-4 h-4" />
                    <span className="text-white font-black text-2xl tracking-tighter">{stat.value}</span>
                  </div>
                  <div className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-square glass rounded-full p-12 flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-transparent opacity-50" />
              <div className="text-center relative z-10">
                <div className="text-6xl sm:text-8xl font-black text-white tracking-tighter mb-2">88K</div>
                <div className="text-accent font-bold uppercase tracking-[0.4em] text-sm">Followers</div>
                <div className="mt-8 flex justify-center gap-2">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div key={i} className="w-1 h-8 bg-accent/20 rounded-full overflow-hidden">
                      <motion.div
                        animate={{ height: ['20%', '100%', '20%'] }}
                        transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
                        className="w-full bg-accent"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
            {/* Floating elements */}
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -top-4 -right-4 p-4 glass rounded-sm text-xs font-bold uppercase tracking-widest"
            >
              +1.2K Weekly
            </motion.div>
            <motion.div
              animate={{ y: [0, 20, 0] }}
              transition={{ duration: 5, repeat: Infinity, delay: 1 }}
              className="absolute -bottom-4 -left-4 p-4 glass rounded-sm text-xs font-bold uppercase tracking-widest"
            >
              92% Male 18-34
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
