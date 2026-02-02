'use client';
import { useState } from 'react';
import { Wrench, Zap, CircleDot, Droplets, ShieldCheck, Thermometer, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import Reveal from './Reveal';
import ServiceModal from './ServiceModal';

const services = [
  {
    icon: CircleDot,
    title: 'Cambio Gomme',
    desc: 'Montaggio, smontaggio, equilibratura e stoccaggio pneumatici estivi e invernali.',
    image: 'https://images.unsplash.com/photo-1578844251758-2f71da64c96f?w=800&q=80&auto=format',
    items: ['Gomme estive e invernali', 'Equilibratura elettronica', 'Stoccaggio pneumatici', 'Riparazione forature'],
    longDesc: 'Il nostro reparto pneumatici è attrezzato con smontagomme ed equilibratrici di ultima generazione per cerchi in lega fino a 24 pollici. Offriamo il servizio di stoccaggio stagionale in ambiente climatizzato. Ogni cambio include il controllo pressione, usura battistrada e stato dei cerchi.',
    includes: ['Smontaggio e montaggio gomme', 'Equilibratura elettronica laser', 'Controllo pressione TPMS', 'Ispezione cerchi e valvole', 'Stoccaggio stagionale (opz.)', 'Riparazione forature con toppa'],
    duration: 'Da 30 a 60 minuti', warranty: 'Garanzia pneumatici inclusa',
    gallery: [
      'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=400&q=80&auto=format',
      'https://images.unsplash.com/photo-1596939024305-dd64c1379a13?w=400&q=80&auto=format',
      'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=400&q=80&auto=format',
    ],
  },
  {
    icon: Wrench,
    title: 'Meccanica Completa',
    desc: 'Dalla frizione al motore: interventi certificati con ricambi originali e aftermarket.',
    image: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=800&q=80&auto=format',
    items: ['Revisione motore', 'Sostituzione frizione', 'Riparazione cambio', 'Cinghia distribuzione'],
    longDesc: 'Il cuore della nostra officina. Gestiamo interventi dal più semplice al più complesso: dalla sostituzione cinghia distribuzione alla revisione completa del motore. Ogni lavoro viene eseguito con ricambi certificati e seguito da un collaudo su strada.',
    includes: ['Revisione completa motore', 'Sostituzione frizione e volano', 'Riparazione cambio manuale/auto', 'Cinghia distribuzione e servizi', 'Guarnizione testata', 'Pompa acqua e termostato'],
    duration: 'Da 2 ore a 2 giorni', warranty: 'Garanzia 24 mesi',
    gallery: [
      'https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=400&q=80&auto=format',
      'https://images.unsplash.com/photo-1487754180451-c456f719a1fc?w=400&q=80&auto=format',
      'https://images.unsplash.com/photo-1625047509248-ec889cbff17f?w=400&q=80&auto=format',
    ],
  },
  {
    icon: Zap,
    title: 'Elettronica & Diagnosi',
    desc: 'Diagnosi computerizzata multi-marca, reset spie e riprogrammazione centraline.',
    image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800&q=80&auto=format',
    items: ['Diagnosi OBD2', 'Reset spie motore/airbag', 'Riprogrammazione ECU', 'Check-up 50 punti'],
    longDesc: 'Grazie a strumentazione diagnostica professionale multi-marca leggiamo e interpretiamo ogni codice errore. Ci occupiamo di reset spie, aggiornamenti firmware centralina, diagnosi impianto elettrico e risoluzione di problematiche intermittenti.',
    includes: ['Lettura codici errore OBD2', 'Reset spie motore, ABS, airbag', 'Diagnosi impianto elettrico', 'Riprogrammazione centraline ECU', 'Aggiornamento firmware', 'Check-up elettronico 50 punti'],
    duration: 'Da 30 min a 2 ore', warranty: 'Diagnosi garantita',
    gallery: [
      'https://images.unsplash.com/photo-1530046339160-ce3e530c7d2f?w=400&q=80&auto=format',
      'https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?w=400&q=80&auto=format',
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=400&q=80&auto=format',
    ],
  },
  {
    icon: ShieldCheck,
    title: 'Tagliando Auto',
    desc: 'Tagliando completo secondo il programma del costruttore con ispezione 30 punti.',
    image: 'https://images.unsplash.com/photo-1625047509248-ec889cbff17f?w=800&q=80&auto=format',
    items: ['Cambio olio e filtro', 'Filtro aria e abitacolo', 'Controllo freni', 'Ispezione 30 punti'],
    longDesc: 'Il tagliando è il miglior investimento per la longevità del tuo veicolo. Seguiamo il programma di manutenzione del costruttore con olio e filtri certificati. Ogni tagliando include un\'ispezione visiva di 30 punti che copre freni, pneumatici, sospensioni e livelli liquidi.',
    includes: ['Cambio olio motore certificato', 'Sostituzione filtro olio', 'Filtro aria motore', 'Filtro abitacolo antipolline', 'Controllo livelli liquidi', 'Ispezione 30 punti sicurezza'],
    duration: 'Da 1 a 3 ore', warranty: 'Garanzia 24 mesi / 20.000 km',
    gallery: [
      'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=400&q=80&auto=format',
      'https://images.unsplash.com/photo-1615906655593-ad0386982a0f?w=400&q=80&auto=format',
      'https://images.unsplash.com/photo-1487754180451-c456f719a1fc?w=400&q=80&auto=format',
    ],
  },
  {
    icon: Droplets,
    title: 'Freni & Sospensioni',
    desc: 'Pastiglie, dischi, ammortizzatori e convergenza per sicurezza e comfort.',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800&q=80&auto=format',
    items: ['Pastiglie e dischi freno', 'Ammortizzatori e molle', 'Silent-block e bracci', 'Convergenza'],
    longDesc: 'La sicurezza su strada parte da freni e sospensioni efficienti. Sostituiamo pastiglie e dischi con ricambi di qualità equivalente o superiore all\'originale. Utilizziamo ammortizzatori delle migliori marche e completiamo ogni intervento con il controllo convergenza computerizzato.',
    includes: ['Sostituzione pastiglie freno', 'Sostituzione dischi freno', 'Cambio liquido freni DOT4', 'Ammortizzatori ant./post.', 'Molle e silent-block', 'Convergenza computerizzata'],
    duration: 'Da 1 a 4 ore', warranty: 'Garanzia 24 mesi',
    gallery: [
      'https://images.unsplash.com/photo-1596939024305-dd64c1379a13?w=400&q=80&auto=format',
      'https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=400&q=80&auto=format',
      'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=400&q=80&auto=format',
    ],
  },
  {
    icon: Thermometer,
    title: 'Climatizzazione',
    desc: 'Ricarica A/C, sanificazione ozono e diagnosi perdite per un abitacolo perfetto.',
    image: 'https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?w=800&q=80&auto=format',
    items: ['Ricarica gas R134a / R1234yf', 'Sanificazione con ozono', 'Sostituzione compressore', 'Diagnosi perdite UV'],
    longDesc: 'Un impianto di climatizzazione efficiente è fondamentale per il comfort e la sicurezza. Offriamo ricarica gas con stazione automatica certificata, sanificazione abitacolo con ozono per eliminare batteri e cattivi odori, e diagnosi completa con lampada UV.',
    includes: ['Ricarica gas R134a o R1234yf', 'Sanificazione abitacolo ozono', 'Sostituzione filtro antipolline', 'Controllo compressore A/C', 'Diagnosi perdite con UV', 'Test efficienza impianto'],
    duration: 'Da 30 min a 2 ore', warranty: 'Garanzia 12 mesi',
    gallery: [
      'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=400&q=80&auto=format',
      'https://images.unsplash.com/photo-1530046339160-ce3e530c7d2f?w=400&q=80&auto=format',
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=400&q=80&auto=format',
    ],
  },
];

export default function Services({ onBook }) {
  const [active, setActive] = useState(null);

  return (
    <>
      <section id="servizi" className="py-[120px] px-6">
        <div className="max-w-[1200px] mx-auto">
          <Reveal>
            <div className="text-center mb-16">
              <span className="text-brand-500 text-[13px] font-semibold tracking-[2px] uppercase">I Nostri Servizi</span>
              <h2 className="font-russo text-[clamp(28px,4vw,44px)] text-white mt-3">
                Tutto ciò che serve alla tua <span className="text-brand-500">auto</span>
              </h2>
              <p className="text-slate-500 mt-4 max-w-[520px] mx-auto leading-relaxed">
                6 reparti specializzati. Clicca su ogni servizio per scoprire tutti i dettagli.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s, i) => {
              const Icon = s.icon;
              return (
                <Reveal key={i} delay={i * 0.08}>
                  <motion.div className="card-dark h-full flex flex-col cursor-pointer group"
                    whileHover={{ y: -6 }} transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    onClick={() => setActive(s)}>
                    <div className="relative h-48 overflow-hidden rounded-t-[20px]">
                      <img src={s.image} alt={s.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-transparent to-transparent" />
                      <div className="absolute top-4 left-4 w-11 h-11 rounded-xl bg-brand-600/90 backdrop-blur-sm flex items-center justify-center">
                        <Icon size={22} className="text-white" />
                      </div>
                    </div>
                    <div className="p-7 flex flex-col flex-1">
                      <h3 className="font-russo text-[20px] text-white mb-2">{s.title}</h3>
                      <p className="text-slate-400 text-[14px] leading-relaxed mb-5">{s.desc}</p>
                      <div className="flex flex-col gap-2 mb-5">
                        {s.items.map((item, j) => (
                          <div key={j} className="flex items-center gap-2.5 text-slate-500 text-[13px]">
                            <div className="w-1.5 h-1.5 rounded-full bg-brand-500 flex-shrink-0" />
                            {item}
                          </div>
                        ))}
                      </div>
                      <div className="mt-auto flex items-center gap-2 text-brand-400 text-sm font-semibold group-hover:text-brand-300 transition-colors">
                        Scopri di più <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                      </div>
                    </div>
                  </motion.div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <ServiceModal service={active} open={!!active} onClose={() => setActive(null)} onBook={onBook} />
    </>
  );
}
