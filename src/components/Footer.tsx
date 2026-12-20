import React from 'react';
import { ActiveTab } from '../types';
import { buildTabUrl } from '../utils/seo';
import { AlertCircle, FlaskConical, Mail } from 'lucide-react';

interface Props {
  onTabChange: (tab: ActiveTab) => void;
}

const FOOTER_COLUMNS: Array<{
  title: string;
  links: Array<{ id: ActiveTab; label: string }>;
}> = [
  {
    title: 'Hastalar İçin',
    links: [
      { id: 'tahlil-rehberi', label: 'Tahlil Rehberi (86 Test)' },
      { id: 'hazirlik-rehberi', label: 'Tahlile Nasıl Hazırlanırım?' },
      { id: 'organ-tahlilleri', label: 'Organlara Göre Tahliller' },
      { id: 'neden-degisti', label: 'Sonucum Neden Değişti? (RCV)' },
      { id: 'tumor-belirtecleri', label: 'Tümör Belirteçleri' },
    ],
  },
  {
    title: 'Klinik Lab',
    links: [
      { id: 'panel-mantigi', label: 'Biyokimya Panel Mantığı' },
      { id: 'test-secimi', label: 'Klinik Test Seçim Rehberi' },
      { id: 'hesaplayicilar', label: 'Klinik Hesaplayıcılar (8)' },
      { id: 'ilac-duzeyi', label: 'Terapötik İlaç Düzeyi (TDM)' },
      { id: 'referans-lab', label: 'Referans Aralığı Labı' },
    ],
  },
  {
    title: 'Lab Bilimi & Hekim',
    links: [
      { id: 'uzman-hub', label: 'Klinik Biyokimya Uzman Hub’ı' },
      { id: 'ana-sayfa', label: 'Ana Sayfa' },
      { id: 'hakkimizda', label: 'Uzm. Dr. Behçet Kemal Sönmez' },
      { id: 'interferans-atlasi', label: 'İnterferans & Numune Kalitesi' },
      { id: 'perde-arkasi', label: 'QC Stüdyosu & Perde Arkası' },
      { id: 'ne-yapar', label: 'Klinik Biyokimya Nedir?' },
    ],
  },
];

export const Footer: React.FC<Props> = ({ onTabChange }) => {
  const handleNav = (tab: ActiveTab) => {
    onTabChange(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 text-white border-t border-slate-800/80 pt-10 pb-8 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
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

        {/* Brand + 3-Audience Columns */}
        <div className="grid md:grid-cols-12 gap-8 pt-2">
          <div className="md:col-span-4 space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-sky-600 to-cyan-500 text-white flex items-center justify-center font-bold shadow-sm">
                <FlaskConical className="w-5 h-5" />
              </div>
              <div>
                <div className="text-base font-extrabold tracking-tight font-heading">
                  Sonmez<span className="text-cyan-400">Biyokimya</span>
                </div>
                <p className="text-[11px] text-slate-400 font-mono">
                  Uzm. Dr. Behçet Kemal Sönmez • Klinik Biyokimya Rehberi
                </p>
              </div>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Klinik biyokimya testleri, pre-analitik numune kalitesi, referans aralığı prensipleri ve istatistiksel kalite kontrol süreçleri için kanıta dayalı eğitim platformu.
            </p>
          </div>

          <nav aria-label="Alt Menü" className="md:col-span-8 grid sm:grid-cols-3 gap-6 text-xs">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title} className="space-y-2.5">
                <h3 className="font-bold text-cyan-300 uppercase tracking-wider text-[11px]">
                  {col.title}
                </h3>
                <ul className="space-y-1.5 text-slate-300">
                  {col.links.map((lnk) => (
                    <li key={lnk.id}>
                      <a
                        href={buildTabUrl(lnk.id)}
                        onClick={(e) => {
                          e.preventDefault();
                          handleNav(lnk.id);
                        }}
                        className="hover:text-cyan-300 transition-colors"
                      >
                        {lnk.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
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
