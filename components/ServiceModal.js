'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Check, Clock, Shield, ArrowRight } from 'lucide-react';

export default function ServiceModal({ service, open, onClose, onBook }) {
  if (!service) return null;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />

          <motion.div
            className="relative w-full max-w-[720px] my-8 mx-4 bg-slate-900 border border-white/10 rounded-2xl overflow-hidden"
            initial={{ scale: 0.92, y: 40 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.92, y: 40 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Hero image */}
            <div className="relative h-[280px] overflow-hidden">
              <img src={service.image} alt={service.title}
                className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />
              <button onClick={onClose}
                className="absolute top-4 right-4 w-10 h-10 rounded-xl bg-black/40 backdrop-blur-sm
                           flex items-center justify-center text-white hover:bg-black/60 transition-colors
                           border-none cursor-pointer z-10">
                <X size={20} />
              </button>
              <div className="absolute bottom-6 left-6 right-6 z-10">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-11 h-11 rounded-xl bg-brand-600/90 backdrop-blur-sm flex items-center justify-center">
                    <service.icon size={22} className="text-white" />
                  </div>
                  <h2 className="font-russo text-[28px] text-white">{service.title}</h2>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="p-8">
              <p className="text-slate-300 text-base leading-relaxed mb-8">{service.longDesc}</p>

              {/* What's included */}
              <h3 className="font-russo text-lg text-white mb-4">Cosa include</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                {service.includes.map((item, i) => (
                  <div key={i} className="flex items-start gap-3 p-3 bg-white/3 rounded-xl">
                    <div className="w-6 h-6 rounded-full bg-brand-600/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check size={14} className="text-brand-400" />
                    </div>
                    <span className="text-slate-300 text-sm">{item}</span>
                  </div>
                ))}
              </div>

              {/* Info badges */}
              <div className="flex flex-wrap gap-3 mb-8">
                <div className="flex items-center gap-2 bg-white/5 rounded-xl px-4 py-2.5">
                  <Clock size={16} className="text-brand-400" />
                  <span className="text-slate-300 text-sm">{service.duration}</span>
                </div>
                <div className="flex items-center gap-2 bg-white/5 rounded-xl px-4 py-2.5">
                  <Shield size={16} className="text-green-400" />
                  <span className="text-slate-300 text-sm">{service.warranty}</span>
                </div>
              </div>

              {/* Gallery row */}
              {service.gallery && service.gallery.length > 0 && (
                <div className="mb-8">
                  <h3 className="font-russo text-lg text-white mb-4">In dettaglio</h3>
                  <div className="grid grid-cols-3 gap-2">
                    {service.gallery.map((img, i) => (
                      <div key={i} className="rounded-xl overflow-hidden h-28">
                        <img src={img} alt="" className="w-full h-full object-cover" />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* CTA */}
              <button className="btn-glow w-full justify-center !py-4" onClick={() => { onClose(); onBook(); }}>
                Prenota questo servizio <ArrowRight size={18} />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
