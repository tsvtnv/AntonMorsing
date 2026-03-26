import React from 'react';
import { motion } from 'framer-motion';
import { IMAGES } from '../images';

export const About = () => {
  return (
    <div className="pt-24 sm:pt-32 pb-16 sm:pb-20 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-20"
        >
          <span className="text-accent text-xs font-bold uppercase tracking-[0.3em] mb-4 block">The Bio</span>
          <h1 className="text-4xl sm:text-6xl md:text-9xl font-black tracking-tighter leading-none mb-8 sm:mb-12">
            ABOUT <span className="text-accent italic">ANTON</span>
          </h1>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 sm:gap-20">
            <div className="space-y-8">
              <div className="aspect-[4/5] rounded-sm overflow-hidden border border-white/10">
                <img src={IMAGES.podiumPortrait} alt="Anton Morsing" className="w-full h-full object-cover" />
              </div>
            </div>

            <div className="space-y-8">
              <div className="text-slate-300 text-lg leading-relaxed space-y-6">
                <p>
                  Anton Morsing is a professional racing driver with a clear vision: to reach the pinnacle of motorsport. 
                  His journey is defined by a relentless pursuit of speed, technical precision, and an unwavering commitment to his craft.
                </p>
                <p>
                  Starting in karting at a young age, Anton quickly demonstrated the natural talent and mental fortitude required to succeed in one of the world's most competitive sports. 
                  Today, he is building a comprehensive personal brand that bridges the gap between high-performance racing and modern digital engagement.
                </p>
                <p>
                  Beyond the track, Anton is a dedicated athlete who understands the importance of discipline, physical conditioning, and commercial professionalism. 
                  He works closely with partners to deliver value that extends far beyond a logo on a car.
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-black mb-6 tracking-tighter text-white">CORE VALUES</h3>
                <div className="grid grid-cols-1 gap-4">
                  {['Discipline', 'Performance', 'Consistency', 'Professionalism', 'Growth'].map((val, i) => (
                    <div key={i} className="flex items-center gap-4 p-4 bg-secondary border border-white/5 rounded-sm">
                      <div className="w-2 h-2 bg-accent rounded-full" />
                      <span className="font-bold uppercase tracking-widest text-sm">{val}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Timeline */}
        <div className="py-20 border-t border-white/5">
          <h2 className="text-3xl sm:text-4xl font-black mb-10 sm:mb-16 tracking-tighter">RACING <span className="text-accent italic">JOURNEY</span></h2>
          <div className="space-y-12">
            {[
              { year: 'Early Years', title: 'Karting Foundations', text: 'Developing the fundamental skills and race craft in national and international karting competitions.' },
              { year: '2022-2023', title: 'Junior Formula Transition', text: 'Stepping up to single-seaters and proving pace in highly competitive junior categories.' },
              { year: '2024-2025', title: 'Professional Development', text: 'Building a serious career path with professional teams and expanding digital reach.' },
              { year: 'Future', title: 'The Global Stage', text: 'Focused on progressing through the FIA pyramid towards the highest levels of GT and Formula racing.' }
            ].map((item, i) => (
              <div key={i} className="flex flex-col md:flex-row gap-8 md:gap-20 border-l-2 border-accent/20 pl-8 relative">
                <div className="absolute -left-[9px] top-0 w-4 h-4 bg-accent rounded-full border-4 border-primary" />
                <div className="md:w-32 shrink-0">
                  <span className="text-accent font-black text-xl italic">{item.year}</span>
                </div>
                <div>
                  <h4 className="text-2xl font-black mb-2 tracking-tighter text-white uppercase">{item.title}</h4>
                  <p className="text-slate-400 max-w-2xl">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
