import React from 'react';
import { motion } from 'framer-motion';
import { Play, Download, Camera, Video, FileText } from 'lucide-react';

export const Media = () => {
  return (
    <div className="pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-20"
        >
          <span className="text-accent text-xs font-bold uppercase tracking-[0.3em] mb-4 block">The Gallery</span>
          <h1 className="text-6xl md:text-9xl font-black tracking-tighter leading-none mb-12">
            MEDIA <span className="text-accent italic">HUB</span>
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-32">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 0.98 }}
                className="aspect-square relative group overflow-hidden rounded-sm cursor-pointer border border-white/5"
              >
                <img
                  src={`https://picsum.photos/seed/media-${i}/800/800`}
                  alt={`Media ${i}`}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  {i % 3 === 0 ? <Video className="w-10 h-10 text-white" /> : <Camera className="w-10 h-10 text-white" />}
                </div>
              </motion.div>
            ))}
          </div>

          <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-12 bg-secondary border border-white/5 rounded-sm flex flex-col justify-between">
              <div>
                <h3 className="text-3xl font-black mb-4 tracking-tighter">PRESS PACK</h3>
                <p className="text-slate-400 mb-8">
                  Download the official Anton Morsing press kit including high-resolution photos, career overview, and sponsor information.
                </p>
              </div>
              <button className="flex items-center gap-3 text-accent font-black uppercase tracking-widest text-sm hover:text-white transition-colors group">
                <Download className="w-5 h-5 group-hover:-translate-y-1 transition-transform" />
                Download ZIP (45MB)
              </button>
            </div>

            <div className="p-12 bg-secondary border border-white/5 rounded-sm flex flex-col justify-between">
              <div>
                <h3 className="text-3xl font-black mb-4 tracking-tighter">LATEST REEL</h3>
                <p className="text-slate-400 mb-8">
                  Watch the latest highlights from the current racing season and behind-the-scenes content.
                </p>
              </div>
              <button className="flex items-center gap-3 text-white font-black uppercase tracking-widest text-sm hover:text-accent transition-colors group">
                <Play className="w-5 h-5 fill-white group-hover:fill-accent transition-colors" />
                Watch Now
              </button>
            </div>
          </section>
        </motion.div>
      </div>
    </div>
  );
};
