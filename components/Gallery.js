'use client';
import { motion } from 'framer-motion';
import Reveal from './Reveal';

const photos = [
  { src: 'https://images.unsplash.com/photo-1625047509248-ec889cbff17f?w=800&q=80&auto=format', label: 'Area diagnosi', span: 'col-span-2 row-span-2' },
  { src: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=600&q=80&auto=format', label: 'Zona sollevatori', span: '' },
  { src: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=600&q=80&auto=format', label: 'Auto sportive', span: '' },
  { src: 'https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?w=600&q=80&auto=format', label: 'Attrezzature professionali', span: '' },
  { src: 'https://images.unsplash.com/photo-1615906655593-ad0386982a0f?w=600&q=80&auto=format', label: 'Il nostro team', span: '' },
  { src: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=80&auto=format', label: 'Officina premium', span: 'col-span-2' },
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-[100px] px-6 bg-slate-900/50">
      <div className="max-w-[1200px] mx-auto">
        <Reveal>
          <div className="text-center mb-14">
            <span className="text-brand-500 text-[13px] font-semibold tracking-[2px] uppercase">La Nostra Officina</span>
            <h2 className="font-russo text-[clamp(28px,4vw,44px)] text-white mt-3">
              Un ambiente <span className="text-brand-500">professionale</span>
            </h2>
            <p className="text-slate-500 mt-4 max-w-[480px] mx-auto leading-relaxed">
              800mq di spazio attrezzato con tecnologia di ultima generazione per ogni tipo di intervento.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 auto-rows-[200px]">
          {photos.map((photo, i) => (
            <Reveal key={i} delay={i * 0.06} className={photo.span}>
              <motion.div
                className="relative h-full rounded-2xl overflow-hidden group cursor-pointer"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.4 }}
              >
                <img src={photo.src} alt={photo.label}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent
                                opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-4 opacity-0
                                group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  <span className="text-white text-sm font-semibold">{photo.label}</span>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
