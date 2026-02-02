'use client';
import { Wrench, Gauge, Shield } from 'lucide-react';
import Reveal from './Reveal';

export default function Hero() {
  const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=1920&q=80&auto=format"
          alt="Supercar garage"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/90 to-slate-950/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/40" />
      </div>

      <div className="grid-pattern absolute inset-0 z-[1]" />

      <div className="relative z-[2] max-w-[1200px] mx-auto px-6 pt-[120px] pb-20 w-full">
        <div className="max-w-[680px]">
          <Reveal>
            <div className="inline-flex items-center gap-2 bg-brand-600/15 border border-brand-500/25 rounded-full px-5 py-2 mb-8 backdrop-blur-sm">
              <Shield size={16} className="text-brand-500" />
              <span className="text-brand-300 text-[13px] font-medium">Garanzia 24 Mesi su tutti i ricambi</span>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <h1 className="font-russo text-[clamp(36px,6vw,72px)] text-white leading-[1.05] mb-6">
              Rimettiamo in moto{' '}
              <span className="bg-gradient-to-r from-brand-500 via-brand-400 to-brand-300 bg-clip-text text-transparent">
                la tua passione.
              </span>
            </h1>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="text-[clamp(16px,2vw,20px)] text-slate-300 leading-relaxed max-w-[540px] mb-10 font-light">
              Diagnosi computerizzata, meccanica di precisione e tagliandi certificati.
              L&apos;officina <span className="text-brand-400 font-semibold">4.0</span> a portata di click.
            </p>
          </Reveal>

          <Reveal delay={0.3}>
            <div className="flex gap-4 flex-wrap">
              <button className="btn-glow" onClick={() => go('contatti')}>
                <Wrench size={18} /> Richiedi Preventivo Gratuito
              </button>
              <button className="btn-outline" onClick={() => go('servizi')}>
                <Gauge size={18} /> Scopri i Servizi
              </button>
            </div>
          </Reveal>

          <Reveal delay={0.5}>
            <div className="flex gap-10 mt-16 flex-wrap">
              {[
                { val: '20+', label: 'Anni Esperienza' },
                { val: '5000+', label: 'Auto Riparate' },
                { val: '24h', label: 'Consegna Media' },
              ].map((s, i) => (
                <div key={i}>
                  <div className="font-russo text-[28px] text-brand-500">{s.val}</div>
                  <div className="text-[13px] text-slate-400 mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>

      <div className="animate-float absolute bottom-8 left-1/2 -translate-x-1/2 z-[2]">
        <div className="w-7 h-11 rounded-[14px] border-2 border-white/20 flex justify-center pt-2">
          <div className="w-[3px] h-2.5 rounded-full bg-white/40" />
        </div>
      </div>
    </section>
  );
}
