'use client';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Wrench, CalendarCheck, Menu, X } from 'lucide-react';

const links = [
  { id: 'servizi', label: 'Servizi' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'chi-siamo', label: 'Chi Siamo' },
  { id: 'recensioni', label: 'Recensioni' },
];

export default function Navbar({ onBook }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const go = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setOpen(false);
  };

  return (
    <nav className={`glass-nav ${scrolled ? 'shadow-[0_4px_30px_rgba(0,0,0,0.3)]' : ''}`}>
      <div className="max-w-[1200px] mx-auto px-6 flex items-center justify-between h-[72px]">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => go('hero')}>
          <div className="w-10 h-10 rounded-[10px] bg-gradient-to-br from-brand-600 to-brand-500 flex items-center justify-center">
            <Wrench size={20} className="text-white" />
          </div>
          <span className="font-russo text-lg text-white tracking-wide">OFFICINA MASTER</span>
        </div>
        <div className="hidden md:flex items-center gap-8">
          {links.map(({ id, label }) => (
            <button key={id} onClick={() => go(id)}
              className="bg-transparent border-none text-slate-400 text-sm font-medium cursor-pointer hover:text-white transition-colors">
              {label}
            </button>
          ))}
          <button className="btn-glow !py-2.5 !px-6 !text-[13px] !rounded-[10px]" onClick={onBook}>
            <CalendarCheck size={16} /> Prenota Appuntamento
          </button>
        </div>
        <button className="md:hidden bg-transparent border-none text-white cursor-pointer" onClick={() => setOpen(!open)}>
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }}
            className="overflow-hidden border-t border-white/5">
            <div className="px-6 py-4 flex flex-col gap-4">
              {links.map(({ id, label }) => (
                <button key={id} onClick={() => go(id)}
                  className="bg-transparent border-none text-slate-400 text-left py-2 hover:text-white transition-colors">
                  {label}
                </button>
              ))}
              <button onClick={() => { setOpen(false); onBook(); }}
                className="bg-transparent border-none text-brand-400 text-left py-2 font-semibold">
                Prenota Appuntamento
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
