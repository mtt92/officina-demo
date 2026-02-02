import { Wrench } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="py-10 px-6 border-t border-white/5 bg-slate-950">
      <div className="max-w-[1200px] mx-auto flex justify-between items-center flex-wrap gap-4">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-600 to-brand-500 flex items-center justify-center text-white">
            <Wrench size={14} />
          </div>
          <span className="font-russo text-sm text-slate-500">OFFICINA MASTER</span>
        </div>
        <p className="text-slate-700 text-[13px]">
          © 2026 Officina Master — Sito demo realizzato da <span className="text-brand-500">La Tua Agenzia</span>
        </p>
      </div>
    </footer>
  );
}
