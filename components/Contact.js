'use client';
import { useState } from 'react';
import { Phone, MapPin, Clock, CalendarCheck } from 'lucide-react';
import Reveal from './Reveal';

const contacts = [
  { icon: Phone, title: 'Telefono', value: '+39 000 000 0000', sub: 'Numero verde gratuito' },
  { icon: MapPin, title: 'Indirizzo', value: 'Via della Meccanica, 10', sub: 'Città Demo, 00100' },
  { icon: Clock, title: 'Orari', value: 'Lun – Ven: 08:00 – 19:00', sub: 'Sab: 08:00 – 13:00' },
];

export default function Contact() {
  const [form, setForm] = useState({ targa: '', telefono: '', problema: '' });

  return (
    <section id="contatti" className="relative py-[120px] px-6 bg-slate-900">
      {/* Subtle radial glow — no photo */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_30%_60%,rgba(37,99,235,0.05)_0%,transparent_70%)]" />

      <div className="max-w-[1200px] mx-auto relative z-[1]">
        <Reveal>
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-red-500/10 border border-red-500/20 rounded-full px-5 py-2 mb-5">
              <Phone size={16} className="text-red-500" />
              <span className="text-red-300 text-[13px] font-medium">Emergenza? Siamo qui per te</span>
            </div>
            <h2 className="font-russo text-[clamp(28px,4vw,44px)] text-white">
              Problemi con l&apos;auto? <span className="text-brand-500">Non restare a piedi.</span>
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left: contact cards */}
          <Reveal delay={0.1}>
            <div className="flex flex-col gap-5">
              {contacts.map((c, i) => {
                const Icon = c.icon;
                return (
                  <div key={i} className="flex gap-4 items-start p-6 bg-slate-950/60 border border-white/6
                                          rounded-2xl hover:border-brand-500/15 transition-colors">
                    <div className="w-12 h-12 rounded-xl bg-brand-600/10 flex items-center justify-center flex-shrink-0">
                      <Icon size={22} className="text-brand-500" />
                    </div>
                    <div>
                      <div className="text-slate-500 text-[13px] font-medium mb-1">{c.title}</div>
                      <div className="text-white text-base font-semibold">{c.value}</div>
                      <div className="text-slate-600 text-[13px] mt-0.5">{c.sub}</div>
                    </div>
                  </div>
                );
              })}

              {/* Small photo accent — clear, not behind text */}
              <div className="grid grid-cols-2 gap-3 mt-1">
                <div className="rounded-xl overflow-hidden h-36">
                  <img src="https://images.unsplash.com/photo-1625047509248-ec889cbff17f?w=400&q=80&auto=format"
                    alt="Officina" className="w-full h-full object-cover" />
                </div>
                <div className="rounded-xl overflow-hidden h-36">
                  <img src="https://images.unsplash.com/photo-1615906655593-ad0386982a0f?w=400&q=80&auto=format"
                    alt="Team" className="w-full h-full object-cover" />
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right: form */}
          <Reveal delay={0.2}>
            <div className="bg-slate-950/60 border border-white/6 rounded-2xl p-10">
              <h3 className="font-russo text-[22px] text-white mb-2">Richiedi un preventivo</h3>
              <p className="text-slate-500 text-sm mb-7">Compila il form, ti rispondiamo entro 1 ora.</p>
              <div className="flex flex-col gap-4">
                <div>
                  <label className="block text-slate-400 text-[13px] font-medium mb-1.5">Targa del veicolo</label>
                  <input className="form-input" placeholder="Es. AB 123 CD"
                    value={form.targa} onChange={e => setForm({ ...form, targa: e.target.value })} />
                </div>
                <div>
                  <label className="block text-slate-400 text-[13px] font-medium mb-1.5">Numero di telefono</label>
                  <input className="form-input" placeholder="+39 333 000 0000"
                    value={form.telefono} onChange={e => setForm({ ...form, telefono: e.target.value })} />
                </div>
                <div>
                  <label className="block text-slate-400 text-[13px] font-medium mb-1.5">Descrivi il problema</label>
                  <textarea className="form-input resize-y min-h-[100px]" rows={4}
                    placeholder="Es. Spia motore accesa, rumore al freno, cambio gomme stagionale..."
                    value={form.problema} onChange={e => setForm({ ...form, problema: e.target.value })} />
                </div>
                <button className="btn-glow w-full justify-center mt-2 !py-4"
                  onClick={() => alert('Demo: Preventivo inviato con successo! ✓')}>
                  <CalendarCheck size={18} /> Invia Richiesta
                </button>
                <p className="text-slate-600 text-xs text-center">🔒 I tuoi dati sono protetti. Nessuno spam, promesso.</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
