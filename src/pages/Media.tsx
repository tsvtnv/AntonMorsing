import React from 'react';
import { motion } from 'framer-motion';
import { Play, Download, Camera, Video, FileText } from 'lucide-react';
import { GALLERY_IMAGES } from '../images';

export const Media = () => {
  return (
    <div className="pt-24 sm:pt-32 pb-16 sm:pb-20 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-20"
        >
          <span className="text-accent text-xs font-bold uppercase tracking-[0.3em] mb-4 block">The Gallery</span>
          <h1 className="text-4xl sm:text-6xl md:text-9xl font-black tracking-tighter leading-none mb-8 sm:mb-12">
            MEDIA <span className="text-accent italic">HUB</span>
          </h1>

          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-6 mb-16 sm:mb-32">
            {GALLERY_IMAGES.map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ scale: 0.98 }}
                className="aspect-square relative group overflow-hidden rounded-sm cursor-pointer border border-white/5"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Camera className="w-10 h-10 text-white" />
                </div>
              </motion.div>
            ))}
          </div>

          <section className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-8">
            <div className="p-6 sm:p-12 bg-secondary border border-white/5 rounded-sm flex flex-col justify-between">
              <div>
                <h3 className="text-2xl sm:text-3xl font-black mb-4 tracking-tighter">PRESS PACK</h3>
                <p className="text-slate-400 mb-8">
                  Download the official Anton Morsing press kit including high-resolution photos, career overview, and sponsor information.
                </p>
              </div>
              <button className="flex items-center gap-3 text-accent font-black uppercase tracking-widest text-sm hover:text-white transition-colors group">
                <Download className="w-5 h-5 group-hover:-translate-y-1 transition-transform" />
                Download ZIP (45MB)
              </button>
            </div>

            <div className="p-6 sm:p-12 bg-secondary border border-white/5 rounded-sm flex flex-col justify-between">
              <div>
                <h3 className="text-2xl sm:text-3xl font-black mb-4 tracking-tighter">LATEST REEL</h3>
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
