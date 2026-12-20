import React, { useEffect, useState, useMemo, useRef } from 'react';
import { LAB_REFERENCE_CATALOG, ANALYTE_CATEGORIES } from '../../data/labReferenceData';
import { buildTabUrl, getTestSearchKeywords } from '../../utils/seo';
import {
  AlertCircle,
  ArrowDownAZ,
  Atom,
  BookOpen,
  ChevronRight,
  Clock,
  Copy,
  Droplet,
  ExternalLink,
  FlaskConical,
  Search,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';

interface Props {
  initialTestId?: string;
  initialSearchQuery?: string;
  onSelectTestExternal?: (testId: string) => void;
}

export const TabTestGuide: React.FC<Props> = ({
  initialTestId,
  initialSearchQuery,
  onSelectTestExternal,
}) => {
  const [searchQuery, setSearchQuery] = useState(initialSearchQuery || '');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [fastingFilter, setFastingFilter] = useState<'all' | 'fasting' | 'non-fasting'>('all');
  const [sortAZ, setSortAZ] = useState(false);
  const [internalTestId, setInternalTestId] = useState<string>(initialTestId || 'alt');
  const [copiedNotification, setCopiedNotification] = useState(false);
  const detailCardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (initialSearchQuery !== undefined && initialSearchQuery !== '') {
      setSearchQuery(initialSearchQuery);
    }
  }, [initialSearchQuery]);

  const selectedTestId = initialTestId || internalTestId;

  const handleSelectTest = (id: string) => {
    setInternalTestId(id);
    if (onSelectTestExternal) {
      onSelectTestExternal(id);
    }
    // On mobile/tablet viewports, smoothly bring the detail card into view
    if (window.innerWidth < 1024 && detailCardRef.current) {
      detailCardRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Precompute category counts
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: LAB_REFERENCE_CATALOG.length };
    for (const test of LAB_REFERENCE_CATALOG) {
      counts[test.categoryId] = (counts[test.categoryId] || 0) + 1;
    }
    return counts;
  }, []);

  // Filter & sort tests
  const filteredTests = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();
    const list = LAB_REFERENCE_CATALOG.filter((test) => {
      const matchesCategory = selectedCategory === 'all' || test.categoryId === selectedCategory;
      const matchesFasting =
        fastingFilter === 'all' ||
        (fastingFilter === 'fasting' && Boolean(test.fastingRequired)) ||
        (fastingFilter === 'non-fasting' && !test.fastingRequired);

      const matchesQuery =
        !query ||
        test.name.toLowerCase().includes(query) ||
        test.shortName.toLowerCase().includes(query) ||
        test.id.toLowerCase().includes(query) ||
        test.analyteType.toLowerCase().includes(query) ||
        test.description.toLowerCase().includes(query) ||
        getTestSearchKeywords(test).some((kw) => kw.toLowerCase().includes(query));

      return matchesCategory && matchesFasting && matchesQuery;
    });

    if (sortAZ) {
      return [...list].sort((a, b) => a.shortName.localeCompare(b.shortName, 'tr'));
    }
    return list;
  }, [searchQuery, selectedCategory, fastingFilter, sortAZ]);

  const currentTest = useMemo(() => {
    return (
      LAB_REFERENCE_CATALOG.find((t) => t.id === selectedTestId) ||
      filteredTests[0] ||
      LAB_REFERENCE_CATALOG[0]
    );
  }, [selectedTestId, filteredTests]);

  const extendedDetails = useMemo(() => {
    return {
      whyRequested:
        currentTest.whyRequested ||
        `${currentTest.name}, ${currentTest.analyteType} metabolizmasını ve organ fonksiyonlarının sağlığını değerlendirmek, ilgili sistem hastalıklarını taramak ve tedaviye yanıtı izlemek amacıyla istenir.`,
      whatCanAlter:
        currentTest.whatCanAlter && currentTest.whatCanAlter.length > 0
          ? currentTest.whatCanAlter
          : [
              'Aşırı hemolizli, lipemik veya ikterik numuneler optik okumayı bozabilir.',
              currentTest.fastingRequired
                ? 'Yetersiz açlık süresi (en az 8-12 saat aç olunmalıdır).'
                : 'Günün saati ve hidrasyon durumu hafif dalgalanmalara yol açabilir.',
              'Düzenli kullanılan ilaçlar ve vitamin takviyeleri.',
            ],
      whyRefVaries:
        currentTest.whyRefVaries ||
        'Klinik laboratuvarlarda tek bir mutlak referans aralığı dayatılamaz. Testin çalışıldığı analizörün metodolojisi, üretici reaktif kiti, hastanın yaşı, cinsiyeti ve laboratuvarın doğrulama popülasyonuna göre aralıklar değişebilir.',
      relatedTests:
        currentTest.relatedTests && currentTest.relatedTests.length > 0
          ? currentTest.relatedTests
          : ['kreatinin', 'alt', 'glukoz', 'crp'],
      guidelineSources:
        currentTest.guidelineSources && currentTest.guidelineSources.length > 0
          ? currentTest.guidelineSources
          : ['IFCC Metodoloji Kılavuzları', 'AACC/ADLM Klinik Kılavuzları', 'Türk Biyokimya Derneği'],
    };
  }, [currentTest]);

  const handleCopySummary = () => {
    const text = `${currentTest.name} (${currentTest.shortName})\nÖrnek Referans: ${currentTest.normalRange}\nÖrnek Türü: ${currentTest.sampleType} (${currentTest.tubeType})\nAçlık: ${currentTest.fastingRequired ? 'Gerekir (8-12 saat)' : 'Gerekmez'}\nTanım: ${currentTest.description}\nKaynak: SonmezBiyokimya — Uzm. Dr. Behçet Kemal Sönmez`;
    navigator.clipboard.writeText(text);
    setCopiedNotification(true);
    setTimeout(() => setCopiedNotification(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <section className="chem-hero text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-cyan-500/20 relative overflow-hidden">
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-3xl space-y-2.5">
            <div className="inline-flex items-center gap-2 text-cyan-300 text-xs font-semibold">
              <Atom className="w-3.5 h-3.5 text-cyan-400" />
              <span>Klinik Biyokimya Rehberi · {LAB_REFERENCE_CATALOG.length} Parametre</span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-balance">
              Tahlil Rehberi: <span className="text-cyan-300">Sade ve Güvenilir Test Kartları</span>
            </h1>

            <p className="text-slate-200 text-xs sm:text-sm leading-relaxed">
              Aradığınız tahlili yazın veya listeden seçin. Her test için{' '}
              <strong>ne işe yaradığı, neden istendiği, açlık gerekip gerekmediği, yükselme/düşme nedenleri ve sonucu etkileyen etkenler</strong> gibi merak edilen 10 başlığın açık yanıtına ulaşın.
            </p>
          </div>

          {/* Live Catalog Counter Strip */}
          <div className="grid grid-cols-3 gap-2.5 shrink-0 text-center">
            <div className="px-4 py-3 rounded-2xl bg-white/10 border border-white/10">
              <span className="text-xl sm:text-2xl font-extrabold font-mono tabular-nums text-cyan-300 block">
                {LAB_REFERENCE_CATALOG.length}
              </span>
              <span className="text-[11px] text-slate-300">Kayıtlı Test</span>
            </div>
            <div className="px-4 py-3 rounded-2xl bg-white/10 border border-white/10">
              <span className="text-xl sm:text-2xl font-extrabold font-mono tabular-nums text-white block">
                {ANALYTE_CATEGORIES.length - 1}
              </span>
              <span className="text-[11px] text-slate-300">Klinik Panel</span>
            </div>
            <div className="px-4 py-3 rounded-2xl bg-white/10 border border-white/10">
              <span className="text-xl sm:text-2xl font-extrabold font-mono tabular-nums text-emerald-300 block">
                10
              </span>
              <span className="text-[11px] text-slate-300">Standart Başlık</span>
            </div>
          </div>
        </div>

        <div className="pt-4 mt-4 border-t border-white/10 flex flex-wrap items-center gap-5 text-xs text-slate-300 relative z-10">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Tek Referans Dayatmayan Bilimsel Yaklaşım</span>
          </div>
          <div className="flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-cyan-400" />
            <span>IFCC & AACC/ADLM Uluslararası Standartları</span>
          </div>
        </div>

        <div className="absolute right-0 bottom-0 w-96 h-96 rounded-full bg-cyan-500/10 blur-3xl pointer-events-none" />
      </section>

      {/* Search & Fast Filters */}
      <section className="lab-card rounded-3xl p-4 sm:p-6 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          {/* Main Search Input */}
          <div className="relative flex-1">
            <Search className="w-5 h-5 text-cyan-600 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Test adı, kısaltma veya klinik alan arayın (Örn: ALT, Sistatin C, HOMA-IR, Troponin, CA-125, Kan Gazı...)"
              className="w-full pl-12 pr-10 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-xs sm:text-sm font-medium text-slate-900 focus:outline-none focus:border-cyan-500 focus:bg-white transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600"
                aria-label="Aramayı temizle"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Fasting & Sort Segmented Controls */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl border border-slate-200">
              {[
                { id: 'all', label: 'Tümü' },
                { id: 'fasting', label: 'Açlık Şart' },
                { id: 'non-fasting', label: 'Tokluk Serbest' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => setFastingFilter(opt.id as 'all' | 'fasting' | 'non-fasting')}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                    fastingFilter === opt.id
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <button
              onClick={() => setSortAZ(!sortAZ)}
              className={`px-3 py-2 rounded-xl text-xs font-semibold border flex items-center gap-1.5 whitespace-nowrap transition-all ${
                sortAZ
                  ? 'bg-cyan-50 border-cyan-300 text-cyan-800'
                  : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
              }`}
              title="Alfabetik sıralamayı aç/kapat"
            >
              <ArrowDownAZ className="w-4 h-4" />
              <span>A-Z</span>
            </button>
          </div>
        </div>

        {/* Quick Popular Test Jumps */}
        <div className="flex flex-wrap items-center gap-1.5 text-xs">
          <span className="text-slate-400 text-[11px] font-bold mr-1">Hızlı Erişim:</span>
          {[
            { label: 'ALT', id: 'alt' },
            { label: 'LDL', id: 'ldl' },
            { label: 'Ferritin', id: 'ferritin' },
            { label: 'TSH', id: 'tsh' },
            { label: 'HbA1c', id: 'hba1c' },
            { label: 'Kreatinin', id: 'kreatinin' },
            { label: 'Sistatin C', id: 'sistatin-c' },
            { label: 'CRP', id: 'crp' },
            { label: 'hs-Troponin', id: 'troponin' },
            { label: 'HOMA-IR', id: 'homa-ir' },
            { label: 'D Vitamini', id: 'd-vitamini' },
            { label: 'Prolaktin', id: 'prolaktin' },
            { label: 'PSA', id: 'psa' },
          ].map((chip) => (
            <a
              key={chip.id}
              href={buildTabUrl('tahlil-rehberi', chip.id)}
              onClick={(e) => {
                e.preventDefault();
                setSelectedCategory('all');
                setSearchQuery('');
                handleSelectTest(chip.id);
              }}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all border whitespace-nowrap ${
                currentTest.id === chip.id
                  ? 'bg-cyan-600 text-white border-cyan-600'
                  : 'bg-slate-50 hover:bg-cyan-50 hover:text-cyan-700 text-slate-700 border-slate-200'
              }`}
            >
              {chip.label}
            </a>
          ))}
        </div>

        {/* Category Horizontal Filter Bar with Counts */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          {ANALYTE_CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            const count = categoryCounts[cat.id] || 0;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 transition-all flex items-center gap-1.5 ${
                  isSelected
                    ? 'bg-slate-900 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                <span>{cat.name}</span>
                <span
                  className={`font-mono tabular-nums text-[10px] ${
                    isSelected ? 'text-cyan-300' : 'text-slate-400'
                  }`}
                >
                  ({count})
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Main Two-Column Layout */}
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Left List (Quick Switcher) */}
        <div className="lg:col-span-4 lab-card rounded-3xl p-4 space-y-2 lg:sticky lg:top-28 max-h-[520px] lg:max-h-[780px] overflow-y-auto">
          <div className="flex items-center justify-between px-2 pb-2 border-b border-slate-100">
            <span className="text-xs font-bold text-slate-600 font-mono tabular-nums">
              {filteredTests.length} / {LAB_REFERENCE_CATALOG.length} Tahlil
            </span>
            <span className="text-[11px] text-cyan-700 font-semibold">Seçip inceleyin</span>
          </div>

          <div className="space-y-1.5">
            {filteredTests.map((test) => {
              const isSelected = test.id === currentTest.id;
              return (
                <a
                  key={test.id}
                  href={buildTabUrl('tahlil-rehberi', test.id)}
                  onClick={(e) => {
                    e.preventDefault();
                    handleSelectTest(test.id);
                  }}
                  className={`w-full p-3 rounded-2xl text-left transition-all border flex items-center justify-between gap-2 ${
                    isSelected
                      ? 'bg-cyan-50/90 border-cyan-400 shadow-xs'
                      : 'bg-white/70 hover:bg-slate-50 border-slate-200/80'
                  }`}
                >
                  <div className="min-w-0 space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span className="font-extrabold text-xs text-slate-900 truncate">
                        {test.shortName}
                      </span>
                      {test.fastingRequired && (
                        <span className="text-[10px] text-amber-700 font-semibold shrink-0">
                          · Açlık
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-slate-500 line-clamp-1">{test.name}</p>
                  </div>
                  <ChevronRight
                    className={`w-4 h-4 shrink-0 transition-transform ${
                      isSelected ? 'text-cyan-600 translate-x-0.5' : 'text-slate-300'
                    }`}
                  />
                </a>
              );
            })}

            {filteredTests.length === 0 && (
              <div className="p-8 text-center text-slate-400 space-y-2 text-xs">
                <AlertCircle className="w-8 h-8 text-slate-300 mx-auto" />
                <p>Aradığınız kriterde tahlil bulunamadı.</p>
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('all');
                    setFastingFilter('all');
                  }}
                  className="text-cyan-600 font-semibold underline"
                >
                  Filtreleri Temizle
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Right Standardized Single Card */}
        <div ref={detailCardRef} className="lg:col-span-8 space-y-6 scroll-mt-24">
          <div className="premium-spotlight-card rounded-3xl p-5 sm:p-8 space-y-6">
            {/* Top Card Identity Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 font-medium">
                  <span className="text-cyan-700 font-semibold">{currentTest.analyteType}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono text-slate-500">{currentTest.shortName}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono text-slate-500">Birim: {currentTest.unit}</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight text-balance">
                  {currentTest.name}
                </h2>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={handleCopySummary}
                  className="px-3 py-2 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200 text-xs font-semibold flex items-center gap-1.5 transition-all whitespace-nowrap"
                  title="Test Özetini Kopyala"
                >
                  <Copy className="w-4 h-4 text-cyan-600" />
                  <span>{copiedNotification ? 'Kopyalandı' : 'Özeti Kopyala'}</span>
                </button>
              </div>
            </div>

            {/* Quick Overview Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200 space-y-0.5">
                <span className="text-[11px] font-semibold text-slate-500 block">Örnek Türü</span>
                <span className="font-bold text-slate-900 flex items-center gap-1.5">
                  <Droplet className="w-3.5 h-3.5 text-rose-500 shrink-0" />
                  <span className="truncate">{currentTest.sampleType}</span>
                </span>
              </div>

              <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200 space-y-0.5">
                <span className="text-[11px] font-semibold text-slate-500 block">Tüp / Kap</span>
                <span className="font-bold text-slate-900 truncate block" title={currentTest.tubeType}>
                  {currentTest.tubeType}
                </span>
              </div>

              <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200 space-y-0.5">
                <span className="text-[11px] font-semibold text-slate-500 block">Açlık Durumu</span>
                <span
                  className={`font-bold inline-flex items-center gap-1 ${
                    currentTest.fastingRequired ? 'text-amber-700' : 'text-emerald-700'
                  }`}
                >
                  <Clock className="w-3.5 h-3.5 shrink-0" />
                  <span>{currentTest.fastingRequired ? '8-12 Saat Açlık' : 'Açlık Gerekmez'}</span>
                </span>
              </div>

              <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200 space-y-0.5">
                <span className="text-[11px] font-semibold text-slate-500 block">Örnek Referans</span>
                <span
                  className="font-mono tabular-nums font-bold text-cyan-700 truncate block"
                  title={currentTest.normalRange}
                >
                  {currentTest.normalRange}
                </span>
              </div>
            </div>

            {/* Sex-Specific Ranges Strip if different */}
            {currentTest.femaleRange &&
              currentTest.maleRange &&
              currentTest.femaleRange !== currentTest.maleRange && (
                <div className="grid sm:grid-cols-2 gap-3 text-xs">
                  <div className="px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                    <span className="text-slate-600 font-medium">Kadın Örnek Referansı:</span>
                    <span className="font-mono tabular-nums font-bold text-slate-900">
                      {currentTest.femaleRange}
                    </span>
                  </div>
                  <div className="px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                    <span className="text-slate-600 font-medium">Erkek Örnek Referansı:</span>
                    <span className="font-mono tabular-nums font-bold text-slate-900">
                      {currentTest.maleRange}
                    </span>
                  </div>
                </div>
              )}

            {/* Standardized 10 Essential Questions Format */}
            <div className="space-y-4 text-xs sm:text-sm">
              {/* 1. Bu Test Nedir ve Ne İşe Yarar? */}
              <div className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200/90 space-y-1.5 shadow-2xs">
                <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2.5">
                  <span className="w-6 h-6 rounded-lg bg-gradient-to-br from-sky-700 to-cyan-600 text-white flex items-center justify-center text-xs font-bold font-mono shrink-0">
                    1
                  </span>
                  <span>{currentTest.shortName} Nedir ve Ne İşe Yarar?</span>
                </h4>
                <p className="text-slate-700 leading-relaxed pl-0 sm:pl-8 text-xs sm:text-sm">
                  {currentTest.description} {currentTest.clinicalSignificance}
                </p>
              </div>

              {/* 2. Neden İstenir? */}
              <div className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200/90 space-y-1.5 shadow-2xs">
                <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2.5">
                  <span className="w-6 h-6 rounded-lg bg-gradient-to-br from-sky-700 to-cyan-600 text-white flex items-center justify-center text-xs font-bold font-mono shrink-0">
                    2
                  </span>
                  <span>{currentTest.shortName} Testi Neden İstenir?</span>
                </h4>
                <p className="text-slate-700 leading-relaxed pl-0 sm:pl-8 text-xs sm:text-sm">
                  {extendedDetails.whyRequested}
                </p>
              </div>

              {/* 3. Hangi Örnekte Çalışılır? */}
              <div className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200/90 space-y-1.5 shadow-2xs">
                <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2.5">
                  <span className="w-6 h-6 rounded-lg bg-gradient-to-br from-sky-700 to-cyan-600 text-white flex items-center justify-center text-xs font-bold font-mono shrink-0">
                    3
                  </span>
                  <span>Hangi Örnekte Çalışılır?</span>
                </h4>
                <p className="pl-0 sm:pl-8 text-slate-700 leading-relaxed text-xs sm:text-sm">
                  Bu parametre <strong>{currentTest.sampleType}</strong> örneğinden çalışılır. Vakumlu numune alma sisteminde uygun tüp/kap: <strong>{currentTest.tubeType}</strong>.
                </p>
              </div>

              {/* 4. Açlık Gerekir mi? */}
              <div className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200/90 space-y-1.5 shadow-2xs">
                <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2.5">
                  <span className="w-6 h-6 rounded-lg bg-gradient-to-br from-sky-700 to-cyan-600 text-white flex items-center justify-center text-xs font-bold font-mono shrink-0">
                    4
                  </span>
                  <span>Açlık Gerekir mi?</span>
                </h4>
                <div className="pl-0 sm:pl-8 text-slate-700 space-y-1 text-xs sm:text-sm">
                  <p className="font-semibold text-slate-900">
                    {currentTest.fastingRequired
                      ? 'Evet — En az 8-12 saatlik gece açlığı önerilir (sade su içilebilir).'
                      : 'Hayır — Rutin açlık zorunlu değildir.'}
                  </p>
                  <p className="text-slate-700 leading-relaxed">{currentTest.preparation}</p>
                </div>
              </div>

              {/* 5 & 6. Yüksekliği ve Düşüklüğü */}
              <div className="grid md:grid-cols-2 gap-3">
                <div className="p-4 rounded-2xl bg-rose-50/75 border border-rose-200 space-y-1.5">
                  <h4 className="font-bold text-rose-950 text-xs sm:text-sm flex items-center gap-2">
                    <span className="w-5 h-5 rounded-md bg-rose-200 text-rose-900 flex items-center justify-center text-xs font-bold font-mono shrink-0">
                      5
                    </span>
                    <span>{currentTest.shortName} Yüksekliği Neyle İlişkili Olabilir?</span>
                  </h4>
                  <p className="text-rose-900 leading-relaxed text-xs pl-0 sm:pl-7">
                    {currentTest.highMeaning}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-blue-50/75 border border-blue-200 space-y-1.5">
                  <h4 className="font-bold text-blue-950 text-xs sm:text-sm flex items-center gap-2">
                    <span className="w-5 h-5 rounded-md bg-blue-200 text-blue-900 flex items-center justify-center text-xs font-bold font-mono shrink-0">
                      6
                    </span>
                    <span>{currentTest.shortName} Düşüklüğü Neyle İlişkili Olabilir?</span>
                  </h4>
                  <p className="text-blue-900 leading-relaxed text-xs pl-0 sm:pl-7">
                    {currentTest.lowMeaning}
                  </p>
                </div>
              </div>

              {/* 7. Sonucu Neler Bozabilir? */}
              <div className="p-4 rounded-2xl bg-amber-50/65 border border-amber-200 space-y-2">
                <h4 className="font-bold text-amber-950 text-sm flex items-center gap-2">
                  <span className="w-6 h-6 rounded-lg bg-amber-200 text-amber-900 flex items-center justify-center text-xs font-bold font-mono shrink-0">
                    7
                  </span>
                  <span>Sonucu Neler Bozabilir? (İnterferans & Hazırlık Etkenleri)</span>
                </h4>
                <ul className="pl-0 sm:pl-8 space-y-1.5 text-amber-950 text-xs sm:text-sm">
                  {extendedDetails.whatCanAlter.map((factor, idx) => (
                    <li key={idx} className="leading-relaxed">
                      • {factor}
                    </li>
                  ))}
                </ul>
              </div>

              {/* 8. Referans Aralığı Neden Değişir? */}
              <div className="p-4 rounded-2xl bg-indigo-50/65 border border-indigo-200 space-y-2">
                <h4 className="font-bold text-indigo-950 text-sm flex items-center gap-2">
                  <span className="w-6 h-6 rounded-lg bg-indigo-200 text-indigo-900 flex items-center justify-center text-xs font-bold font-mono shrink-0">
                    8
                  </span>
                  <span>Referans Aralığı Neden Laboratuvara Göre Değişir?</span>
                </h4>
                <p className="text-indigo-950 leading-relaxed pl-0 sm:pl-8 text-xs sm:text-sm">
                  {extendedDetails.whyRefVaries}
                </p>
                <div className="pl-0 sm:pl-8 pt-1 text-xs text-indigo-900 font-semibold flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-indigo-600 shrink-0" />
                  <span>Sonuçlarınızı daima kendi raporunuzda basılı referans sınırlarıyla kıyaslayınız.</span>
                </div>
              </div>

              {/* 9. Hangi Testlerle Birlikte Değerlendirilir? */}
              <div className="p-4 rounded-2xl bg-white border border-slate-200 space-y-2">
                <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                  <span className="w-6 h-6 rounded-lg bg-cyan-100 text-cyan-800 flex items-center justify-center text-xs font-bold font-mono shrink-0">
                    9
                  </span>
                  <span>Hangi Testlerle Birlikte Değerlendirilir?</span>
                </h4>
                <p className="text-slate-600 pl-0 sm:pl-8 text-xs">
                  Hiçbir laboratuvar testi tek başına tanı koydurmaz; şu ilişkili testlere tıklayarak hemen inceleyebilirsiniz:
                </p>
                <div className="pl-0 sm:pl-8 flex flex-wrap gap-2 pt-1">
                  {extendedDetails.relatedTests.map((relId) => {
                    const relTest = LAB_REFERENCE_CATALOG.find((t) => t.id === relId);
                    if (!relTest) return null;
                    return (
                      <a
                        key={relId}
                        href={buildTabUrl('tahlil-rehberi', relId)}
                        onClick={(e) => {
                          e.preventDefault();
                          handleSelectTest(relId);
                        }}
                        className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-cyan-50 hover:text-cyan-800 border border-slate-200 text-xs font-semibold transition-all flex items-center gap-1.5 whitespace-nowrap"
                      >
                        <FlaskConical className="w-3.5 h-3.5 text-cyan-600" />
                        <span>{relTest.shortName}</span>
                      </a>
                    );
                  })}
                </div>
              </div>

              {/* 10. Bilimsel Kaynaklar */}
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
                <h4 className="font-bold text-slate-900 text-xs flex items-center gap-2">
                  <span className="w-5 h-5 rounded-md bg-slate-200 text-slate-800 flex items-center justify-center text-xs font-bold font-mono shrink-0">
                    10
                  </span>
                  <span>Bilimsel Kaynaklar & Kılavuzlar</span>
                </h4>
                <div className="pl-0 sm:pl-7 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-600">
                  {extendedDetails.guidelineSources.map((source, i) => (
                    <span key={i} className="inline-flex items-center gap-1">
                      <ExternalLink className="w-3 h-3 text-cyan-600" />
                      <span>{source}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Semantic Related Terms & Patient Search Phrases */}
              <div className="pt-2 border-t border-slate-100 text-[11px] text-slate-500 leading-relaxed">
                <span className="font-semibold text-slate-700 mr-1.5">
                  İlgili Arama Başlıkları:
                </span>
                {getTestSearchKeywords(currentTest).slice(0, 12).join(' · ')}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
