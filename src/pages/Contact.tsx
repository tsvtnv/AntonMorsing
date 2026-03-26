import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Instagram, Twitter, Send, CheckCircle2 } from 'lucide-react';

export const Contact = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="pt-24 sm:pt-32 pb-16 sm:pb-20 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-20"
        >
          <span className="text-accent text-xs font-bold uppercase tracking-[0.3em] mb-4 block">Get In Touch</span>
          <h1 className="text-4xl sm:text-6xl md:text-9xl font-black tracking-tighter leading-none mb-8 sm:mb-12">
            CONTACT <span className="text-accent italic">ANTON</span>
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 sm:gap-20">
            <div>
              <p className="text-xl sm:text-2xl text-white font-bold mb-8 sm:mb-12 leading-tight tracking-tight">
                For sponsorship inquiries, media requests, or general questions, please use the form or contact information below.
              </p>
              
              <div className="space-y-8">
                <div className="flex items-center gap-6 group cursor-pointer">
                  <div className="w-14 h-14 bg-secondary border border-white/5 rounded-sm flex items-center justify-center group-hover:border-accent transition-all">
                    <Mail className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <div className="text-slate-500 text-[10px] font-black uppercase tracking-widest mb-1">Email</div>
                    <div className="text-white font-bold text-lg">morsingmotorsport@gmail.com</div>
                  </div>
                </div>

                <div className="flex items-center gap-6 group cursor-pointer">
                  <div className="w-14 h-14 bg-secondary border border-white/5 rounded-sm flex items-center justify-center group-hover:border-accent transition-all">
                    <Instagram className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <div className="text-slate-500 text-[10px] font-black uppercase tracking-widest mb-1">Instagram</div>
                    <div className="text-white font-bold text-lg">@antonmorsing</div>
                  </div>
                </div>
              </div>

              <div className="mt-20 p-8 bg-accent/5 border border-accent/10 rounded-sm">
                <h4 className="text-accent font-black uppercase tracking-widest text-xs mb-4">Management</h4>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Anton is managed by Morsing Motorsport. For professional representation and legal inquiries, please contact our management team directly.
                </p>
              </div>
            </div>

            <div className="bg-secondary p-5 sm:p-8 md:p-12 rounded-sm border border-white/5 relative">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="h-full flex flex-col items-center justify-center text-center py-20"
                >
                  <CheckCircle2 className="w-20 h-20 text-accent mb-6" />
                  <h3 className="text-3xl font-black mb-4 tracking-tighter">MESSAGE SENT</h3>
                  <p className="text-slate-400">Thank you for reaching out. We will get back to you as soon as possible.</p>
                  <button 
                    onClick={() => setSubmitted(false)}
                    className="mt-8 text-accent font-bold uppercase tracking-widest text-xs hover:text-white transition-colors"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Full Name</label>
                      <input required type="text" className="w-full bg-primary border border-white/10 rounded-sm px-4 py-3 text-white focus:outline-none focus:border-accent transition-colors" placeholder="John Doe" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Email Address</label>
                      <input required type="email" className="w-full bg-primary border border-white/10 rounded-sm px-4 py-3 text-white focus:outline-none focus:border-accent transition-colors" placeholder="john@company.com" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Company (Optional)</label>
                    <input type="text" className="w-full bg-primary border border-white/10 rounded-sm px-4 py-3 text-white focus:outline-none focus:border-accent transition-colors" placeholder="Company Name" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Reason for Contact</label>
                    <select className="w-full bg-primary border border-white/10 rounded-sm px-4 py-3 text-white focus:outline-none focus:border-accent transition-colors appearance-none">
                      <option>Sponsorship Inquiry</option>
                      <option>Media Request</option>
                      <option>General Question</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Message</label>
                    <textarea required rows={5} className="w-full bg-primary border border-white/10 rounded-sm px-4 py-3 text-white focus:outline-none focus:border-accent transition-colors resize-none" placeholder="How can we help you?"></textarea>
                  </div>
                  <button type="submit" className="w-full bg-accent text-primary py-4 rounded-sm font-black uppercase tracking-widest hover:bg-white transition-all flex items-center justify-center gap-2 group">
                    Send Message
                    <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
