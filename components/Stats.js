'use client';
import { Shield, Car, Star, Clock } from 'lucide-react';
import Reveal from './Reveal';
import AnimatedNumber from './AnimatedNumber';

const stats = [
  { target: '20', suffix: '+', label: 'Anni di Esperienza', icon: Shield },
  { target: '5000', suffix: '+', label: 'Auto Riparate', icon: Car },
  { target: '100', suffix: '%', label: 'Clienti Soddisfatti', icon: Star },
  { target: '24', suffix: 'h', label: 'Tempi Medi Consegna', icon: Clock },
];

export default function Stats() {
  return (
    <section id="chi-siamo" className="relative py-[100px] px-6 overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img src="https://images.unsplash.com/photo-1487754180451-c456f719a1fc?w=1920&q=80&auto=format"
          alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-slate-950/90" />
      </div>

      <div className="max-w-[1200px] mx-auto relative z-[1]">
        <Reveal>
          <div className="text-center mb-16">
            <span className="text-brand-500 text-[13px] font-semibold tracking-[2px] uppercase">Perché Sceglierci</span>
            <h2 className="font-russo text-[clamp(28px,4vw,44px)] text-white mt-3">
              I numeri parlano <span className="text-brand-500">chiaro</span>
            </h2>
          </div>
        </Reveal>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((s, i) => {
            const Icon = s.icon;
            return (
              <Reveal key={i} delay={i * 0.1}>
                <div className="text-center p-10 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl hover:border-brand-500/25 transition-colors">
                  <div className="mb-4 flex justify-center"><Icon size={28} className="text-brand-500" /></div>
                  <div className="font-russo text-5xl text-white leading-none">
                    <AnimatedNumber target={s.target} suffix={s.suffix} />
                  </div>
                  <div className="text-slate-400 text-sm mt-3 font-medium">{s.label}</div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
