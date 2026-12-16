import React, { useState } from 'react';
import {
  Activity,
  ChevronDown,
  ChevronUp,
  FlaskConical,
  Gauge,
  ShieldCheck,
  Thermometer,
  X,
} from 'lucide-react';

interface LabInstrument {
  id: string;
  name: string;
  shortName: string;
  subtitle: string;
  category: string;
  description: string;
  clinicalRole: string;
  specs: { label: string; value: string }[];
  visualType: 'pipette' | 'vacutainer' | 'cuvette' | 'centrifuge' | 'reagent';
}

const INSTRUMENTS: LabInstrument[] = [
  {
    id: 'pipette',
    name: 'Otomatik Mikropipet',
    shortName: 'Mikropipet',
    subtitle: 'Mikrolitre Düzeyinde Sıvı Dağıtım',
    category: 'Pre-Analitik & Analitik Hassasiyet',
    description:
      'Hasta serumu ile enzimatik reaktifleri mikrolitre (µL) seviyesinde mikroskobik hassasiyetle birleştiren pistonlu cihazdır.',
    clinicalRole:
      '1 mikrolitrelik (0.001 mL) bir sapma bile elektrolit veya enzim sonucunu değiştirebileceğinden, pipetler gravimetrik ve optik olarak kalibre edilir.',
    specs: [
      { label: 'Hacim Aralığı', value: '1.0 - 1000 µL' },
      { label: 'Hassasiyet Toleransı', value: '± %0.3' },
      { label: 'Kalibrasyon', value: 'ISO 8655 / Gravimetrik' },
    ],
    visualType: 'pipette',
  },
  {
    id: 'vacutainer',
    name: 'Jelli Serum Ayırıcı Tüp (SST)',
    shortName: 'SST Tüpü',
    subtitle: 'Biyokimya Standart Vakumlu Tüpü',
    category: 'Örnek Toplama & Hazırlık',
    description:
      'Kırmızı/Sarı kapaklı bu tüplerin içinde pıhtılaşma aktivatörü ve santrifüj sonrası kan hücreleri ile berrak serumu ayıran polimerik bariyer jel bulunur.',
    clinicalRole:
      'Bariyer jel, eritrositlerin içindeki potasyum ve LDH’ın seruma sızmasını engelleyerek test sonucunuzun bozulmasını (psödohiperkalemi) önler.',
    specs: [
      { label: 'Pıhtılaşma Süresi', value: '30 Dakika' },
      { label: 'Bariyer', value: 'Tiksotropik Polimer Jel' },
      { label: 'Kullanım', value: 'Rutin Biyokimya & Hormon' },
    ],
    visualType: 'vacutainer',
  },
  {
    id: 'cuvette',
    name: 'Optik Spektrofotometre Küveti',
    shortName: 'Kuvars Küvet',
    subtitle: 'Işık Soğurma & Dalga Boyu Analizi',
    category: 'Fotometrik Ölçüm Sistemi',
    description:
      'Ultra saf kuvarstan üretilen, kimyasal reaksiyon sonucu oluşan renk yoğunluğunu belirli dalga boylarında (340 - 800 nm) ışık geçirerek ölçen mikro hücredir.',
    clinicalRole:
      'Beer-Lambert Yasası gereği renk koyuluğu kandaki madde miktarıyla doğru orantılıdır; glukoz veya bilirubin bu ışık kırılmasıyla hesaplanır.',
    specs: [
      { label: 'Işık Yolu (d)', value: '10.0 mm Saf Kuvars' },
      { label: 'Dalga Boyu', value: '340 - 800 nm' },
      { label: 'Prensip', value: 'Beer-Lambert (A = ε·c·l)' },
    ],
    visualType: 'cuvette',
  },
  {
    id: 'centrifuge',
    name: 'Soğutmalı Laboratuvar Santrifüjü',
    shortName: 'Santrifüj',
    subtitle: 'Yüksek G-Kuvveti ile Faz Ayrımı',
    category: 'Fiziksel Ayrıştırma',
    description:
      'Tüpleri dakikada 3.500 - 4.000 devirle döndürerek yerçekiminin yaklaşık 2.000 katı merkezkaç kuvveti (RCF) ile serumu pıhtıdan ayıran cihazdır.',
    clinicalRole:
      'Doğru santrifüj edilmeyen kanlarda serbest kalan hemoglobin hemolize yol açar ve analizörde optik interferans oluşturur.',
    specs: [
      { label: 'Dönme Hızı', value: '3.500 - 4.000 RPM' },
      { label: 'Merkezkaç Kuvveti', value: '2.000 × g (RCF)' },
      { label: 'Sıcaklık', value: '20 - 24 °C Sabit' },
    ],
    visualType: 'centrifuge',
  },
  {
    id: 'reagent',
    name: 'Enzimatik Sıvı Reaktif Kaseti',
    shortName: 'Reaktif Kaseti',
    subtitle: 'Soğuk Zincirli Biyolojik Test Reaktifi',
    category: 'Kimyasal & Enzimatik Analiz',
    description:
      'İçerisinde saf enzimler (glukoz oksidaz, heksokinaz, üreaz), koenzimler (NADH/NAD+) ve kromojen tamponlar barındıran +2/+8°C kasetlerdir.',
    clinicalRole:
      'Kandaki analit reaktifle tepkimeye girdiğinde NADH tükenir veya renkli ürün oluşur; cihaz saniyede onlarca kez optik yoğunluk (ΔAbs/dk) okur.',
    specs: [
      { label: 'Saklama Koşulu', value: '+2 ... +8 °C' },
      { label: 'Reaksiyon Tipi', value: 'Kinetik / End-Point' },
      { label: 'Stabilite', value: 'On-Board 30-60 Gün' },
    ],
    visualType: 'reagent',
  },
];

const InstrumentIcon: React.FC<{ type: LabInstrument['visualType'] }> = ({ type }) => {
  if (type === 'pipette') {
    return (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M18 2l4 4-2 2-1-1-6.5 6.5" />
        <path d="M12.5 13.5L4 22H2v-2l8.5-8.5" />
        <circle cx="16" cy="8" r="1.5" fill="currentColor" opacity="0.3" />
      </svg>
    );
  }
  if (type === 'vacutainer') {
    return (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="8" y="2" width="8" height="4" rx="1" fill="#f59e0b" stroke="#d97706" />
        <path d="M8 6v13a4 4 0 0 0 8 0V6" />
        <path d="M8 14h8" strokeDasharray="2 2" />
      </svg>
    );
  }
  if (type === 'cuvette') {
    return (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="7" y="3" width="10" height="18" rx="1.5" />
        <line x1="2" y1="12" x2="22" y2="12" stroke="#06b6d4" strokeWidth="2" strokeDasharray="3 2" />
      </svg>
    );
  }
  if (type === 'centrifuge') {
    return (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="3" fill="currentColor" opacity="0.2" />
        <line x1="12" y1="3" x2="12" y2="7" />
        <line x1="12" y1="17" x2="12" y2="21" />
        <line x1="3" y1="12" x2="7" y2="12" />
        <line x1="17" y1="12" x2="21" y2="12" />
      </svg>
    );
  }
  return (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M9 3h6v3H9z" />
      <path d="M7 6h10v14a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V6z" />
      <path d="M7 13h10" strokeOpacity="0.5" />
    </svg>
  );
};

export const BiochemLabAtmosphere: React.FC = () => {
  const [selectedInstrument, setSelectedInstrument] = useState<LabInstrument | null>(null);
  const [showShelf, setShowShelf] = useState(false);

  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-slate-950 via-slate-900 to-cyan-950 border border-cyan-900/40 text-white px-4 py-3 shadow-lg">
      {/* Compact Single-Row Lab Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-cyan-500/20 border border-cyan-400/30 text-cyan-300 flex items-center justify-center shrink-0">
            <FlaskConical className="w-4 h-4 text-cyan-400" />
          </div>
          <div>
            <div className="text-xs sm:text-sm font-bold tracking-tight font-heading text-white">
              Klinik Biyokimya Laboratuvar Ortamı
            </div>
            <p className="text-[11px] text-slate-400 font-mono">
              IFCC & NIST Kalibrasyonu · Westgard Kalite Kontrolü
            </p>
          </div>
        </div>

        {/* Quick Instrument Buttons & Live Lab Readouts */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="hidden xl:flex items-center gap-3 text-[11px] font-mono tabular-nums text-slate-300 mr-1">
            <span className="inline-flex items-center gap-1">
              <Thermometer className="w-3.5 h-3.5 text-rose-400" />
              37.0 °C
            </span>
            <span className="text-slate-600">|</span>
            <span className="inline-flex items-center gap-1">
              <Activity className="w-3.5 h-3.5 text-cyan-400" />
              340–800 nm
            </span>
            <span className="text-slate-600">|</span>
            <span className="inline-flex items-center gap-1">
              <Gauge className="w-3.5 h-3.5 text-teal-400" />
              2.000 × g
            </span>
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none">
            {INSTRUMENTS.map((inst) => {
              const isSelected = selectedInstrument?.id === inst.id;
              return (
                <button
                  key={inst.id}
                  onClick={() => setSelectedInstrument(isSelected ? null : inst)}
                  className={`px-2.5 py-1.5 rounded-xl text-[11px] font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-all border ${
                    isSelected
                      ? 'bg-cyan-500 text-slate-950 border-cyan-400 font-bold'
                      : 'bg-slate-900/80 hover:bg-slate-800 text-slate-200 border-slate-700/80'
                  }`}
                >
                  <InstrumentIcon type={inst.visualType} />
                  <span className="hidden sm:inline">{inst.shortName}</span>
                </button>
              );
            })}
          </div>

          <button
            onClick={() => setShowShelf(!showShelf)}
            className="px-2.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/15 text-cyan-300 text-[11px] font-semibold flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors"
            title="Tüm Laboratuvar Cihazlarını Göster/Gizle"
          >
            <span className="hidden md:inline">{showShelf ? 'Gizle' : 'Cihazlar'}</span>
            {showShelf ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* Optional Expandable Full 5-Instrument Grid */}
      {showShelf && (
        <div className="mt-3 pt-3 border-t border-slate-800 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5">
          {INSTRUMENTS.map((inst, index) => {
            const isSelected = selectedInstrument?.id === inst.id;
            return (
              <button
                key={inst.id}
                onClick={() => setSelectedInstrument(isSelected ? null : inst)}
                className={`p-2.5 rounded-xl text-left transition-all border ${
                  isSelected
                    ? 'bg-cyan-950/90 border-cyan-400 text-white'
                    : 'bg-slate-900/70 hover:bg-slate-800 border-slate-800 text-slate-300'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <div className="w-8 h-8 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center text-cyan-400">
                    <InstrumentIcon type={inst.visualType} />
                  </div>
                  <span className="text-[10px] font-mono text-cyan-400">0{index + 1}</span>
                </div>
                <div className="text-xs font-bold text-white truncate font-heading">{inst.name}</div>
                <div className="text-[10px] text-slate-400 truncate mt-0.5">{inst.subtitle}</div>
              </button>
            );
          })}
        </div>
      )}

      {/* Selected Instrument Specification Drawer */}
      {selectedInstrument && (
        <div className="mt-3 p-4 rounded-xl bg-slate-900/95 border border-cyan-500/40 text-slate-200 space-y-3">
          <div className="flex items-start justify-between gap-4">
            <div>
              <span className="text-[11px] font-semibold text-cyan-400 font-mono">
                {selectedInstrument.category}
              </span>
              <h4 className="text-base font-bold text-white font-heading mt-0.5">
                {selectedInstrument.name}
              </h4>
              <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                {selectedInstrument.description}
              </p>
            </div>

            <button
              onClick={() => setSelectedInstrument(null)}
              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
              aria-label="Cihaz detayını kapat"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-3 rounded-lg bg-cyan-950/40 border border-cyan-500/20 text-xs flex items-start gap-2.5">
            <ShieldCheck className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-cyan-300">Tahlil Sonucunuz İçin Önemi: </span>
              <span className="text-slate-300">{selectedInstrument.clinicalRole}</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono tabular-nums">
            {selectedInstrument.specs.map((spec, i) => (
              <div
                key={i}
                className="px-2.5 py-1 rounded-md bg-slate-800 border border-slate-700 text-slate-300"
              >
                <span className="text-slate-400">{spec.label}: </span>
                <span className="text-cyan-300 font-semibold">{spec.value}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
