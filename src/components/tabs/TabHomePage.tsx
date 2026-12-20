import React, { useMemo, useState } from 'react';
import { ANALYTE_CATEGORIES, LAB_REFERENCE_CATALOG } from '../../data/labReferenceData';
import { ActiveTab } from '../../types';
import { buildTabUrl, getTestSearchKeywords } from '../../utils/seo';
import {
  ArrowRight,
  Atom,
  Award,
  Beaker,
  Calculator,
  ClipboardCheck,
  Clock,
  Cpu,
  Dna,
  Droplet,
  Droplets,
  Eye,
  FlaskConical,
  HeartHandshake,
  Layers,
  MessageSquare,
  Microscope,
  Pill,
  Search,
  ShieldCheck,
  Sliders,
  Sparkles,
  Stethoscope,
  TestTube2,
} from 'lucide-react';

interface Props {
  onNavigate?: (tab: ActiveTab) => void;
  onOpenTest?: (testId: string) => void;
}

const POPULAR_TEST_IDS = [
  'hba1c',
  'alt',
  'kreatinin',
  'ldl',
  'tsh',
  'd-vitamini',
  'ferritin',
  'crp',
];

export const TabHomePage: React.FC<Props> = ({ onNavigate, onOpenTest }) => {
  const [heroSearch, setHeroSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('popular');

  const popularTests = useMemo(() => {
    return POPULAR_TEST_IDS.map((id) =>
      LAB_REFERENCE_CATALOG.find((t) => t.id === id)
    ).filter((t): t is NonNullable<typeof t> => Boolean(t));
  }, []);

  const displayedTests = useMemo(() => {
    const q = heroSearch.toLowerCase().trim();
    if (q) {
      return LAB_REFERENCE_CATALOG.filter(
        (t) =>
          t.name.toLowerCase().includes(q) ||
          t.shortName.toLowerCase().includes(q) ||
          t.analyteType.toLowerCase().includes(q) ||
          t.description.toLowerCase().includes(q) ||
          getTestSearchKeywords(t).some((kw) => kw.toLowerCase().includes(q))
      ).slice(0, 12);
    }

    if (selectedCategory === 'popular') {
      return popularTests;
    }

    if (selectedCategory === 'all') {
      return LAB_REFERENCE_CATALOG.slice(0, 12);
    }

    return LAB_REFERENCE_CATALOG.filter((t) => t.categoryId === selectedCategory).slice(0, 12);
  }, [heroSearch, selectedCategory, popularTests]);

  const handleOpenTest = (testId: string) => {
    if (onOpenTest) onOpenTest(testId);
    else if (onNavigate) onNavigate('tahlil-rehberi');
  };

  return (
    <div className="space-y-10">
      {/* HERO PROFILE CARD: DR. BEHÇET KEMAL SÖNMEZ */}
      <section className="chem-hero text-white rounded-3xl p-7 sm:p-11 shadow-2xl border border-cyan-500/20 relative overflow-hidden">
        {/* Subtle decorative chemistry molecular ring watermark */}
        <svg
          aria-hidden="true"
          viewBox="0 0 240 240"
          className="absolute -right-8 -top-8 w-72 h-72 text-cyan-400/[0.06] pointer-events-none"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <polygon points="120,24 196,68 196,156 120,200 44,156 44,68" />
          <polygon points="120,48 176,80 176,144 120,176 64,144 64,80" />
          <circle cx="120" cy="112" r="24" />
          <circle cx="120" cy="24" r="5" fill="currentColor" />
          <circle cx="196" cy="68" r="5" fill="currentColor" />
          <circle cx="196" cy="156" r="5" fill="currentColor" />
          <circle cx="120" cy="200" r="5" fill="currentColor" />
        </svg>

        <div className="relative z-10 grid md:grid-cols-3 gap-8 items-center">
          {/* Avatar & Visual Badge */}
          <div className="md:col-span-1 flex flex-col items-center text-center space-y-4">
            <div className="relative">
              <div className="w-36 h-36 rounded-3xl bg-gradient-to-tr from-sky-500 via-cyan-400 to-emerald-400 p-[3px] shadow-2xl shadow-cyan-950/50">
                <div className="w-full h-full bg-[#070f1f] rounded-[21px] flex flex-col items-center justify-center text-white relative overflow-hidden">
                  <div className="absolute inset-0 bg-dot-matrix opacity-30 pointer-events-none" />
                  <Stethoscope className="w-12 h-12 text-cyan-300 mb-1.5 relative z-10" />
                  <span className="font-extrabold text-xs tracking-wider text-cyan-100 px-2 relative z-10">
                    Dr. Behçet Kemal Sönmez
                  </span>
                </div>
              </div>
              <div className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-cyan-400 to-emerald-400 text-slate-950 px-3.5 py-0.5 rounded-full text-[11px] font-extrabold uppercase tracking-wider shadow-lg whitespace-nowrap">
                Uzman Hekim
              </div>
            </div>

            <div className="pt-1">
              <h2 className="text-2xl font-bold text-white">Dr. Behçet Kemal Sönmez</h2>
              <p className="text-xs text-cyan-300 font-medium mt-0.5 flex items-center justify-center gap-1.5">
                <FlaskConical className="w-3.5 h-3.5 text-emerald-400" />
                <span>Klinik Biyokimya &amp; Laboratuvar Tıbbı Doktoru</span>
              </p>
            </div>

            {onNavigate && (
              <a
                href={buildTabUrl('hakkimizda')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('hakkimizda');
                }}
                className="flex items-center gap-2 text-xs text-cyan-100 hover:text-white bg-white/10 hover:bg-cyan-500/20 px-4 py-2 rounded-full border border-cyan-400/30 transition-all font-semibold"
              >
                <MessageSquare className="w-3.5 h-3.5 text-cyan-300" />
                <span>Hakkında &amp; Soru Gönder</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            )}
          </div>

          {/* Biography & Mission Statement */}
          <div className="md:col-span-2 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/15 text-cyan-200 border border-cyan-400/30 text-xs font-semibold">
              <Atom className="w-3.5 h-3.5 text-cyan-300" />
              <span>Kurucu Hekim · Klinik Biyokimya Uzmanı</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-balance">
              SonmezBiyokimya’nın Kuruluş Hikâyesi ve Amacı
            </h1>

            <p className="text-slate-100/95 text-sm sm:text-[15px] leading-relaxed">
              Merhaba, ben <strong>Dr. Behçet Kemal Sönmez</strong>. Yıllardır klinik biyokimya
              laboratuvarlarının başında, her gün binlerce kan ve idrar örneğinin analizini yöneten
              bir hekim olarak en sık karşılaştığım sorun; hastalarımızın ellerine geçen tahlil
              kağıtlarındaki kırmızı renkli rakamları görünce yaşadıkları endişe oluyor.
            </p>

            <p className="text-slate-200 text-sm sm:text-[15px] leading-relaxed">
              İnternette aratılan tek bir test adı, çoğu zaman kişiyi tıbbi dayanağı olmayan
              senaryolara veya yanlış takviye önerilerine sürükleyebiliyor.{' '}
              <strong className="text-white">SonmezBiyokimya</strong>; bu karmaşayı azaltmak ve
              laboratuvar tıbbına dair doğru, güncel bilgileri her yaş için anlaşılır ve sade bir dille
              paylaşmak üzere hazırlanmıştır.
            </p>

            <div className="pt-2 grid sm:grid-cols-3 gap-3 text-xs">
              <div className="p-4 bg-white/[0.09] hover:bg-white/[0.13] rounded-2xl border border-white/15 transition-colors">
                <ShieldCheck className="w-4 h-4 text-emerald-300 mb-1.5" />
                <span className="font-bold block text-white text-[13px]">Etik ve Bağımsız</span>
                <span className="text-slate-200/90 text-xs leading-snug block mt-0.5">
                  Yalnızca halk sağlığı ve doğru bilgilendirme
                </span>
              </div>
              <div className="p-4 bg-white/[0.09] hover:bg-white/[0.13] rounded-2xl border border-white/15 transition-colors">
                <Microscope className="w-4 h-4 text-cyan-300 mb-1.5" />
                <span className="font-bold block text-white text-[13px]">Bilimsel Kılavuzlar</span>
                <span className="text-slate-200/90 text-xs leading-snug block mt-0.5">
                  IFCC ve AACC standartlarıyla uyumlu içerik
                </span>
              </div>
              <div className="p-4 bg-white/[0.09] hover:bg-white/[0.13] rounded-2xl border border-white/15 transition-colors">
                <HeartHandshake className="w-4 h-4 text-sky-300 mb-1.5" />
                <span className="font-bold block text-white text-[13px]">Bilinçli Hasta</span>
                <span className="text-slate-200/90 text-xs leading-snug block mt-0.5">
                  Hekimiyle doğru iletişim kurabilen toplum
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PRIMARY MAIN HUB: HIZLI TAHLİL REHBERİ ERİŞİMİ (ANA KISIM) */}
      <section className="lab-card rounded-3xl p-6 sm:p-10 space-y-8 border-2 border-cyan-500/20 shadow-xl">
        {/* Top Bar: Header + Main Quick Navigation Modules */}
        <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-6 border-b border-slate-200/80 pb-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-50 border border-cyan-200 text-xs font-extrabold text-sky-800 font-mono uppercase tracking-wider">
              <TestTube2 className="w-4 h-4 text-cyan-600" />
              <span>HIZLI TAHLİL REHBERİ ERİŞİMİ</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Elinizdeki Tahlili Hemen Arayın
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Kan veya idrar raporunuzdaki testin kısaltmasını yazın ya da aşağıdaki kategorilerden
              seçin; hangi örnekte çalışıldığını, açlık gerekip gerekmediğini ve klinik anlamını
              anında inceleyin.
            </p>
          </div>

          {onNavigate && (
            <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 shrink-0">
              <a
                href={buildTabUrl('tahlil-rehberi')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('tahlil-rehberi');
                }}
                className="px-4 py-3 rounded-2xl cool-cta-gradient text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all whitespace-nowrap"
              >
                <Sparkles className="w-4 h-4 text-cyan-200" />
                <span>Tahlil Rehberi ({LAB_REFERENCE_CATALOG.length} Test)</span>
                <ArrowRight className="w-4 h-4 text-cyan-200" />
              </a>
              <a
                href={buildTabUrl('hazirlik-rehberi')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('hazirlik-rehberi');
                }}
                className="px-4 py-3 rounded-2xl bg-slate-50 hover:bg-cyan-50 border border-slate-200 hover:border-cyan-300 text-slate-800 text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-all whitespace-nowrap"
              >
                <Clock className="w-4 h-4 text-sky-700" />
                <span>Nasıl Hazırlanırım?</span>
              </a>
              <a
                href={buildTabUrl('organ-tahlilleri')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('organ-tahlilleri');
                }}
                className="px-4 py-3 rounded-2xl bg-slate-50 hover:bg-cyan-50 border border-slate-200 hover:border-cyan-300 text-slate-800 text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-all whitespace-nowrap"
              >
                <Eye className="w-4 h-4 text-sky-700" />
                <span>Organ Haritası</span>
              </a>
              <a
                href={buildTabUrl('ne-yapar')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('ne-yapar');
                }}
                className="px-4 py-3 rounded-2xl bg-slate-50 hover:bg-emerald-50 border border-slate-200 hover:border-emerald-300 text-slate-800 text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-all whitespace-nowrap"
              >
                <Dna className="w-4 h-4 text-emerald-600" />
                <span>Biyokimya Nedir?</span>
              </a>
            </div>
          )}
        </div>

        {/* Large Interactive Search Box & Popular Tests */}
        <div className="space-y-4">
          <div className="relative rounded-2xl shadow-md shadow-cyan-950/[0.05]">
            <Search className="w-5 h-5 text-cyan-700 absolute left-5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={heroSearch}
              onChange={(e) => setHeroSearch(e.target.value)}
              aria-label="Tahlil adı veya kısaltması ara"
              placeholder="Elinizdeki tahlili arayın... (Örn: HbA1c, ALT, Kreatinin, LDL, TSH, D Vitamini, Ferritin, CRP)"
              className="w-full pl-14 pr-24 py-4 min-h-[54px] rounded-2xl bg-slate-50/90 border-2 border-slate-200/90 text-sm sm:text-base text-slate-900 placeholder-slate-500 focus:outline-none focus:border-cyan-600 focus:bg-white transition-all"
            />
            {heroSearch && (
              <button
                type="button"
                onClick={() => setHeroSearch('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 px-3 py-1.5 rounded-lg bg-slate-200 hover:bg-slate-300 text-slate-800 text-xs font-bold transition-colors"
              >
                Temizle
              </button>
            )}
          </div>

          {/* Popular Tests Row */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-slate-800 mr-1 flex items-center gap-1.5">
              <FlaskConical className="w-3.5 h-3.5 text-cyan-700" />
              <span>Popüler Testler:</span>
            </span>
            {popularTests.map((test) => (
              <a
                key={test.id}
                href={buildTabUrl('tahlil-rehberi', test.id)}
                onClick={(e) => {
                  e.preventDefault();
                  handleOpenTest(test.id);
                }}
                className="px-3.5 py-2 min-h-[38px] inline-flex items-center rounded-xl bg-sky-50/90 hover:bg-gradient-to-r hover:from-[#071529] hover:to-[#0e7490] hover:text-white text-sky-950 border border-sky-200/90 text-xs font-bold transition-all whitespace-nowrap shadow-2xs"
              >
                {test.shortName}
              </a>
            ))}
          </div>
        </div>

        {/* Category Filter Bar for Browsing Directly Inside Main Hub */}
        {!heroSearch && (
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <button
              type="button"
              onClick={() => setSelectedCategory('popular')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-all flex items-center gap-1.5 ${
                selectedCategory === 'popular'
                  ? 'bg-[#0b233d] text-white border-[#0b233d] shadow-sm'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-cyan-400'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              <span>Popüler 8 Test</span>
            </button>

            {ANALYTE_CATEGORIES.filter((c) => c.id !== 'all').map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3 py-2 rounded-xl text-xs font-semibold border transition-all ${
                    isActive
                      ? 'bg-cyan-700 text-white border-cyan-700 shadow-sm'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-cyan-50 hover:border-cyan-300'
                  }`}
                >
                  {cat.name}
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-all flex items-center gap-1.5 ${
                selectedCategory === 'all'
                  ? 'bg-[#0b233d] text-white border-[#0b233d] shadow-sm'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-cyan-400'
              }`}
            >
              <Layers className="w-3.5 h-3.5 text-cyan-600" />
              <span>Tümü ({LAB_REFERENCE_CATALOG.length})</span>
            </button>
          </div>
        )}

        {/* Spacious Interactive Test Cards Grid (Main Body) */}
        {displayedTests.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {displayedTests.map((test) => (
              <a
                key={test.id}
                href={buildTabUrl('tahlil-rehberi', test.id)}
                onClick={(e) => {
                  e.preventDefault();
                  handleOpenTest(test.id);
                }}
                className="premium-spotlight-card group rounded-2xl p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <span className="px-2.5 py-1 rounded-lg bg-cyan-50 text-cyan-800 border border-cyan-200/80 text-[11px] font-bold">
                      {test.analyteType}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-md text-[10px] font-bold whitespace-nowrap ${
                        test.fastingRequired
                          ? 'bg-amber-50 text-amber-800 border border-amber-200'
                          : 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                      }`}
                    >
                      {test.fastingRequired ? 'Açlık Gerekir' : 'Açlık Şart Değil'}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-base font-extrabold text-slate-900 group-hover:text-cyan-800 transition-colors">
                      {test.shortName}
                    </h3>
                    <p className="text-[11px] font-medium text-slate-500 line-clamp-1 mt-0.5">
                      {test.name}
                    </p>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                    {test.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-200/70 flex items-center justify-between text-[11px]">
                  <span className="inline-flex items-center gap-1 text-slate-500 font-medium">
                    <Droplet className="w-3.5 h-3.5 text-cyan-600" />
                    <span>{test.sampleType}</span>
                  </span>
                  <span className="inline-flex items-center gap-1 font-bold text-sky-700 group-hover:text-cyan-600">
                    <span>İncele</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </div>
              </a>
            ))}
          </div>
        ) : (
          <div className="p-8 rounded-2xl bg-slate-50 border border-slate-200 text-center space-y-2">
            <Microscope className="w-8 h-8 text-slate-400 mx-auto" />
            <p className="text-sm font-bold text-slate-800">
              “{heroSearch}” ile eşleşen test bulunamadı
            </p>
            <p className="text-xs text-slate-500">
              Farklı bir kısaltma deneyin veya tüm {LAB_REFERENCE_CATALOG.length} testi Tahlil
              Rehberi sayfasında inceleyin.
            </p>
          </div>
        )}

        {/* Bottom CTA to Full 86-Test Guide */}
        {onNavigate && (
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-200/80">
            <p className="text-xs sm:text-sm text-slate-600">
              Toplam <strong className="text-slate-900">{LAB_REFERENCE_CATALOG.length} klinik biyokimya testi</strong> için
              referans aralıkları, yükselten/düşüren nedenler ve interferans uyarıları hazır.
            </p>
            <a
              href={buildTabUrl('tahlil-rehberi')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('tahlil-rehberi');
              }}
              className="px-5 py-2.5 rounded-xl bg-sky-50 hover:bg-sky-700 text-sky-800 hover:text-white border border-sky-200 text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition-all whitespace-nowrap"
            >
              <span>Tüm {LAB_REFERENCE_CATALOG.length} Testi Rehberde Aç</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        )}
      </section>

      {/* CORE PRINCIPLES: DR. BEHÇET KEMAL SÖNMEZ'DEN TIBBİ REHBER */}
      <section className="lab-card rounded-3xl p-6 sm:p-10 space-y-6">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-sky-50 text-sky-900 border border-sky-200">
            <Beaker className="w-3.5 h-3.5 text-sky-700" />
            <span>Dr. Behçet Kemal Sönmez’den Tıbbi Rehber</span>
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-2">
            Tahlil Sonucu Alan Herkesin Bilmesi Gereken Kurallar
          </h2>
          <p className="text-sm text-slate-700 mt-1">
            Laboratuvardan sonucunuz çıktığında lütfen şu temel ilkeleri aklınızda tutun:
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          <div className="premium-spotlight-card p-6 rounded-2xl space-y-2.5">
            <div className="flex items-center gap-3 text-slate-900 font-bold text-sm sm:text-base">
              <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#07162b] to-[#0891b2] text-white flex items-center justify-center text-xs font-mono shrink-0 shadow-xs">
                01
              </span>
              <span>Rakamlar Tek Başına Hastalık Değildir</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              Tıpta asıl olan kağıttaki sayı değil, hastanın bütünüdür. ALT enziminizin 48 çıkması
              karaciğerinizin iflas ettiği anlamına gelmez; bir gün önce yenilen ağır bir yemek veya
              alınan bir ağrı kesici de bunu yapabilir. Kesin yorumu muayene eden hekim yapar.
            </p>
          </div>

          <div className="premium-spotlight-card p-6 rounded-2xl space-y-2.5">
            <div className="flex items-center gap-3 text-slate-900 font-bold text-sm sm:text-base">
              <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#07162b] to-[#0891b2] text-white flex items-center justify-center text-xs font-mono shrink-0 shadow-xs">
                02
              </span>
              <span>Referans Aralıkları Laboratuvara Göre Değişir</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              Bir hastanede ferritin üst sınırı 150 iken diğerinde 200 olabilir. Kullanılan
              cihaz, reaktif markası ve ölçüm yöntemi farklılık gösterebildiği için sonuçlarınızı
              daima kendi raporunuzdaki referans aralığıyla karşılaştırın.
            </p>
          </div>

          <div className="premium-spotlight-card p-6 rounded-2xl space-y-2.5">
            <div className="flex items-center gap-3 text-slate-900 font-bold text-sm sm:text-base">
              <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#07162b] to-[#0891b2] text-white flex items-center justify-center text-xs font-mono shrink-0 shadow-xs">
                03
              </span>
              <span>Kullandığınız Her Şeyi Doktorunuza Söyleyin</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              Düzenli içtiğiniz vitaminler, biyotin (saç vitamini), bitkisel çaylar veya sporcu
              takviyeleri laboratuvar kitlerini etkileyerek özellikle tiroid gibi hormon
              değerlerini olduğundan yüksek ya da düşük gösterebilir.
            </p>
          </div>

          <div className="premium-spotlight-card p-6 rounded-2xl space-y-2.5">
            <div className="flex items-center gap-3 text-slate-900 font-bold text-sm sm:text-base">
              <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#07162b] to-[#0891b2] text-white flex items-center justify-center text-xs font-mono shrink-0 shadow-xs">
                04
              </span>
              <span>Eski Tahlillerinizi Saklayın (Trend Takibi)</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              Tıbbi biyokimyada en kıymetli veri zaman içindeki değişimdir (Delta Check). Kreatinin
              değerinizin hep 0.8 iken birden 1.3’e çıkması, yıllardır 1.2 civarında olan birine
              göre daha dikkatli incelenir.
            </p>
          </div>
        </div>
      </section>

      {/* CLINICAL TOOLS & ADVANCED MODULES DIRECTORY */}
      {onNavigate && (
        <section className="lab-card rounded-3xl p-6 sm:p-8 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200/80 pb-4">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-md bg-cyan-50 text-cyan-800 border border-cyan-200">
                Profesyonel Klinik Biyokimya Araçları
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mt-1">
                Klinik Lab, Kalite Kontrol ve İleri Modüller
              </h2>
            </div>
            <span className="text-xs text-slate-500">
              Hastalar, klinisyenler ve laboratuvar uzmanları için 7 etkileşimli stüdyo
            </span>
          </div>

          {/* Luxury Specialist Hub Feature Banner */}
          <a
            href={buildTabUrl('uzman-hub')}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('uzman-hub');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="luxury-hub-surface block rounded-2xl p-5 sm:p-6 text-white group"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.16em] text-[#d4af6a]">
                  <Award className="w-4 h-4 text-[#d4af6a]" />
                  <span>Klinik Biyokimya Uzmanları &amp; Laboratuvar Hekimleri</span>
                </div>
                <h3 className="text-lg sm:text-xl font-extrabold tracking-tight text-white">
                  Klinik Biyokimya Uzman Hub’ı{' '}
                  <span className="luxury-accent-text font-semibold">· Tek Noktadan Yönetim</span>
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed max-w-2xl">
                  Analitik kalite güvencesi (Westgard / Six Sigma / MU), pre-analitik HIL &amp; biyotin
                  interferans protokolleri, RCV biyolojik varyasyon kararları ve onay masası
                  kontrol listeleri için özel hazırlanmış uzman merkezi.
                </p>
              </div>
              <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#d4af6a]/15 border border-[#d4af6a]/45 text-[#f3dfb0] group-hover:bg-[#d4af6a] group-hover:text-slate-950 text-xs font-extrabold transition-colors shrink-0 self-start md:self-center">
                <span>Uzman Hub’ını Aç</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </div>
          </a>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
            {[
              {
                tab: 'interferans-atlasi' as ActiveTab,
                title: 'İnterferans & HIL Atlası',
                desc: 'Hemoliz, ikter, lipemi, biyotin ve EDTA bulaşının yalancı etkileri',
                icon: <Droplets className="w-4 h-4 text-rose-600" />,
              },
              {
                tab: 'perde-arkasi' as ActiveTab,
                title: 'Kalite Kontrol (QC) Stüdyosu',
                desc: 'Çok seviyeli Levey–Jennings, Westgard kuralları, Sigma & MU',
                icon: <Cpu className="w-4 h-4 text-cyan-700" />,
              },
              {
                tab: 'neden-degisti' as ActiveTab,
                title: 'Sonuç Değişim & RCV Gezgini',
                desc: 'İki seri ölçümün CVa/CVi biyolojik varyasyon anlamlılığı',
                icon: <Sliders className="w-4 h-4 text-emerald-600" />,
              },
              {
                tab: 'hesaplayicilar' as ActiveTab,
                title: 'Klinik Hesaplayıcılar (8)',
                desc: '2021 CKD-EPI eGFR, Düzeltilmiş Ca, Anyon Açığı, Osmolalite, TSAT',
                icon: <Calculator className="w-4 h-4 text-sky-700" />,
              },
              {
                tab: 'ilac-duzeyi' as ActiveTab,
                title: 'Terapötik İlaç Düzeyi (TDM)',
                desc: 'Lityum, Valproat, Digoksin & Takrolimus örnekleme zamanı',
                icon: <Pill className="w-4 h-4 text-indigo-600" />,
              },
              {
                tab: 'test-secimi' as ActiveTab,
                title: 'Klinik Test Seçim Rehberi',
                desc: '10 klinik durumda tarama, doğrulama ve kırmızı bayraklar',
                icon: <ClipboardCheck className="w-4 h-4 text-emerald-700" />,
              },
              {
                tab: 'referans-lab' as ActiveTab,
                title: 'Referans Aralığı Labı',
                desc: 'Yaş/cinsiyet bölmeleri, yöntem farkları ve SI birim çevirici',
                icon: <Beaker className="w-4 h-4 text-cyan-700" />,
              },
            ].map((mod) => (
              <a
                key={mod.tab}
                href={buildTabUrl(mod.tab)}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(mod.tab);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="premium-spotlight-card p-4 rounded-2xl space-y-2 group"
              >
                <div className="flex items-center justify-between">
                  {mod.icon}
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-cyan-700 group-hover:translate-x-0.5 transition-all" />
                </div>
                <div className="font-extrabold text-slate-900">{mod.title}</div>
                <p className="text-[11px] text-slate-600 leading-snug">{mod.desc}</p>
              </a>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
