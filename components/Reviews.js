'use client';
import { Star, Quote } from 'lucide-react';
import Reveal from './Reveal';

const reviews = [
  { name: 'Marco R.', text: 'Finalmente un meccanico onesto. Preventivo rispettato al centesimo. Ho fatto cambio gomme e tagliando, tutto perfetto.', date: '2 settimane fa', service: 'Cambio Gomme + Tagliando' },
  { name: 'Giulia B.', text: 'Veloci e precisi. La diagnosi ha trovato subito il problema alla centralina. La mia auto sembra nuova!', date: '1 mese fa', service: 'Diagnosi Elettronica' },
  { name: 'Alessandro P.', text: 'Spia motore accesa da mesi, risolto in mezza giornata. Prezzo onesto e spiegazioni chiare. Tornerò sicuramente.', date: '3 settimane fa', service: 'Riparazione Motore' },
  { name: 'Francesca M.', text: 'Ho portato la macchina per un rumore ai freni. Pastiglie e dischi sostituiti in poche ore, prezzo trasparente e risultato eccellente.', date: '1 settimana fa', service: 'Freni & Sospensioni' },
];

export default function Reviews() {
  return (
    <section id="recensioni" className="py-[120px] px-6">
      <div className="max-w-[1200px] mx-auto">
        <Reveal>
          <div className="text-center mb-16">
            <span className="text-brand-500 text-[13px] font-semibold tracking-[2px] uppercase">Recensioni</span>
            <h2 className="font-russo text-[clamp(28px,4vw,44px)] text-white mt-3">
              Cosa dicono i <span className="text-brand-500">nostri clienti</span>
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {reviews.map((r, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <div className="bg-gradient-to-br from-slate-900 to-slate-800/50 border border-white/5
                              rounded-2xl p-8 hover:border-brand-500/15 transition-all duration-300 hover:-translate-y-1 h-full flex flex-col">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, j) => <Star key={j} size={16} className="text-amber-500 fill-amber-500" />)}
                  </div>
                  <Quote size={24} className="text-brand-500/20" />
                </div>
                <p className="text-slate-300 text-[15px] leading-relaxed mb-5 italic flex-1">&ldquo;{r.text}&rdquo;</p>
                <div className="flex items-center justify-between pt-4 border-t border-white/5">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-slate-700 to-brand-600
                                    flex items-center justify-center text-white font-bold text-sm">
                      {r.name[0]}
                    </div>
                    <div>
                      <span className="text-white font-semibold text-sm block">{r.name}</span>
                      <span className="text-brand-400 text-xs">{r.service}</span>
                    </div>
                  </div>
                  <span className="text-slate-600 text-xs">{r.date}</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
