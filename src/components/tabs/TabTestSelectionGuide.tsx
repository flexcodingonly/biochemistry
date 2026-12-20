import React, { useMemo, useState } from 'react';
import {
  AlertOctagon,
  ArrowRight,
  Calculator,
  CheckCircle2,
  ClipboardCheck,
  Search,
  Stethoscope,
} from 'lucide-react';
import { CLINICAL_PATHWAYS } from '../../data/testSelectionData';
import { ActiveTab } from '../../types';
import { ModuleGovernancePanel } from '../ModuleFrame';

interface Props {
  onOpenTest: (testId: string) => void;
  onNavigate: (tab: ActiveTab) => void;
}

export const TabTestSelectionGuide: React.FC<Props> = ({ onOpenTest, onNavigate }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [query, setQuery] = useState('');

  const categories = useMemo(
    () => ['all', ...Array.from(new Set(CLINICAL_PATHWAYS.map((p) => p.category)))],
    []
  );

  const visiblePathways = useMemo(() => {
    const q = query.trim().toLocaleLowerCase('tr');
    return CLINICAL_PATHWAYS.filter((p) => {
      if (selectedCategory !== 'all' && p.category !== selectedCategory) return false;
      if (!q) return true;
      return (
        p.title.toLocaleLowerCase('tr').includes(q) ||
        p.purpose.toLocaleLowerCase('tr').includes(q) ||
        p.initialScreeningTests.some((t) => t.label.toLocaleLowerCase('tr').includes(q)) ||
        p.confirmatoryAndMonitoringTests.some((t) => t.label.toLocaleLowerCase('tr').includes(q))
      );
    });
  }, [selectedCategory, query]);

  return (
    <div className="space-y-8">
      {/* Hero */}
      <section className="chem-hero text-white rounded-3xl p-6 sm:p-10 shadow-xl border border-cyan-500/20 relative overflow-hidden">
        <div className="relative z-10 max-w-3xl space-y-3.5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/15 text-cyan-200 border border-cyan-400/30 text-xs font-semibold">
            <ClipboardCheck className="w-3.5 h-3.5 text-cyan-300" />
            <span>Modül 06 · Klinik Akış ve Test Seçim Rehberi</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Hangi Durumda <span className="text-cyan-300">Hangi Test İstenir?</span>
          </h1>
          <p className="text-slate-200 text-xs sm:text-sm sm:leading-relaxed">
            Kanıta dayalı tahlil istemi; tarama, kesin tanı doğrulama ve tedavi izlemi aşamalarını birbirinden
            ayırır. 10 temel klinik senaryoda ilk basamak testleri, doğrulama adımlarını ve acil uyarı
            işaretlerini inceleyebilirsiniz.
          </p>
        </div>
      </section>

      {/* Filter & Search Bar */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0 text-xs scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-xl font-semibold whitespace-nowrap transition-colors ${
                selectedCategory === cat
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {cat === 'all' ? `Tüm Klinik Senaryolar (${CLINICAL_PATHWAYS.length})` : cat}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-64 lg:w-72 shrink-0">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Senaryo veya test ara..."
            aria-label="Klinik senaryo veya test ara"
            className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900"
          />
        </div>
      </div>

      {/* Pathways List */}
      <div className="grid md:grid-cols-2 gap-6">
        {visiblePathways.map((pathway) => (
          <article
            key={pathway.id}
            className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs hover:border-cyan-300 transition-all flex flex-col justify-between space-y-4 text-xs"
          >
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-2 border-b border-slate-100 pb-3">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-md bg-cyan-50 text-cyan-800 border border-cyan-200">
                    {pathway.category}
                  </span>
                  <h2 className="text-lg font-extrabold text-slate-900 mt-1.5">{pathway.title}</h2>
                </div>
              </div>

              <p className="text-slate-600 leading-relaxed">{pathway.purpose}</p>

              {/* Step 1: Initial / Screening */}
              <div className="space-y-2">
                <div className="font-bold text-emerald-800 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>1. Basamak: Başlangıç / Tarama Testleri</span>
                </div>
                <div className="space-y-1.5">
                  {pathway.initialScreeningTests.map((t) => (
                    <div
                      key={t.testId}
                      className="p-2.5 rounded-xl bg-emerald-50/60 border border-emerald-200/80 flex items-start justify-between gap-2"
                    >
                      <div>
                        <span className="font-bold text-slate-900">{t.label}:</span>{' '}
                        <span className="text-slate-700">{t.rationale}</span>
                      </div>
                      <button
                        onClick={() => onOpenTest(t.testId)}
                        className="shrink-0 text-[11px] font-bold text-cyan-800 hover:underline inline-flex items-center gap-0.5"
                      >
                        Rehber
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Step 2: Confirmatory / Monitoring */}
              <div className="space-y-2">
                <div className="font-bold text-cyan-800 flex items-center gap-1.5">
                  <Stethoscope className="w-3.5 h-3.5" />
                  <span>2. Basamak: Doğrulama &amp; İzlem Testleri</span>
                </div>
                <div className="space-y-1.5">
                  {pathway.confirmatoryAndMonitoringTests.map((t) => (
                    <div
                      key={t.testId}
                      className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 flex items-start justify-between gap-2"
                    >
                      <div>
                        <span className="font-bold text-slate-900">{t.label}:</span>{' '}
                        <span className="text-slate-600">{t.rationale}</span>
                      </div>
                      <button
                        onClick={() => onOpenTest(t.testId)}
                        className="shrink-0 text-[11px] font-bold text-cyan-800 hover:underline inline-flex items-center gap-0.5"
                      >
                        Rehber
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-3 rounded-xl bg-slate-100 text-slate-700 leading-relaxed">
                <strong>Tarama vs Tanı vs İzlem Ayrımı:</strong> {pathway.distinctionNote}
              </div>

              {pathway.redFlags && (
                <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-900 flex items-start gap-2">
                  <AlertOctagon className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                  <span>
                    <strong>Kırmızı Bayrak / Acil Uyarı:</strong> {pathway.redFlags}
                  </span>
                </div>
              )}
            </div>

            {pathway.calculatorLink && (
              <div className="pt-2 border-t border-slate-100">
                <button
                  onClick={() => {
                    onNavigate(pathway.calculatorLink!.tab);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-cyan-50 hover:bg-cyan-100 text-cyan-900 font-bold border border-cyan-200 transition-colors"
                >
                  <Calculator className="w-3.5 h-3.5" />
                  <span>{pathway.calculatorLink.label}</span>
                </button>
              </div>
            )}
          </article>
        ))}
      </div>

      <ModuleGovernancePanel
        scientificBasis="Kanıta dayalı test istemi, başlangıç taraması ile tanısal doğrulama ve izlem aşamalarının ayrılması; ADA 2025, KDIGO 2024, EAS/EFLM 2016, WHO 2020 ve BSH rehber ilkeleri."
        assumptions={[
          'Sunulan 10 klinik akış en sık karşılaşılan erişkin laboratuvar senaryoları için genel eğitim çerçevesi çizer.',
          'Acil semptom varlığında çevrimiçi rehber değil fizik muayene, EKG ve görüntüleme eşliğinde ivedi klinik karar esastır.',
        ]}
        limitations={[
          'Hastanın yaşı, gebelik durumu, komorbiditeleri ve kullandığı ilaçlar test seçimi sırasını değiştirebilir.',
          'Kesin test istemi ve ayırıcı tanı yalnızca hastayı muayene eden hekim tarafından yapılır.',
        ]}
        referenceIds={['ada-2025', 'kdigo-ckd-2024', 'eflm-eas-lipids', 'who-ferritin-2020', 'bsh-cobalamin']}
        reviewedAt="2026-12-16"
      />
    </div>
  );
};
