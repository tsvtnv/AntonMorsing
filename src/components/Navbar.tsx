import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronRight } from 'lucide-react';
import { NAV_ITEMS } from '../constants';
import { cn } from '../lib/utils';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-4 sm:px-6 py-4',
        scrolled ? 'bg-primary/80 backdrop-blur-lg border-b border-white/10 py-3' : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="relative w-10 h-10 flex items-center justify-center">
            <div className="absolute inset-0 bg-accent skew-x-[-12deg] rounded-sm group-hover:rotate-180 transition-transform duration-500" />
            <span className="relative text-primary font-black text-2xl italic -skew-x-[-12deg]">AM</span>
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-display font-black text-2xl tracking-tighter">
              MORSING<span className="text-accent">.</span>
            </span>
            <span className="text-[8px] uppercase tracking-[0.4em] text-accent font-bold">Motorsport</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                'text-sm font-medium uppercase tracking-widest transition-colors hover:text-accent',
                location.pathname === item.path ? 'text-accent' : 'text-slate-300'
              )}
            >
              {item.name}
            </Link>
          ))}
          <Link
            to="/contact"
            className="bg-white text-primary px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-accent hover:text-white transition-all transform hover:scale-105"
          >
            Partner
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-secondary/95 backdrop-blur-lg border-b border-white/10 p-6 md:hidden flex flex-col gap-1"
          >
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={cn(
                  'text-lg font-bold uppercase tracking-tighter flex items-center justify-between py-3 border-b border-white/5',
                  location.pathname === item.path ? 'text-accent' : 'text-white'
                )}
              >
                {item.name}
                <ChevronRight className="w-4 h-4 opacity-50" />
              </Link>
            ))}
            <Link
              to="/contact"
              onClick={() => setIsOpen(false)}
              className="mt-4 bg-accent text-primary px-8 py-3 rounded-sm font-black uppercase tracking-widest text-xs text-center hover:bg-white transition-all"
            >
              Partner With Anton
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
