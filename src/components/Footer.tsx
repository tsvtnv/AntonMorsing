import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Twitter, Mail, ArrowUpRight } from 'lucide-react';
import { NAV_ITEMS } from '../constants';

export const Footer = () => {
  return (
    <footer className="bg-secondary border-t border-white/5 pt-12 sm:pt-20 pb-8 sm:pb-10 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 sm:gap-12 mb-12 sm:mb-20">
        <div className="col-span-1 md:col-span-2">
          <Link to="/" className="flex items-center gap-3 mb-8 group">
            <div className="relative w-12 h-12 flex items-center justify-center">
              <div className="absolute inset-0 bg-accent skew-x-[-12deg] rounded-sm group-hover:rotate-180 transition-transform duration-500" />
              <span className="relative text-primary font-black text-3xl italic -skew-x-[-12deg]">AM</span>
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-display font-black text-3xl tracking-tighter">
                MORSING<span className="text-accent">.</span>
              </span>
              <span className="text-[10px] uppercase tracking-[0.4em] text-accent font-bold">Motorsport</span>
            </div>
          </Link>
          <p className="text-slate-400 max-w-sm mb-8 leading-relaxed">
            Professional racing driver building a high-performance personal brand. 
            Focused on elite results and commercial value for partners.
          </p>
          <div className="flex gap-4">
            {[Instagram, Twitter, Mail].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-accent hover:border-accent transition-all group"
              >
                <Icon className="w-5 h-5 group-hover:text-primary" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-bold uppercase tracking-widest text-xs text-accent mb-6">Navigation</h4>
          <ul className="space-y-4">
            {NAV_ITEMS.map((item) => (
              <li key={item.path}>
                <Link to={item.path} className="text-slate-300 hover:text-white transition-colors flex items-center gap-2 group">
                  {item.name}
                  <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-bold uppercase tracking-widest text-xs text-accent mb-6">Contact</h4>
          <ul className="space-y-4 text-slate-300">
            <li>morsingmotorsport@gmail.com</li>
            <li>Based in Denmark</li>
            <li>Available for Global Partnerships</li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto border-t border-white/5 pt-10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500 uppercase tracking-widest">
        <p>© 2026 Anton Morsing. All Rights Reserved.</p>
        <div className="flex gap-8">
          <a href="#" className="hover:text-white">Privacy Policy</a>
          <a href="#" className="hover:text-white">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};
