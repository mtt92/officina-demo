'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, MessageCircle, X } from 'lucide-react';

export default function FloatingActions() {
  const [open, setOpen] = useState(false);
  return (
    <div className="fixed bottom-6 right-6 z-[90] flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, y: 16, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.9 }} transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-2.5">
            <button onClick={() => alert('Demo: Chiamata simulata')}
              className="flex items-center gap-2.5 bg-green-600 text-white border-none rounded-[14px] px-5 py-3
                         font-semibold text-sm cursor-pointer shadow-[0_4px_20px_rgba(22,163,74,0.4)]">
              <Phone size={18} /> Chiama Ora
            </button>
            <button onClick={() => alert('Demo: WhatsApp simulato')}
              className="flex items-center gap-2.5 bg-[#25d366] text-white border-none rounded-[14px] px-5 py-3
                         font-semibold text-sm cursor-pointer shadow-[0_4px_20px_rgba(37,211,102,0.4)]">
              <MessageCircle size={18} /> WhatsApp
            </button>
          </motion.div>
        )}
      </AnimatePresence>
      <button onClick={() => setOpen(!open)}
        className={`w-14 h-14 rounded-2xl border-none cursor-pointer flex items-center justify-center text-white transition-all duration-300
          ${open ? 'bg-slate-800 shadow-[0_4px_20px_rgba(0,0,0,0.3)]' : 'bg-gradient-to-br from-brand-600 to-brand-500 shadow-[0_4px_24px_rgba(37,99,235,0.5)]'}`}>
        {open ? <X size={22} /> : <Phone size={22} />}
      </button>
    </div>
  );
}
