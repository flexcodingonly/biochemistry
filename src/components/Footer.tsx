import React from 'react';
import { ActiveTab } from '../types';
import {
  AlertCircle,
  FlaskConical,
  Mail,
  ShieldCheck,
  Sparkles,
  Stethoscope,
} from 'lucide-react';

interface Props {
  onTabChange: (tab: ActiveTab) => void;
}

export const Footer: React.FC<Props> = ({ onTabChange }) => {
  const handleNav = (tab: ActiveTab) => {
    onTabChange(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 text-white border-t border-slate-800/80 pt-10 pb-8 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* MANDATORY MEDICAL DISCLAIMER BANNER */}
        <div className="p-4 sm:p-5 rounded-2xl bg-slate-900/90 border border-amber-500/30 flex flex-col sm:flex-row items-center sm:items-start gap-3.5 text-center sm:text-left">
          <div className="w-9 h-9 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center shrink-0 mt-0.5">
            <AlertCircle className="w-5 h-5" />
          </div>
          <div className="space-y-0.5">
            <span className="text-xs font-bold text-amber-300 uppercase tracking-wider block">
              Tıbbi Sorumluluk Reddi (Legal Disclaimer)
            </span>
            <p className="text-xs text-slate-300 leading-relaxed font-medium">
              Bu site bilgilendirme amaçlıdır, tanı ve tedavi için mutlaka doktorunuza danışınız. Laboratuvar sonuçları kişinin muayene bulguları, hastalık geçmişi ve hekim değerlendirmesi ile bir bütün olarak anlam kazanır.
            </p>
          </div>
        </div>

        {/* Brand & Clean Navigation Links */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-5 pt-2">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-cyan-500 text-slate-950 flex items-center justify-center font-bold">
              <FlaskConical className="w-5 h-5" />
            </div>
            <div>
              <div className="text-base font-extrabold tracking-tight font-heading">
                Sonmez<span className="text-cyan-400">Biyokimya</span>
              </div>
              <p className="text-[11px] text-slate-400 font-mono">
                Dr. Behçet Kemal Sönmez • Klinik Biyokimya ve Laboratuvar Rehberi
              </p>
            </div>
          </div>

          {/* Clean Navigation Links */}
          <nav className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-xs text-slate-400">
            <button
              onClick={() => handleNav('tahlil-rehberi')}
              className="text-cyan-400 font-bold hover:underline transition-colors flex items-center gap-1"
            >
              <Sparkles className="w-3 h-3 text-cyan-400" />
              <span>Tahlil Rehberi</span>
            </button>
            <button
              onClick={() => handleNav('hazirlik-rehberi')}
              className="hover:text-cyan-400 transition-colors"
            >
              Nasıl Hazırlanırım?
            </button>
            <button
              onClick={() => handleNav('organ-tahlilleri')}
              className="hover:text-cyan-400 transition-colors"
            >
              Organ Tahlilleri
            </button>
            <button
              onClick={() => handleNav('panel-mantigi')}
              className="hover:text-cyan-400 transition-colors"
            >
              Panel Mantığı
            </button>
            <button
              onClick={() => handleNav('tumor-belirtecleri')}
              className="hover:text-cyan-400 transition-colors"
            >
              Tümör Belirteçleri
            </button>
            <button
              onClick={() => handleNav('neden-degisti')}
              className="hover:text-cyan-400 transition-colors"
            >
              Sonucum Neden Değişti?
            </button>
            <button
              onClick={() => handleNav('perde-arkasi')}
              className="hover:text-cyan-400 transition-colors"
            >
              Perde Arkası
            </button>
            <button
              onClick={() => handleNav('ne-yapar')}
              className="hover:text-cyan-400 transition-colors"
            >
              Ana Sayfa
            </button>
            <button
              onClick={() => handleNav('hakkimizda')}
              className="hover:text-cyan-400 transition-colors text-slate-300 font-semibold"
            >
              Dr. Behçet Kemal Sönmez
            </button>
          </nav>
        </div>

        {/* Bottom Line */}
        <div className="flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-500 pt-4 border-t border-slate-800/60 gap-2">
          <div>
            © {new Date().getFullYear()} SonmezBiyokimya. Tüm hakları saklıdır.
          </div>
          <div className="flex items-center gap-4">
            <a
              href="mailto:sonmezbiyokimya@gmail.com"
              className="hover:text-cyan-400 transition-colors flex items-center gap-1.5"
            >
              <Mail className="w-3.5 h-3.5 text-cyan-400" />
              <span>sonmezbiyokimya@gmail.com</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
