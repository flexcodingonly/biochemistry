import React, { useState } from 'react';
import {
  Activity,
  AlertCircle,
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Clock,
  Dumbbell,
  FileQuestion,
  Filter,
  FlaskConical,
  HelpCircle,
  Info,
  Microscope,
  Pill,
  RefreshCw,
  Search,
  ShieldAlert,
  ShieldCheck,
  Sliders,
  Sparkles,
  Stethoscope,
  TrendingUp,
  UserCheck,
  Zap,
} from 'lucide-react';

interface ResultShiftCase {
  id: string;
  name: string;
  code: string;
  unit: string;
  baselineSample: string;
  questionTitle: string;
  factors: Array<{
    id: string;
    factorName: string;
    category: 'Pre-Analitik (Hazırlık)' | 'Fizyolojik / Biyolojik' | 'İlaç & Takviye' | 'Laboratuvar / Yöntem' | 'Gerçek Patoloji';
    effectDirection: 'Yükseltir' | 'Düşürür' | 'Yalancı Sonuç Üretir';
    explanation: string;
    doctorComment: string;
  }>;
}

const RESULT_SHIFT_CASES: ResultShiftCase[] = [
  {
    id: 'kreatinin',
    name: 'Serum Kreatinin Değeri',
    code: 'Kreatinin',
    unit: 'mg/dL',
    baselineSample: '0.9 mg/dL (Örnek Sağlıklı Referans)',
    questionTitle: 'Kreatinin değerim geçen ay 0.8 iken bu ay neden 1.2 çıktı?',
    factors: [
      {
        id: 'kreat-dehidrasyon',
        factorName: 'Yetersiz Su Tüketimi (Dehidrasyon)',
        category: 'Pre-Analitik (Hazırlık)',
        effectDirection: 'Yükseltir',
        explanation:
          'Tahlilden önceki gün az su içtiyseniz böbrek kan akımı azalır ve serum konsantre olur. Kreatinin geçici olarak 0.2 - 0.4 mg/dL kadar yükselebilir.',
        doctorComment: 'Bol su içtikten 24 saat sonra tekrarlanan test genelde normale döner.',
      },
      {
        id: 'kreat-et-kreatin',
        factorName: 'Ağır Kırmızı Et Yemeği veya Kreatin Takviyesi',
        category: 'Fizyolojik / Biyolojik',
        effectDirection: 'Yükseltir',
        explanation:
          'Testten önceki 24 saatte yoğun pişmiş kırmızı et veya sporcu kreatin monohidrat tozu tüketimi serum kreatininini doğrudan artırır.',
        doctorComment: 'Böbrek hasarı yoktur; besinle alınan ekzojen kreatinin filtrelenmeyi beklemektedir.',
      },
      {
        id: 'kreat-spor',
        factorName: 'Yoğun Halter / Kas Antrenmanı',
        category: 'Fizyolojik / Biyolojik',
        effectDirection: 'Yükseltir',
        explanation:
          'Kas liflerindeki mikroyırtıklar ve artan kreatin fosfat turnover’ı nedeniyle serum kreatinini artar.',
        doctorComment: 'Kas kütlesi yüksek sporcularda 1.3 mg/dL böbrek hastalığı anlamına gelmez.',
      },
      {
        id: 'kreat-ilac',
        factorName: 'Böbrek Tübüler Sekresyonunu Engelleyen İlaçlar',
        category: 'İlaç & Takviye',
        effectDirection: 'Yükseltir',
        explanation:
          'Trimetoprim (antibiyotik) veya Simetidin/Ranitidin gibi ilaçlar böbrek fonksiyonunu bozmadan kreatinin tübüler atılımını bloke ederek değeri yapay yükseltir.',
        doctorComment: 'İlaç kesilince değer tabana döner; gerçek filtrasyon (eGFR) bozulmamıştır.',
      },
      {
        id: 'kreat-yontem',
        factorName: 'Ölçüm Yöntemi Farkı (Jaffe vs Enzimatik)',
        category: 'Laboratuvar / Yöntem',
        effectDirection: 'Yalancı Sonuç Üretir',
        explanation:
          'Klasik Jaffe kolorimetrik yönteminde sefalosporin antibiyotikler, bilirubin ve keton cisimleri renk benzerliği nedeniyle sahte yüksek sonuç verir. Enzimatik yöntemlerde bu interferans yaşanmaz.',
        doctorComment: 'Farklı hastanelerde yapılan testlerin yöntemi mutlaka rapora bakılarak kontrol edilmelidir.',
      },
      {
        id: 'kreat-patoloji',
        factorName: 'Gerçek Akut veya Kronik Böbrek Hasarı',
        category: 'Gerçek Patoloji',
        effectDirection: 'Yükseltir',
        explanation:
          'Glomerüllerin süzme kapasitesi kalıcı veya akut olarak azaldığında kreatinin kanda birikir.',
        doctorComment: 'eGFR < 60 mL/dk/1.73m² ise nefrologa başvurulmalıdır.',
      },
    ],
  },
  {
    id: 'potasyum',
    name: 'Serum Potasyum (K+) Düzeyi',
    code: 'Potasyum (K+)',
    unit: 'mEq/L (veya mmol/L)',
    baselineSample: '4.2 mEq/L (Normal Aralık: 3.5 - 5.1)',
    questionTitle: 'Raporumda Potasyum aniden 6.2 (Panik Değer!) çıktı, ne yapmalıyım?',
    factors: [
      {
        id: 'pot-hemoliz',
        factorName: 'Hemoliz (Kırmızı Kan Hücrelerinin Patlaması)',
        category: 'Laboratuvar / Yöntem',
        effectDirection: 'Yalancı Sonuç Üretir',
        explanation:
          'Potasyum hücre içi bir iyondur; alyuvar içindeki potasyum miktarı (140 mEq/L) kandaki serumdan (4 mEq/L) yaklaşık 35 kat fazladır. Kan alınırken veya santrifüjde eritrositler patlarsa içlerindeki potasyum seruma dökülür ve sahte 6.0-7.0 mEq/L (Sahte Hiperpotasemi) çıkar!',
        doctorComment: 'Laboratuvarda numunede hemoliz kontrol edilir; derhal yeni kan alınarak doğrulanır.',
      },
      {
        id: 'pot-turnike',
        factorName: 'Uzun Süren Turnike & Yumruk Sıkma Hareketi',
        category: 'Pre-Analitik (Hazırlık)',
        effectDirection: 'Yükseltir',
        explanation:
          'Kan alırken koldaki turnikenin 1 dakikadan uzun sıkılı kalması ve hastanın ritmik yumruk sıkıp bırakması önkol kaslarından lokal potasyum salınmasına neden olur.',
        doctorComment: 'Kan alınırken sadece bir kez yumruk sıkılmalı ve turnike gevşetilmelidir.',
      },
      {
        id: 'pot-psodo',
        factorName: 'Psödohiperkalemi (Trombosit veya Lökosit Yüksekliği)',
        category: 'Fizyolojik / Biyolojik',
        effectDirection: 'Yalancı Sonuç Üretir',
        explanation:
          'Kanda trombosit sayısı çok yüksekse (>500.000) tüp pıhtılaşırken trombositlerden potasyum sızar.',
        doctorComment: 'Bu durumda serum yerine heparinli plazma tüpünde ölçüm yapılmalıdır.',
      },
      {
        id: 'pot-patoloji',
        factorName: 'Gerçek Böbrek Yetmezliği veya İlaç Yan Etkisi',
        category: 'Gerçek Patoloji',
        effectDirection: 'Yükseltir',
        explanation:
          'Böbreğin potasyum atma yeteneğinin kaybolması, ACE inhibitörleri, ARB tansiyon ilaçları veya potasyum tutucu idrar söktürücüler gerçek ölümcül hiperkalemiye yol açabilir.',
        doctorComment: 'Gerçek potasyum yüksekliği acil EKG kontrolü ve acil tıbbi müdahale gerektirir.',
      },
    ],
  },
  {
    id: 'prolaktin',
    name: 'Serum Prolaktin Hormonu',
    code: 'Prolaktin',
    unit: 'ng/mL',
    baselineSample: '12 ng/mL (Normal Kadın: <25 ng/mL)',
    questionTitle: 'Prolaktinim 65 ng/mL çıktı, beynimde tümör mü var?',
    factors: [
      {
        id: 'pro-stres',
        factorName: 'Akut Stres & Kan Alma / İğne Fobisi',
        category: 'Fizyolojik / Biyolojik',
        effectDirection: 'Yükseltir',
        explanation:
          'Prolaktin strese en duyarlı hipofiz hormonudur. Hastane ortamı, iğne korkusu, sabah yaşanan trafik stresi veya ağrı prolaktini 2-3 katına (50-80 ng/mL) fırlatabilir.',
        doctorComment: 'Sakin bir odada 20-30 dakika dinlendikten sonra kan tekrar alınmalıdır.',
      },
      {
        id: 'pro-zamanlama',
        factorName: 'Uykudan Hemen Sonra Kan Verme',
        category: 'Pre-Analitik (Hazırlık)',
        effectDirection: 'Yükseltir',
        explanation:
          'Prolaktin derin uykuda kanda zirve yapar. Sabah uyanır uyanmaz 1 saat içinde kan verilirse fizyolojik yüksek çıkar.',
        doctorComment: 'Tahlil, sabah uyandıktan en az 2-3 saat sonra verilmelidir.',
      },
      {
        id: 'pro-ilac',
        factorName: 'Antidepresan ve Mide İlaçları',
        category: 'İlaç & Takviye',
        effectDirection: 'Yükseltir',
        explanation:
          'SSRI tipi antidepresanlar, antipsikotikler ve mide bulantısı ilaçları (Metoklopramid) dopamini baskılayarak prolaktini belirgin yükseltir.',
        doctorComment: 'İlaç öyküsü hekime eksiksiz aktarılmalıdır.',
      },
      {
        id: 'pro-makro',
        factorName: 'Makroprolaktinemi (Biyolojik Olarak İnaktif Form)',
        category: 'Laboratuvar / Yöntem',
        effectDirection: 'Yalancı Sonuç Üretir',
        explanation:
          'Kanda prolaktin moleküllerinin IgG antikorlarına yapışarak dev kompleksler oluşturmasıdır. Cihaz bunu yüksek ölçer ama hormon hücrelere bağlanamaz, yani vücuda hiçbir zararı yoktur.',
        doctorComment: 'Laboratuvarda PEG (Polietilen Glikol) çöktürme testi yapılarak ayırt edilir.',
      },
      {
        id: 'pro-patoloji',
        factorName: 'Hipofiz Adenomu (Prolaktinoma)',
        category: 'Gerçek Patoloji',
        effectDirection: 'Yükseltir',
        explanation:
          'Hipofiz bezindeki iyi huylu adenomlar sürekli kontrolsüz prolaktin üretir. Değerler genellikle >100 - 200 ng/mL seviyesindedir.',
        doctorComment: 'Hipofiz Manyetik Rezonans (MR) görüntüleme ile kesinleştirilir.',
      },
    ],
  },
  {
    id: 'kortizol',
    name: 'Serum Kortizol (Stres Hormonu)',
    code: 'Kortizol',
    unit: 'µg/dL',
    baselineSample: 'Sabah 08:00: 10 - 20 µg/dL | Gece 23:00: < 3.0 µg/dL',
    questionTitle: 'Öğleden sonra verdiğim kanda kortizolüm düşük çıktı, böbreküstü bezim mi çalışmıyor?',
    factors: [
      {
        id: 'kort-sirkadiyen',
        factorName: 'Sirkadiyen Biyolojik Ritim Farkı',
        category: 'Fizyolojik / Biyolojik',
        effectDirection: 'Düşürür',
        explanation:
          'Kortizol vücudun uyanma hormonudur. Sabah 07:00-09:00 arasında kanda en yüksek zirvesindedir. Öğleden sonra ve akşam saatlerinde ise doğal olarak taban seviyelerine (yarı yarıya) iner. Öğleden sonra alınan kanda kortizolün düşük çıkması bir hastalık değil, tamamen normal biyolojidir.',
        doctorComment: 'Kortizol taraması mutlaka sabah 08:00 - 09:00 arasında yapılmalıdır.',
      },
      {
        id: 'kort-stres-uykusuz',
        factorName: 'Uykusuz Gece & Ağır Akut Ağrı',
        category: 'Fizyolojik / Biyolojik',
        effectDirection: 'Yükseltir',
        explanation:
          'Gece vardiyasında çalışma, uykusuzluk veya akut diş ağrısı hipotalamus-hipofiz-adrenal eksenini ateşleyerek sabah kortizolünü sahte yüksek çıkarır.',
        doctorComment: 'Düzenli bir gece uykusundan sonra sabah kan verilmelidir.',
      },
      {
        id: 'kort-ilac',
        factorName: 'Doğum Kontrol Hapları veya Dışarıdan Kortizon',
        category: 'İlaç & Takviye',
        effectDirection: 'Yalancı Sonuç Üretir',
        explanation:
          'Östrojen içeren doğum kontrol hapları karaciğerde Kortizol Bağlayıcı Globülin (CBG) proteinini artırır; serbest kortizol normal olsa bile ölçülen total kortizol sahte yüksek çıkar.',
        doctorComment: 'Kortizonlu kremler, astım spreyleri veya eklem iğneleri de testi doğrudan bozar.',
      },
    ],
  },
  {
    id: 'demir-ferritin',
    name: 'Demir & Ferritin Değerleri',
    code: 'Demir / Ferritin',
    unit: 'Demir: µg/dL | Ferritin: ng/mL',
    baselineSample: 'Ferritin: 50 ng/mL | Serum Demiri: 90 µg/dL',
    questionTitle: 'Demir ilacı kullanmıyorum ama ferritinim aniden 350 ng/mL çıktı, kanser miyim?',
    factors: [
      {
        id: 'dem-enfeksiyon',
        factorName: 'Akut Enfeksiyon, Grip veya İltihap (Akut Faz Yanıtı)',
        category: 'Fizyolojik / Biyolojik',
        effectDirection: 'Yükseltir',
        explanation:
          'Ferritin bir Akut Faz Reaktanıdır. Vücut bakteriler demiri kullanıp çoğalamasın diye kanda enfeksiyon veya iltihap (COVID, grip, diş iltihabı, romatizma) olduğunda bütün demiri ferritinin içine hapseder. Hastanın kemik iliğindeki depoları boş olsa bile kanda ferritin 300-500 ng/mL çıkabilir!',
        doctorComment: 'Ferritin mutlaka CRP ve sedimentasyon ile birlikte değerlendirilmelidir.',
      },
      {
        id: 'dem-hap',
        factorName: 'Tahlilden Önceki Gün Alınan Tek Bir Demir Hapı',
        category: 'Pre-Analitik (Hazırlık)',
        effectDirection: 'Yükseltir',
        explanation:
          'Tahlilden önceki 24 saatte demir hapı içilmişse serum demiri aniden 250-300 µg/dL’ye fırlayabilir.',
        doctorComment: 'Serum demirinin doğru ölçümü için demir preparatlarına hekim onayıyla birkaç gün ara verilmelidir.',
      },
      {
        id: 'dem-alkol-karaciger',
        factorName: 'Karaciğer Yağlanması ve Aşırı Alkol',
        category: 'Fizyolojik / Biyolojik',
        effectDirection: 'Yükseltir',
        explanation:
          'Karaciğer vücudun ana ferritin deposudur. Yağlanma veya alkol hasarında karaciğer hücreleri sızdırarak ferritini kana döker.',
        doctorComment: 'ALT, AST ve GGT ile birlikte karaciğer ultrasonu istenmelidir.',
      },
    ],
  },
  {
    id: 'tsh-biyotin',
    name: 'TSH (Tiroid Hormon Testi)',
    code: 'TSH',
    unit: 'mIU/L',
    baselineSample: '1.8 mIU/L (Normal: 0.4 - 4.0)',
    questionTitle: 'Tiroid ilacı içmediğim halde TSH değerim 0.05 çıktı, zehirli guatr mıyım?',
    factors: [
      {
        id: 'tsh-biyotin-etki',
        factorName: 'Biyotin (B7 Vitamini / Saç-Tırnak Takviyesi)',
        category: 'İlaç & Takviye',
        effectDirection: 'Yalancı Sonuç Üretir',
        explanation:
          'Güzellik hapları veya saç dökülmesi için alınan yüksek doz Biyotin (5000-10000 mcg), laboratuvar cihazının antikorlarını körleştirerek TSH sonucunu sıfıra yakın (Sahte Hipertiroidi) gösterir.',
        doctorComment: 'Biyotin takviyesi kesildikten 3-5 gün sonra kan tekrar verilmeli; gereksiz yere antitiroid ilaç başlanmamalıdır.',
      },
      {
        id: 'tsh-non-tiroidal',
        factorName: 'Ağır Sistemik Enfeksiyon (Non-Tiroidal Hastalık)',
        category: 'Fizyolojik / Biyolojik',
        effectDirection: 'Düşürür',
        explanation:
          'Yoğun bakımda yatan veya ağır bir ameliyat geçiren hastalarda vücut enerjiyi korumak için tiroid eksenini geçici olarak frenler; TSH düşer.',
        doctorComment: 'Hasta iyileştikten haftalar sonra tiroid fonksiyonları kendiliğinden normale döner.',
      },
    ],
  },
];

export const TabWhyResultsChanged: React.FC = () => {
  const [selectedCaseId, setSelectedCaseId] = useState<string>('kreatinin');
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<string>('all');

  const currentCase =
    RESULT_SHIFT_CASES.find((c) => c.id === selectedCaseId) || RESULT_SHIFT_CASES[0];

  const filteredFactors = currentCase.factors.filter((f) => {
    if (activeCategoryFilter === 'all') return true;
    return f.category === activeCategoryFilter;
  });

  return (
    <div className="space-y-8">
      {/* Hero Header */}
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-amber-950 text-white rounded-3xl p-6 sm:p-10 shadow-xl border border-slate-800 relative overflow-hidden">
        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-400/30 text-xs font-semibold">
            <Sliders className="w-3.5 h-3.5 text-amber-400" />
            <span>İnteraktif Laboratuvar Dedektifi</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Laboratuvar Sonucum <span className="text-amber-400">Neden Değişti?</span>
          </h1>

          <p className="text-slate-300 text-xs sm:text-sm sm:leading-relaxed">
            İki tahlil arasındaki fark her zaman bir organ hastalığı anlamına gelmez. Vücudun su durumu, spor, uyku, kan alma tekniği ve masum vitamin takviyeleri tahlil kağıdındaki rakamları dramatik olarak değiştirebilir.
          </p>
        </div>
      </section>

      {/* Main Grid: Analyte Selector on Left, Factors on Right */}
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Left Analyte Selector */}
        <div className="lg:col-span-4 bg-white rounded-3xl p-4 border border-slate-200 shadow-xs space-y-2">
          <div className="px-2 pb-2 border-b border-slate-100">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              İncelemek İstediğiniz Parametre
            </span>
          </div>

          <div className="space-y-1.5">
            {RESULT_SHIFT_CASES.map((item) => {
              const isSelected = item.id === selectedCaseId;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setSelectedCaseId(item.id);
                    setActiveCategoryFilter('all');
                  }}
                  className={`w-full p-3.5 rounded-2xl text-left transition-all border flex items-center justify-between ${
                    isSelected
                      ? 'bg-amber-50/90 border-amber-400 shadow-xs'
                      : 'bg-slate-50 hover:bg-slate-100 border-slate-200'
                  }`}
                >
                  <div className="space-y-0.5">
                    <span className="font-extrabold text-xs text-slate-900 block">
                      {item.code}
                    </span>
                    <span className="text-[11px] text-slate-500 truncate block">
                      {item.name}
                    </span>
                  </div>
                  <span
                    className={`text-xs transition-transform ${
                      isSelected ? 'text-amber-600 font-bold translate-x-1' : 'text-slate-300'
                    }`}
                  >
                    →
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Detail Investigator */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-md p-6 sm:p-8 space-y-6">
            {/* Header Identity & Real Question */}
            <div className="border-b border-slate-100 pb-4 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-md bg-amber-100 text-amber-900 font-mono">
                  Parametre: {currentCase.code} ({currentCase.unit})
                </span>
                <span className="text-xs text-slate-500 font-medium">
                  {currentCase.baselineSample}
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                "{currentCase.questionTitle}"
              </h2>
            </div>

            {/* Category Filter Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
              <span className="text-slate-400 text-[11px] font-bold uppercase mr-1">Filtrele:</span>
              {[
                { id: 'all', label: 'Tüm Etkenler' },
                { id: 'Pre-Analitik (Hazırlık)', label: 'Pre-Analitik' },
                { id: 'Fizyolojik / Biyolojik', label: 'Fizyolojik' },
                { id: 'İlaç & Takviye', label: 'İlaç/Takviye' },
                { id: 'Laboratuvar / Yöntem', label: 'Yöntem/Hemoliz' },
                { id: 'Gerçek Patoloji', label: 'Gerçek Hastalık' },
              ].map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategoryFilter(cat.id)}
                  className={`px-3 py-1 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                    activeCategoryFilter === cat.id
                      ? 'bg-amber-600 text-white shadow-xs'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Factors List */}
            <div className="space-y-3">
              {filteredFactors.map((factor) => (
                <div
                  key={factor.id}
                  className="p-5 rounded-2xl bg-slate-50 border border-slate-200 hover:border-amber-300 transition-all space-y-2 text-xs"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-900 text-sm">
                        {factor.factorName}
                      </span>
                      <span className="text-[10px] px-2 py-0.5 rounded-md bg-white border border-slate-200 text-slate-600 font-semibold">
                        {factor.category}
                      </span>
                    </div>

                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-md self-start sm:self-auto ${
                        factor.effectDirection === 'Yükseltir'
                          ? 'bg-rose-100 text-rose-800'
                          : factor.effectDirection === 'Düşürür'
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-purple-100 text-purple-800'
                      }`}
                    >
                      Sonucu {factor.effectDirection}
                    </span>
                  </div>

                  <p className="text-slate-600 leading-relaxed text-xs">
                    {factor.explanation}
                  </p>

                  <div className="p-3 bg-white rounded-xl border border-slate-200 text-[11px] text-amber-950 flex items-start gap-2">
                    <Stethoscope className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                    <span>
                      <strong>Uzman Yorumu:</strong> {factor.doctorComment}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* General Takeaway */}
            <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200 flex items-start gap-3 text-xs text-amber-950">
              <ShieldCheck className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold block text-amber-900">Dr. Behçet Kemal Sönmez'den Altın İlke:</span>
                <p className="leading-relaxed text-amber-900/90">
                  Beklenmedik bir tahlil sonucuyla karşılaşıldığında hekim ilk olarak bu pre-analitik ve biyolojik faktörleri sorgular; gerekirse uygun koşullar sağlanarak test tekrarlanır. Paniklemeden önce etkenleri gözden geçirmek en doğru adımdır.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
