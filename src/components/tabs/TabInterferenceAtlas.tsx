import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Droplets,
  Filter,
  FlaskConical,
  Microscope,
  Search,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import { INTERFERENCE_RECORDS, InterferenceRecord } from '../../data/interferenceData';
import { ModuleGovernancePanel } from '../ModuleFrame';

interface Props {
  onOpenTest?: (testId: string) => void;
}

type SpecimenPreset = {
  id: 'normal' | 'hemolytic' | 'lipemic' | 'icteric';
  label: string;
  serumTop: string;
  serumBottom: string;
  opacity: number;
  hIndex: string;
  iIndex: string;
  lIndex: string;
  opticalRisk: string;
  keyWarning: string;
};

const SPECIMEN_PRESETS: SpecimenPreset[] = [
  {
    id: 'normal',
    label: 'Normal Serum',
    serumTop: '#fde68a',
    serumBottom: '#f59e0b',
    opacity: 0.72,
    hIndex: '< 20 mg/dL (Düşük)',
    iIndex: '< 1.2 mg/dL (Düşük)',
    lIndex: '< 50 mg/dL (Düşük)',
    opticalRisk: 'Düşük — rutin spektrofotometrik ve immünokimya ölçümleri uygun.',
    keyWarning: 'Numune görünümü berrak sarı renktedir; tüpte pıhtı ve köpük gözlenmez.',
  },
  {
    id: 'hemolytic',
    label: 'Hemolitik Numune',
    serumTop: '#fb7185',
    serumBottom: '#be123c',
    opacity: 0.92,
    hIndex: '> 100–500 mg/dL (Yüksek)',
    iIndex: 'Normal/Maskeli',
    lIndex: 'Normal',
    opticalRisk: 'Yüksek — 415/540 nm absorbans girişimi + hücre içi K⁺/LDH/AST sızıntısı.',
    keyWarning: 'K⁺, LDH, AST, Folat yapay artar; insülin düşebilir. Yeniden kan alımı gerekir.',
  },
  {
    id: 'lipemic',
    label: 'Lipemik Numune',
    serumTop: '#f8fafc',
    serumBottom: '#cbd5e1',
    opacity: 0.96,
    hIndex: 'Optik maskelenebilir',
    iIndex: 'Optik maskelenebilir',
    lIndex: '> 300–1000 mg/dL (Süt/Bulanık)',
    opticalRisk: 'Çok Yüksek — ışık saçılımı ve indirekt ISE hacim dışlama etkisi.',
    keyWarning: 'İndirekt ISE sodyumu psödohiponatremi gösterebilir; direkt ISE veya ultrasantrifüj önerilir.',
  },
  {
    id: 'icteric',
    label: 'İkterik Numune',
    serumTop: '#facc15',
    serumBottom: '#a16207',
    opacity: 0.92,
    hIndex: 'Normal',
    iIndex: '> 5–20 mg/dL (Koyu Sarı-Kahve)',
    lIndex: 'Normal',
    opticalRisk: 'Orta/Yüksek — Jaffe kreatinin ve H₂O₂ (Trinder) tepkimelerinde sapma.',
    keyWarning: 'Kreatinin için enzimatik yöntem tercih edilmelidir.',
  },
];

export const TabInterferenceAtlas: React.FC<Props> = ({ onOpenTest }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [severityFilter, setSeverityFilter] = useState<string>('all');
  const [selectedId, setSelectedId] = useState<string>(INTERFERENCE_RECORDS[0].id);
  const [specimenMode, setSpecimenMode] = useState<SpecimenPreset['id']>('hemolytic');

  const filteredRecords = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return INTERFERENCE_RECORDS.filter((rec) => {
      if (categoryFilter !== 'all' && rec.category !== categoryFilter) return false;
      if (severityFilter !== 'all' && rec.severity !== severityFilter) return false;
      if (!q) return true;
      return (
        rec.name.toLowerCase().includes(q) ||
        rec.mechanism.toLowerCase().includes(q) ||
        rec.affectedAssayTypes.some((a) => a.toLowerCase().includes(q)) ||
        rec.affectedTests.some((t) => t.label.toLowerCase().includes(q))
      );
    });
  }, [searchQuery, categoryFilter, severityFilter]);

  const activeRecord: InterferenceRecord =
    filteredRecords.find((r) => r.id === selectedId) || filteredRecords[0] || INTERFERENCE_RECORDS[0];

  const activeSpecimen =
    SPECIMEN_PRESETS.find((s) => s.id === specimenMode) || SPECIMEN_PRESETS[0];

  return (
    <div className="space-y-8">
      {/* Hero */}
      <section className="chem-hero text-white rounded-3xl p-6 sm:p-10 shadow-xl border border-cyan-500/20 relative overflow-hidden">
        <div className="relative z-10 max-w-3xl space-y-3.5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/15 text-cyan-200 border border-cyan-400/30 text-xs font-semibold">
            <Microscope className="w-3.5 h-3.5 text-cyan-300" />
            <span>Modül 01 · Analitik &amp; Pre-Analitik Güvenlik</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Laboratuvar İnterferans Atlası
          </h1>
          <p className="text-slate-200 text-xs sm:text-sm sm:leading-relaxed">
            Bir test sonucu yalnızca biyolojik hastalıktan değil; tüpteki hemoliz, lipemi,
            biyotin, heterofil antikor, paraprotein veya örnekleme hatasından dolayı da yapay
            olarak değişebilir. 17 temel interferans mekanizmasını yöntem bağımlılığıyla inceleyin.
          </p>
        </div>
      </section>

      {/* Lightweight SVG Visual HIL Specimen Comparator */}
      <section className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-800 bg-cyan-50 px-2.5 py-0.5 rounded-md border border-cyan-200">
              İnteraktif Numune Görünümü
            </span>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 mt-1.5">
              Santrifüj Sonrası Serum HIL İndeks Karşılaştırıcısı
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {SPECIMEN_PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => setSpecimenMode(preset.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  specimenMode === preset.id
                    ? 'bg-slate-900 text-white shadow-xs'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-12 gap-6 items-center">
          {/* Lightweight SVG Tube */}
          <div className="md:col-span-4 flex flex-col items-center justify-center bg-slate-950 rounded-2xl p-6 border border-slate-800">
            <svg
              viewBox="0 0 140 220"
              className="w-32 h-48"
              role="img"
              aria-label={`${activeSpecimen.label} santrifüj tüp görünümü`}
            >
              <defs>
                <linearGradient id={`serumGrad-${activeSpecimen.id}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={activeSpecimen.serumTop} />
                  <stop offset="100%" stopColor={activeSpecimen.serumBottom} />
                </linearGradient>
              </defs>
              {/* Cap */}
              <rect x="44" y="10" width="52" height="22" rx="4" fill="#eab308" />
              {/* Tube outer glass */}
              <path
                d="M46 32 L94 32 L94 176 A24 24 0 0 1 46 176 Z"
                fill="#0f172a"
                stroke="#64748b"
                strokeWidth="2.5"
              />
              {/* Serum top layer */}
              <rect
                x="48"
                y="54"
                width="44"
                height="62"
                fill={`url(#serumGrad-${activeSpecimen.id})`}
                fillOpacity={activeSpecimen.opacity}
              />
              {/* Separator Gel */}
              <rect x="48" y="116" width="44" height="14" rx="2" fill="#e2e8f0" fillOpacity="0.88" />
              {/* Clot / Packed RBC bottom layer */}
              <path d="M48 130 L92 130 L92 175 A22 22 0 0 1 48 175 Z" fill="#7f1d1d" />
              {/* Labels */}
              <text x="70" y="90" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#0f172a">
                SERUM
              </text>
              <text x="70" y="126" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#334155">
                JEL
              </text>
              <text x="70" y="160" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#fecaca">
                PIHTI/RBC
              </text>
            </svg>
            <span className="text-xs font-mono text-cyan-300 font-bold mt-2">
              {activeSpecimen.label}
            </span>
          </div>

          {/* Readouts */}
          <div className="md:col-span-8 grid sm:grid-cols-3 gap-3 text-xs">
            <div className="p-4 rounded-2xl bg-rose-50/70 border border-rose-200 space-y-1">
              <span className="text-[11px] font-bold text-rose-800 uppercase block">H-İndeks (Hemoliz)</span>
              <span className="font-mono font-bold text-slate-900">{activeSpecimen.hIndex}</span>
            </div>
            <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200 space-y-1">
              <span className="text-[11px] font-bold text-amber-800 uppercase block">I-İndeks (İkter)</span>
              <span className="font-mono font-bold text-slate-900">{activeSpecimen.iIndex}</span>
            </div>
            <div className="p-4 rounded-2xl bg-slate-100 border border-slate-200 space-y-1">
              <span className="text-[11px] font-bold text-slate-700 uppercase block">L-İndeks (Lipemi)</span>
              <span className="font-mono font-bold text-slate-900">{activeSpecimen.lIndex}</span>
            </div>

            <div className="sm:col-span-3 p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
              <div className="font-bold text-slate-900 flex items-center gap-1.5">
                <Droplets className="w-4 h-4 text-cyan-700" />
                <span>Analitik Etkilenme Özeti:</span>
              </div>
              <p className="text-slate-600">{activeSpecimen.opticalRisk}</p>
              <p className="text-slate-800 font-medium">{activeSpecimen.keyWarning}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Filter & Search Bar */}
      <section className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200 shadow-xs space-y-4">
        <div className="grid md:grid-cols-12 gap-3 items-center">
          <div className="md:col-span-5 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="İnterferans, test (Potasyum, TSH, EDTA) veya yöntem ara..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm focus:outline-none focus:border-cyan-600"
            />
          </div>

          <div className="md:col-span-4 flex flex-wrap gap-1.5">
            {[
              { id: 'all', label: 'Tümü (17)' },
              { id: 'Endojen Numune', label: 'Endojen' },
              { id: 'Pre-Analitik / Toplama', label: 'Pre-Analitik' },
              { id: 'İmmünokimyasal', label: 'İmmünokimya' },
              { id: 'İlaç / Takviye / Klinik', label: 'İlaç/Takviye' },
            ].map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategoryFilter(cat.id)}
                className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold transition-colors ${
                  categoryFilter === cat.id
                    ? 'bg-cyan-700 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="md:col-span-3 flex items-center justify-end gap-1.5">
            <Filter className="w-3.5 h-3.5 text-slate-400" />
            <select
              aria-label="Şiddete göre filtrele"
              value={severityFilter}
              onChange={(e) => setSeverityFilter(e.target.value)}
              className="px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700"
            >
              <option value="all">Tüm Risk Düzeyleri</option>
              <option value="Kritik">Kritik Risk</option>
              <option value="Yüksek">Yüksek Risk</option>
              <option value="Orta">Orta Risk</option>
            </select>
          </div>
        </div>
      </section>

      {/* Main Master-Detail Interference View */}
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Left List */}
        <div className="lg:col-span-4 bg-white rounded-3xl p-4 border border-slate-200 shadow-xs space-y-2 max-h-[680px] overflow-y-auto">
          <div className="px-2 pb-2 border-b border-slate-100 flex items-center justify-between text-xs">
            <span className="font-bold text-slate-500 uppercase tracking-wider">
              Katalog ({filteredRecords.length})
            </span>
          </div>

          {filteredRecords.length === 0 ? (
            <p className="p-4 text-xs text-slate-500">Aramanızla eşleşen interferans bulunamadı.</p>
          ) : (
            filteredRecords.map((item) => {
              const selected = item.id === activeRecord.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  className={`w-full p-3.5 rounded-2xl text-left transition-all border space-y-1 ${
                    selected
                      ? 'bg-cyan-50 border-cyan-500 shadow-xs'
                      : 'bg-slate-50 hover:bg-slate-100 border-slate-200'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-xs text-slate-900 leading-snug">
                      {item.name}
                    </span>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-md shrink-0 ${
                        item.severity === 'Kritik'
                          ? 'bg-rose-100 text-rose-800'
                          : item.severity === 'Yüksek'
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-slate-200 text-slate-700'
                      }`}
                    >
                      {item.severity}
                    </span>
                  </div>
                  <span className="text-[11px] text-slate-500 block">{item.category}</span>
                </button>
              );
            })
          )}
        </div>

        {/* Right Detail Panel */}
        <div className="lg:col-span-8 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-md space-y-6">
          <div className="border-b border-slate-100 pb-4 space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-md bg-cyan-100 text-cyan-900 text-[11px] font-bold">
                {activeRecord.category}
              </span>
              <span className="px-2.5 py-0.5 rounded-md bg-rose-100 text-rose-900 text-[11px] font-bold">
                Klinik Etki: {activeRecord.severity}
              </span>
            </div>
            <h2 className="text-2xl font-extrabold text-slate-900">{activeRecord.name}</h2>
            <p className="text-xs sm:text-sm font-medium text-slate-700">
              <strong>Sonuç Yönü:</strong> {activeRecord.directionality}
            </p>
          </div>

          {/* Affected Methodologies */}
          <div className="space-y-2">
            <span className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
              Yönteme Bağlı Hassasiyet Gösteren Platformlar
            </span>
            <div className="flex flex-wrap gap-1.5">
              {activeRecord.affectedAssayTypes.map((method, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 rounded-xl bg-indigo-50 text-indigo-900 border border-indigo-200 text-xs font-semibold"
                >
                  {method}
                </span>
              ))}
            </div>
          </div>

          {/* Mechanism vs Physiological vs Analytical */}
          <div className="grid md:grid-cols-2 gap-4 text-xs">
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
              <div className="font-bold text-slate-900 flex items-center gap-1.5">
                <FlaskConical className="w-4 h-4 text-cyan-700" />
                <span>Analitik / Pre-Analitik Mekanizma</span>
              </div>
              <p className="text-slate-600 leading-relaxed">{activeRecord.mechanism}</p>
            </div>

            <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200 space-y-1.5">
              <div className="font-bold text-amber-950 flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4 text-amber-700" />
                <span>Gerçek Patoloji vs Yapay Artefakt Ayrımı</span>
              </div>
              <p className="text-amber-950/90 leading-relaxed">
                {activeRecord.physiologicalVsAnalytical}
              </p>
            </div>
          </div>

          {/* Detection & Resolution */}
          <div className="grid md:grid-cols-2 gap-4 text-xs">
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
              <span className="font-bold text-slate-900 block">Tespit İpucu</span>
              <p className="text-slate-600 leading-relaxed">{activeRecord.detectionHint}</p>
            </div>
            <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200 space-y-1">
              <div className="font-bold text-emerald-950 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                <span>Doğrulama ve Çözüm Stratejisi</span>
              </div>
              <p className="text-emerald-950/90 leading-relaxed">{activeRecord.resolutionStrategy}</p>
            </div>
          </div>

          {/* Deep links to 86 test catalog */}
          <div className="space-y-2.5 pt-2 border-t border-slate-100">
            <span className="text-xs font-bold text-slate-800 block">
              Doğrudan Etkilenen Başlıca Test Kartları:
            </span>
            <div className="grid sm:grid-cols-2 gap-2.5">
              {activeRecord.affectedTests.map((t) => (
                <div
                  key={t.id}
                  className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-2 text-xs"
                >
                  <div>
                    <span className="font-bold text-slate-900 block">{t.label}</span>
                    <span className="text-[11px] text-slate-600">{t.impact}</span>
                  </div>
                  {onOpenTest && (
                    <button
                      type="button"
                      onClick={() => onOpenTest(t.id)}
                      className="shrink-0 px-2.5 py-1.5 rounded-lg bg-cyan-700 hover:bg-cyan-800 text-white text-[11px] font-bold flex items-center gap-1 transition-colors"
                    >
                      <span>Testi Aç</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Scientific Governance Footer */}
      <ModuleGovernancePanel
        scientificBasis="Analitik interferans değerlendirmesi; IFCC/EFLM WG-PRE pre-analitik kalite önerileri, FDA 2019 biyotin güvenlik uyarısı ve klinik immünokimya/fotometri metodoloji doğrulama literatürüne dayanır."
        assumptions={[
          'Aynı analitin farklı cihaz ve üretici platformlarındaki interferans duyarlılığı önemli ölçüde değişir.',
          'HIL indeks kesim eşikleri cihaz üreticisinin prospektüsüne ve reaktif lotuna göre belirlenir.',
        ]}
        limitations={[
          'Buradaki açıklamalar genel eğitim amaçlıdır; hasta sonucu reddi veya onayında laboratuvar uzmanının kendi analizör validasyon verileri esas alınır.',
          'Bilinmeyen bir interferans şüphesinde ek dilüsyon, alternatif metot veya kütle spektrometrisi doğrulaması gerekir.',
        ]}
        referenceIds={['ifcc-preanalytical', 'fda-biotin', 'adlm-interferences', 'iso-15189']}
      />
    </div>
  );
};
