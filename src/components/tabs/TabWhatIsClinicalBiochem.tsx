import React, { Suspense, lazy, useMemo, useState } from 'react';
import { LabWorkflowVisualizer } from '../LabWorkflowVisualizer';

const MolecularViewer3D = lazy(() =>
  import('../MolecularViewer3D').then((m) => ({ default: m.MolecularViewer3D }))
);
import { LAB_REFERENCE_CATALOG } from '../../data/labReferenceData';
import { ActiveTab } from '../../types';
import { buildTabUrl, getTestSearchKeywords } from '../../utils/seo';
import {
  Activity,
  ArrowRight,
  Atom,
  Award,
  Brain,
  CheckCircle,
  Clock,
  Compass,
  Cpu,
  Eye,
  FlaskConical,
  Mail,
  Search,
  ShieldCheck,
  Sliders,
  Sparkles,
  Stethoscope,
  Target,
  TestTube2,
} from 'lucide-react';

interface Props {
  onNavigate?: (tab: ActiveTab) => void;
  onOpenTest?: (testId: string) => void;
}

export const TabWhatIsClinicalBiochem: React.FC<Props> = ({ onNavigate, onOpenTest }) => {
  const [heroSearch, setHeroSearch] = useState('');
  const [is3DActivated, setIs3DActivated] = useState(false);

  const quickMatches = useMemo(() => {
    const q = heroSearch.toLowerCase().trim();
    if (!q) {
      return LAB_REFERENCE_CATALOG.filter((t) =>
        ['alt', 'ldl', 'tsh', 'ferritin', 'hba1c', 'kreatinin', 'troponin', 'd-vitamini', 'crp'].includes(
          t.id
        )
      );
    }
    return LAB_REFERENCE_CATALOG.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.shortName.toLowerCase().includes(q) ||
        t.analyteType.toLowerCase().includes(q) ||
        getTestSearchKeywords(t).some((kw) => kw.toLowerCase().includes(q))
    ).slice(0, 8);
  }, [heroSearch]);

  return (
    <div className="space-y-10">
      {/* FRONT-STAGE HERO + DR. BEHÇET KEMAL SÖNMEZ ABOUT SECTION */}
      <section className="grid lg:grid-cols-12 gap-6 items-stretch">
        {/* Left 7 Cols: Clinical Hero & Live 86-Test Search */}
        <div className="lg:col-span-7 relative overflow-hidden rounded-3xl chem-hero text-white p-7 sm:p-10 shadow-2xl border border-cyan-500/20 flex flex-col justify-between gap-6">
          <div className="relative z-10 space-y-4">
            <div className="inline-flex items-center gap-2 text-cyan-300 text-xs font-semibold">
              <Atom className="w-4 h-4 text-cyan-400" />
              <span>Klinik Biyokimya ve Laboratuvar Tıbbı · {LAB_REFERENCE_CATALOG.length} Parametre</span>
            </div>

            <h1 className="text-3xl sm:text-4xl xl:text-5xl font-extrabold tracking-tight leading-tight text-balance">
              Hastalıkların Sessiz Habercisi:{' '}
              <span className="text-cyan-300">Klinik Biyokimya</span>
            </h1>

            <p className="text-slate-200 text-sm sm:text-[15px] leading-relaxed max-w-2xl">
              Hekimlerin verdiği tanı ve tedavi kararlarının{' '}
              <strong className="text-white">%70’inden fazlası</strong> laboratuvar sonuçlarına
              dayanır. <strong>SonmezBiyokimya</strong>, tahlil kağıtlarındaki rakamları bilimsel
              doğruluktan ödün vermeden sade bir dille anlamanız için hazırlanmıştır.
            </p>

            {/* Instant Hero Test Search Bar */}
            <div className="pt-1 space-y-2.5">
              <div className="relative">
                <Search className="w-4 h-4 text-cyan-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={heroSearch}
                  onChange={(e) => setHeroSearch(e.target.value)}
                  placeholder={`Merak ettiğiniz tahlili yazın (${LAB_REFERENCE_CATALOG.length} test içinde ara: ALT, TSH, Sistatin C, HOMA-IR...)`}
                  className="w-full pl-10 pr-4 py-3 rounded-2xl bg-slate-950/70 border border-cyan-500/30 text-xs sm:text-sm text-white placeholder-slate-400 focus:outline-none focus:border-cyan-400 transition-colors"
                />
              </div>

              {/* Direct Clickable Test Chips */}
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[11px] text-slate-400 mr-1">
                  {heroSearch ? 'Eşleşenler:' : 'Popüler:'}
                </span>
                {quickMatches.map((test) => (
                  <a
                    key={test.id}
                    href={buildTabUrl('tahlil-rehberi', test.id)}
                    onClick={(e) => {
                      e.preventDefault();
                      if (onOpenTest) onOpenTest(test.id);
                      else if (onNavigate) onNavigate('tahlil-rehberi');
                    }}
                    className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-cyan-500 hover:text-slate-950 text-slate-200 text-[11px] font-semibold transition-colors whitespace-nowrap"
                  >
                    {test.shortName}
                  </a>
                ))}
                {heroSearch && quickMatches.length === 0 && (
                  <span className="text-[11px] text-amber-300">
                    Sonuç bulunamadı, farklı bir test adı deneyin.
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Primary CTAs */}
          {onNavigate && (
            <div className="relative z-10 pt-2 flex flex-wrap items-center gap-3 border-t border-white/10">
              <a
                href={buildTabUrl('tahlil-rehberi')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('tahlil-rehberi');
                }}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-400 hover:to-teal-400 text-slate-950 font-extrabold text-xs sm:text-sm flex items-center gap-2 shadow-lg shadow-cyan-500/20 transition-all whitespace-nowrap"
              >
                <Sparkles className="w-4 h-4" />
                <span>Tahlil Rehberini Aç ({LAB_REFERENCE_CATALOG.length} Test)</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href={buildTabUrl('hazirlik-rehberi')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('hazirlik-rehberi');
                }}
                className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold text-xs sm:text-sm flex items-center gap-2 transition-all whitespace-nowrap"
              >
                <Clock className="w-4 h-4 text-cyan-400" />
                <span>Nasıl Hazırlanırım?</span>
              </a>

              <a
                href={buildTabUrl('organ-tahlilleri')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('organ-tahlilleri');
                }}
                className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold text-xs sm:text-sm flex items-center gap-2 transition-all whitespace-nowrap"
              >
                <Eye className="w-4 h-4 text-cyan-400" />
                <span>Organ Haritası</span>
              </a>
            </div>
          )}

          <div className="absolute -right-20 -bottom-20 w-80 h-80 rounded-full bg-cyan-500/15 blur-3xl pointer-events-none" />
        </div>

        {/* Right 5 Cols: Front-Stage "Hakkında — Uzm. Dr. Behçet Kemal Sönmez" Card */}
        <div className="lg:col-span-5 lab-card rounded-3xl p-6 sm:p-8 flex flex-col justify-between gap-5 border border-cyan-200/80 shadow-xl">
          <div className="space-y-4">
            <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-4">
              <div className="flex items-center gap-3.5">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-slate-900 to-cyan-800 text-white flex flex-col items-center justify-center font-extrabold shadow-md shrink-0">
                  <Stethoscope className="w-5 h-5 text-cyan-300 mb-0.5" />
                  <span className="text-[10px] tracking-wider font-mono text-cyan-200">BKS</span>
                </div>
                <div>
                  <span className="text-[11px] font-bold text-cyan-700 uppercase tracking-wider font-mono block">
                    Kurucu & Hakkında
                  </span>
                  <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 leading-snug">
                    Dr. Behçet Kemal Sönmez
                  </h2>
                  <p className="text-xs text-slate-500 font-medium">
                    Klinik Biyokimya & Laboratuvar Tıbbı Uzmanı
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
              <p>
                Her gün binlerce kan ve idrar örneğinin analizini yöneten bir hekim olarak,
                hastaların tahlil kağıtlarındaki sayıları görünce yaşadığı gereksiz korkuyu
                azaltmak amacıyla <strong className="text-slate-900">SonmezBiyokimya</strong>’yı
                hazırladım.
              </p>

              <div className="p-3.5 rounded-2xl bg-sky-50/70 border border-sky-200/70 text-xs text-slate-700 leading-relaxed flex items-start gap-2.5">
                <TestTube2 className="w-4 h-4 text-sky-700 shrink-0 mt-0.5" />
                <span>
                  IFCC ve güncel tıbbi kılavuzlar ışığında kan ve idrar tahlillerini sade ve
                  anlaşılır bir dille açıklıyoruz.
                </span>
              </div>
            </div>

            {/* Key Principles Strip */}
            <div className="grid grid-cols-2 gap-2.5 text-xs">
              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-cyan-600 shrink-0" />
                <span className="font-semibold text-slate-700">Kanıta Dayalı Kılavuzlar</span>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center gap-2">
                <Award className="w-4 h-4 text-cyan-600 shrink-0" />
                <span className="font-semibold text-slate-700">IFCC / AACC Uyumlu</span>
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
            <a
              href="mailto:sonmezbiyokimya@gmail.com"
              className="text-xs text-slate-500 hover:text-cyan-700 flex items-center gap-1.5 font-medium"
            >
              <Mail className="w-3.5 h-3.5 text-cyan-600" />
              <span>sonmezbiyokimya@gmail.com</span>
            </a>

            {onNavigate && (
              <a
                href={buildTabUrl('hakkimizda')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('hakkimizda');
                }}
                className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap"
              >
                <span>Detaylı Özgeçmiş & Soru Sor</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Quick Access Navigation Matrix to All Platform Features */}
      {onNavigate && (
        <section className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                Platform Modülleri & İnteraktif Araçlar
              </h2>
              <p className="text-xs sm:text-sm text-slate-500">
                İhtiyacınız olan klinik biyokimya bölümüne tek tıkla geçiş yapın
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                tab: 'tahlil-rehberi' as ActiveTab,
                title: `Tahlil Rehberi (${LAB_REFERENCE_CATALOG.length} Test)`,
                desc: 'Her test için 10 soruda bilimsel ve anlaşılır tam rehber.',
                icon: <Sparkles className="w-5 h-5 text-cyan-600" />,
                accent: 'hover:border-cyan-400',
              },
              {
                tab: 'hazirlik-rehberi' as ActiveTab,
                title: 'Tahlile Nasıl Hazırlanırım?',
                desc: 'Açlık, kahve, spor, biyotin ve ilaç kuralları.',
                icon: <Clock className="w-5 h-5 text-amber-600" />,
                accent: 'hover:border-amber-400',
              },
              {
                tab: 'organ-tahlilleri' as ActiveTab,
                title: 'Organlara Göre Tahliller',
                desc: 'Karaciğer, böbrek, tiroid, kalp ve kemik haritası.',
                icon: <Eye className="w-5 h-5 text-teal-600" />,
                accent: 'hover:border-teal-400',
              },
              {
                tab: 'panel-mantigi' as ActiveTab,
                title: 'Panel Mantığı',
                desc: 'Testlerin neden gruplar halinde birlikte istendiği.',
                icon: <Brain className="w-5 h-5 text-indigo-600" />,
                accent: 'hover:border-indigo-400',
              },
              {
                tab: 'tumor-belirtecleri' as ActiveTab,
                title: 'Tümör Belirteçleri',
                desc: 'PSA, CA-125, CEA, CA 19-9 gerçekleri ve yanlış bilinenler.',
                icon: <Target className="w-5 h-5 text-rose-600" />,
                accent: 'hover:border-rose-400',
              },
              {
                tab: 'neden-degisti' as ActiveTab,
                title: 'Sonucum Neden Değişti?',
                desc: 'Kreatinin, potasyum, kortizol ve prolaktin değişim nedenleri.',
                icon: <Sliders className="w-5 h-5 text-purple-600" />,
                accent: 'hover:border-purple-400',
              },
              {
                tab: 'perde-arkasi' as ActiveTab,
                title: 'Laboratuvarın Perde Arkası',
                desc: 'Westgard kuralları, Levey-Jennings, delta check ve kalibrasyon.',
                icon: <Cpu className="w-5 h-5 text-blue-600" />,
                accent: 'hover:border-blue-400',
              },
              {
                tab: 'hakkimizda' as ActiveTab,
                title: 'Dr. Behçet Kemal Sönmez',
                desc: 'Hakkımızda, 4 altın kural, mit kırıcı test ve soru formu.',
                icon: <Stethoscope className="w-5 h-5 text-slate-700" />,
                accent: 'hover:border-slate-400',
              },
            ].map((card) => (
              <a
                key={card.tab}
                href={buildTabUrl(card.tab)}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(card.tab);
                }}
                className={`lab-card rounded-2xl p-4 text-left transition-all flex flex-col justify-between gap-3 group ${card.accent}`}
              >
                <div className="space-y-2">
                  <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center group-hover:scale-105 transition-transform">
                    {card.icon}
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 group-hover:text-cyan-700 transition-colors">
                    {card.title}
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed">{card.desc}</p>
                </div>
                <span className="text-[11px] font-semibold text-cyan-700 flex items-center gap-1">
                  <span>İncele</span>
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </a>
            ))}
          </div>
        </section>
      )}

      {/* 3 Core Pillars of Clinical Biochemistry */}
      <section className="grid md:grid-cols-3 gap-6">
        <div className="lab-card p-6 rounded-3xl space-y-3">
          <div className="w-11 h-11 rounded-2xl bg-cyan-50 text-cyan-700 flex items-center justify-center">
            <Compass className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-bold text-slate-900">
            Hastalıkları Belirti Vermeden Yakalar
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Karaciğer hücre hasarı, gizli şeker (HbA1c), böbrek süzme kaybı veya damar sertliği plakları henüz ağrı ya da şikayet oluşturmadan önce kanda kimyasal sinyaller verir.
          </p>
        </div>

        <div className="lab-card p-6 rounded-3xl space-y-3">
          <div className="w-11 h-11 rounded-2xl bg-teal-50 text-teal-700 flex items-center justify-center">
            <Activity className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-bold text-slate-900">
            Tedavinin Başarısını & Güvenliğini İzler
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Kullanılan bir tansiyon, kolesterol veya diyabet ilacının vücutta işe yarayıp yaramadığını ve organlarda yan etki oluşturup oluşturmadığını biyokimyasal paneller denetler.
          </p>
        </div>

        <div className="lab-card p-6 rounded-3xl space-y-3">
          <div className="w-11 h-11 rounded-2xl bg-indigo-50 text-indigo-700 flex items-center justify-center">
            <Award className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-bold text-slate-900">
            Acil Hayat Kurtarıcı Kritik Kararlar
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Acil servise göğüs ağrısıyla başvuran bir hastada hs-Troponin düzeyinin dakikalar içinde ölçülmesi, kalp damarına zamanında müdahale edilmesini sağlar.
          </p>
        </div>
      </section>

      {/* 3D Molecular Simulation Explorer */}
      <section className="lab-card rounded-3xl p-6 sm:p-10 space-y-6">
        <div>
          <span className="text-xs font-semibold text-cyan-700">Moleküler Etkileşim</span>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
            Kanımızdaki Biyomoleküller: 3D Yapı İncelemesi
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Farenizle veya parmağınızla çevirerek glukoz, kolesterol, kreatinin ve hem grubu gibi temel biyokimya moleküllerini 3 boyutlu uzayda inceleyin.
          </p>
        </div>

            <div className="space-y-4">
              {is3DActivated ? (
                <Suspense
                  fallback={
                    <div className="h-[340px] sm:h-[420px] rounded-2xl bg-slate-900/95 text-slate-200 flex items-center justify-center text-xs font-semibold">
                      3B Eğitimsel Molekül Modeli hazırlanıyor...
                    </div>
                  }
                >
                  <MolecularViewer3D />
                </Suspense>
              ) : (
                <div className="rounded-3xl chem-hero text-white p-6 sm:p-10 border border-cyan-500/25 flex flex-col md:flex-row items-center justify-between gap-6">
                  <div className="space-y-3 max-w-xl">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-cyan-300">
                      <Atom className="w-4 h-4 text-cyan-400" />
                      <span>Etkileşimli WebGL Şematik İnceleme</span>
                    </span>
                    <h3 className="text-xl sm:text-2xl font-extrabold text-white">
                      D-Glukoz · Hem Grubu · Kolesterol · Kreatinin
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                      Sayfa açılışını yavaşlatmamak için 3B WebGL motoru yalnızca istediğinizde
                      yüklenir. Atom ve bağ düzenini etkileşimli olarak incelemek için modeli açın.
                    </p>
                  </div>

                  <div className="flex flex-col items-center gap-3 shrink-0">
                    <div className="w-24 h-24 rounded-2xl bg-cyan-500/10 border border-cyan-400/30 flex items-center justify-center text-cyan-300">
                      <Atom className="w-12 h-12" />
                    </div>
                    <button
                      type="button"
                      onClick={() => setIs3DActivated(true)}
                      className="px-5 py-3 min-h-[44px] rounded-xl bg-gradient-to-r from-cyan-400 to-emerald-400 hover:brightness-105 text-slate-950 font-extrabold text-xs sm:text-sm flex items-center gap-2 shadow-lg transition-all whitespace-nowrap"
                    >
                      <Sparkles className="w-4 h-4" />
                      <span>3D Modeli Aç</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
      </section>

      {/* Interactive Testing Process */}
      <section className="space-y-6">
        <LabWorkflowVisualizer />
      </section>

      {/* Specialist Role Summary */}
      <section className="bg-gradient-to-r from-cyan-50/70 via-white to-blue-50/70 rounded-3xl p-6 sm:p-10 border border-cyan-100">
        <div className="space-y-4">
          <span className="text-xs font-semibold text-cyan-700 uppercase tracking-wider">
            Uzman Hekim Rolü
          </span>
          <h3 className="text-2xl sm:text-3xl font-bold text-slate-900">
            Klinik Biyokimya Uzmanı Ne Yapar?
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-3xl">
            Kan verdikten sonra tüplerin yalnızca otomatik bir cihaza girip kendiliğinden sonuç verdiği düşünülür. Oysa arkasında titiz bir hekim denetimi bulunur:
          </p>
          <div className="grid md:grid-cols-2 gap-4 pt-2 text-xs sm:text-sm text-slate-700">
            <div className="flex items-start gap-2.5 bg-white p-4 rounded-2xl border border-slate-200">
              <CheckCircle className="w-4 h-4 text-cyan-600 shrink-0 mt-0.5" />
              <span>
                <strong>Kalite Kontrol Yönetimi:</strong> Cihazların iç ve dış kalite kontrol (Westgard kuralları, Levey-Jennings grafikleri) ile izin verilen toplam hata (TEa) sınırları içinde çalışmasını denetler.
              </span>
            </div>
            <div className="flex items-start gap-2.5 bg-white p-4 rounded-2xl border border-slate-200">
              <CheckCircle className="w-4 h-4 text-cyan-600 shrink-0 mt-0.5" />
              <span>
                <strong>Tıbbi Onay & Delta Check:</strong> Hastanın eski testleriyle kıyaslayarak olağandışı sıçramaları tespit edip takip eden hekimi uyarır.
              </span>
            </div>
            <div className="flex items-start gap-2.5 bg-white p-4 rounded-2xl border border-slate-200">
              <CheckCircle className="w-4 h-4 text-cyan-600 shrink-0 mt-0.5" />
              <span>
                <strong>Pre-Analitik Hata Engelleme:</strong> Hemolizli, pıhtılı veya yanlış tüpe alınmış numuneleri yakalayarak hatalı teşhis konmasını önler.
              </span>
            </div>
            <div className="flex items-start gap-2.5 bg-white p-4 rounded-2xl border border-slate-200">
              <CheckCircle className="w-4 h-4 text-cyan-600 shrink-0 mt-0.5" />
              <span>
                <strong>Klinik Konsültasyon:</strong> Dahiliye, kardiyoloji ve cerrahi ekiplerine test seçimi ve interferans yorumlamasında bilimsel danışmanlık verir.
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
