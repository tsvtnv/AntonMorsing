import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { IMAGES } from '../images';

export const Hero = () => {
  return (
    <section className="relative h-[100svh] w-full overflow-hidden flex items-center justify-center pt-20">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <motion.img
          initial={{ scale: 1.2, opacity: 0 }}
          animate={{ scale: 1.05, opacity: 0.5 }}
          transition={{ duration: 2, ease: "easeOut" }}
          src={IMAGES.hero}
          alt="Racing background"
          className="w-full h-full object-cover animate-pulse-slow"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-primary/50 to-primary" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <motion.span 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1 }}
            className="inline-block px-4 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-[10px] md:text-xs font-bold uppercase tracking-[0.3em] mb-6"
          >
            Elite Racing Driver
          </motion.span>
          <h1 className="text-4xl sm:text-7xl md:text-9xl font-black tracking-tighter mb-6 leading-[0.85] text-white">
            ANTON <br />
            <span className="text-accent italic">MORSING</span>
          </h1>
          <p className="text-slate-400 text-sm sm:text-base md:text-xl max-w-2xl mx-auto mb-8 sm:mb-10 leading-relaxed font-light px-2 sm:px-4">
            A high-performance personal brand built for the next generation of motorsport. 
            Showcasing the journey from karting to the global stage.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 px-4">
            <Link
              to="/contact"
              className="w-full sm:w-auto bg-accent text-primary px-8 sm:px-10 py-3 sm:py-4 rounded-sm font-black uppercase tracking-widest text-xs sm:text-sm hover:bg-white transition-all flex items-center justify-center gap-2 group shadow-lg shadow-accent/20"
            >
              Partner With Anton
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/racing"
              className="w-full sm:w-auto bg-white/5 backdrop-blur-sm border border-white/10 text-white px-8 sm:px-10 py-3 sm:py-4 rounded-sm font-black uppercase tracking-widest text-xs sm:text-sm hover:bg-white/10 transition-all"
            >
              Racing Profile
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[8px] md:text-[10px] uppercase tracking-[0.5em] text-slate-500">Scroll</span>
        <motion.div 
          animate={{ height: [20, 60, 20] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-[1px] bg-gradient-to-b from-accent to-transparent" 
        />
      </motion.div>
    </section>
  );
};
