import React from 'react';
import { motion } from 'framer-motion';
import { Hero } from '../components/Hero';
import { StatsSection } from '../components/StatsSection';
import { SponsorStrip } from '../components/SponsorStrip';
import { LatestResults } from '../components/LatestResults';
import { DigitalAudience } from '../components/DigitalAudience';
import { Testimonials } from '../components/Testimonials';
import { ArrowRight, Instagram, Play, Trophy, Users, Zap, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { IMAGES, GALLERY_IMAGES } from '../images';

export const Home = () => {
  return (
    <div className="bg-primary">
      <Hero />
      <SponsorStrip />
      <StatsSection />
      
      <LatestResults />

      {/* About Preview */}
      <section className="py-16 sm:py-32 px-4 sm:px-6 relative overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-sm overflow-hidden border border-white/10 relative z-10">
              <img
                src={IMAGES.podiumPortrait}
                alt="Anton Morsing"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-transparent opacity-60" />
            </div>
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-accent/20 blur-3xl rounded-full z-0" />
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-accent/20 blur-3xl rounded-full z-0" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            <span className="text-accent text-xs font-bold uppercase tracking-[0.3em] mb-4 block">The Driver</span>
            <h2 className="text-3xl sm:text-5xl md:text-7xl font-black mb-6 sm:mb-8 tracking-tighter leading-none">
              BEYOND THE <br />
              <span className="text-accent italic">FINISH LINE</span>
            </h2>
            <p className="text-slate-400 text-base sm:text-lg mb-6 sm:mb-8 leading-relaxed">
              Anton Morsing is more than just a driver. He is a dedicated athlete with a relentless focus on performance, discipline, and building a world-class personal brand. 
              From the first time he sat in a kart to competing at the highest levels of junior formula, the goal has always been clear: excellence.
            </p>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 text-white font-bold uppercase tracking-widest text-sm hover:text-accent transition-colors group"
            >
              Read Full Bio
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>

      <DigitalAudience />

      {/* Sponsor Value */}
      <section className="py-16 sm:py-32 px-4 sm:px-6 bg-secondary relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 sm:mb-20">
            <span className="text-accent text-xs font-bold uppercase tracking-[0.3em] mb-4 block">Partnerships</span>
            <h2 className="text-3xl sm:text-5xl md:text-7xl font-black tracking-tighter">WHY PARTNER <span className="text-accent italic">WITH ANTON?</span></h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Zap,
                title: "High Performance",
                text: "Align your brand with elite motorsport performance and a driver committed to winning."
              },
              {
                icon: Users,
                title: "Digital Reach",
                text: "Leverage a growing audience of 88K+ followers across social platforms with high engagement."
              },
              {
                icon: Trophy,
                title: "Elite Association",
                text: "Premium placement on race suits, helmets, and digital content for global brand visibility."
              }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ scale: 1.02, borderColor: 'rgba(34, 197, 94, 0.3)' }}
                className="p-6 sm:p-10 bg-primary/50 border border-white/5 rounded-sm transition-all group cursor-default"
              >
                <div className="w-12 h-12 bg-accent/10 rounded-sm flex items-center justify-center mb-6 group-hover:bg-accent transition-colors">
                  <item.icon className="w-6 h-6 text-accent group-hover:text-primary transition-colors" />
                </div>
                <h3 className="text-2xl font-black mb-4 tracking-tighter">{item.title}</h3>
                <p className="text-slate-400 leading-relaxed">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Testimonials />

      {/* Featured Media Preview */}
      <section className="py-16 sm:py-32 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 sm:gap-8 mb-10 sm:mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-accent text-xs font-bold uppercase tracking-[0.3em] mb-4 block">Visuals</span>
              <h2 className="text-3xl sm:text-5xl md:text-7xl font-black tracking-tighter">ON TRACK <span className="text-accent italic">MEDIA</span></h2>
            </motion.div>
            <Link
              to="/media"
              className="bg-white text-primary px-8 py-3 rounded-sm font-black uppercase tracking-widest text-xs hover:bg-accent hover:text-white transition-all flex items-center gap-2 group"
            >
              View Gallery
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-4">
            {GALLERY_IMAGES.slice(0, 4).map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ scale: 0.98 }}
                className="aspect-square relative group overflow-hidden rounded-sm cursor-pointer"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-accent/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Play className="w-12 h-12 text-white fill-white" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 sm:py-32 px-4 sm:px-6 relative overflow-hidden">
        <motion.div 
          initial={{ scale: 1.1 }}
          whileInView={{ scale: 1 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0 bg-accent z-0" 
        />
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl sm:text-4xl md:text-6xl font-black text-primary mb-8 sm:mb-10 tracking-tighter leading-none">
              READY TO ACCELERATE YOUR BRAND'S GROWTH?
            </h2>
            <Link
              to="/contact"
              className="inline-block bg-primary text-white px-12 py-5 rounded-sm font-black uppercase tracking-widest hover:bg-white hover:text-primary transition-all transform hover:scale-105 shadow-2xl"
            >
              Get In Touch
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};
