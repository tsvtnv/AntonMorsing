import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

export const Testimonials = () => {
  const quotes = [
    {
      text: "Anton is one of the most disciplined young drivers we've worked with. His technical feedback and natural pace are exceptional.",
      author: "Team Principal",
      org: "Racar Motorsport"
    },
    {
      text: "The commercial value Anton brings through his digital presence is a game-changer for our brand activation in motorsport.",
      author: "Marketing Director",
      org: "Global Tech Partner"
    }
  ];

  return (
    <section className="py-16 sm:py-32 px-4 sm:px-6 bg-primary">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {quotes.map((quote, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="p-6 sm:p-12 bg-secondary border border-white/5 rounded-sm relative"
            >
              <Quote className="w-12 h-12 text-accent/20 absolute top-8 left-8" />
              <p className="text-xl md:text-2xl text-white font-medium italic mb-8 relative z-10 leading-relaxed">
                "{quote.text}"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-10 h-1 bg-accent" />
                <div>
                  <div className="text-white font-black uppercase tracking-tighter text-lg">{quote.author}</div>
                  <div className="text-accent text-xs font-bold uppercase tracking-widest">{quote.org}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
