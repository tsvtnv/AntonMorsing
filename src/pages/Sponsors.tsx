import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, TrendingUp, Presentation, Camera, Users, Globe, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { IMAGES } from '../images';

export const Sponsors = () => {
  return (
    <div className="pt-24 sm:pt-32 pb-16 sm:pb-20 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-20"
        >
          <span className="text-accent text-xs font-bold uppercase tracking-[0.3em] mb-4 block">Partnerships</span>
          <h1 className="text-4xl sm:text-6xl md:text-9xl font-black tracking-tighter leading-none mb-8 sm:mb-12">
            SPONSOR <span className="text-accent italic">VALUE</span>
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 sm:gap-20 items-center mb-16 sm:mb-32">
            <div>
              <p className="text-xl sm:text-2xl text-white font-bold mb-6 sm:mb-8 leading-tight tracking-tight">
                Partnering with Anton Morsing is an investment in a high-growth personal brand at the intersection of motorsport and digital media.
              </p>
              <p className="text-slate-400 text-base sm:text-lg leading-relaxed mb-8 sm:mb-10">
                We offer brands more than just a logo on a car. We provide a platform for storytelling, high-quality content creation, and direct access to a passionate, engaged motorsport audience. 
                Our approach is professional, results-oriented, and built for long-term commercial success.
              </p>
              <Link
                to="/contact"
                className="bg-accent text-primary px-8 sm:px-10 py-3 sm:py-4 rounded-sm font-black uppercase tracking-widest text-xs sm:text-sm hover:bg-white transition-all inline-flex items-center gap-2 group"
              >
                Request Partnership Deck
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="aspect-[3/4] bg-secondary rounded-sm overflow-hidden border border-white/5">
                <img src={IMAGES.carAction} alt="Anton Morsing on track" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" />
              </div>
              <div className="aspect-[3/4] bg-secondary rounded-sm overflow-hidden border border-white/5 mt-12">
                <img src={IMAGES.portraitIntense} alt="Anton Morsing racing" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" />
              </div>
            </div>
          </div>

          <section className="mb-32">
            <h2 className="text-3xl sm:text-4xl font-black mb-10 sm:mb-16 tracking-tighter text-center">WHAT <span className="text-accent italic">PARTNERS GET</span></h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { icon: Globe, title: "Global Exposure", text: "Brand visibility across international racing events and digital platforms." },
                { icon: Users, title: "Audience Access", text: "Direct engagement with 88K+ followers and a dedicated motorsport community." },
                { icon: Camera, title: "Content Creation", text: "High-quality professional photography and video content for your brand." },
                { icon: Presentation, title: "Hospitality", text: "VIP experiences and networking opportunities at major race weekends." },
                { icon: TrendingUp, title: "Brand Growth", text: "Align with a rising star and benefit from a long-term athlete association." },
                { icon: CheckCircle2, title: "Professionalism", text: "A dedicated team focused on delivering measurable value for your brand." },
              ].map((item, i) => (
                <div key={i} className="p-6 sm:p-10 bg-secondary border border-white/5 rounded-sm hover:border-accent/30 transition-all group">
                  <item.icon className="w-10 h-10 text-accent mb-6" />
                  <h3 className="text-xl font-black mb-4 tracking-tighter text-white uppercase">{item.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{item.text}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-secondary p-8 sm:p-12 md:p-20 rounded-sm border border-white/5 text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-accent" />
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-black mb-8 tracking-tighter">BRAND <span className="text-accent italic">PLACEMENT</span></h2>
            <p className="text-slate-400 max-w-2xl mx-auto mb-12">
              We offer strategic placement opportunities designed for maximum impact and visibility.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              {['Race Suit', 'Helmet', 'Car Livery', 'Social Media', 'Website', 'Press Pack'].map((item, i) => (
                <span key={i} className="px-6 py-2 rounded-full bg-primary border border-white/10 text-xs font-bold uppercase tracking-widest text-white">
                  {item}
                </span>
              ))}
            </div>
          </section>
        </motion.div>
      </div>
    </div>
  );
};
