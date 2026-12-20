import React, { useMemo, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  FlaskConical,
  Info,
  ShieldCheck,
  Stethoscope,
} from 'lucide-react';
import { calculateRcvAnalysis } from '../../utils/labCalculations';
import { LabValueExplorer } from '../LabValueExplorer';
import { ModuleGovernancePanel } from '../ModuleFrame';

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
    category:
      | 'Pre-Analitik (Hazırlık)'
      | 'Fizyolojik / Biyolojik'
      | 'İlaç & Takviye'
      | 'Laboratuvar / Yöntem'
      | 'Gerçek Patoloji';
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
    baselineSample: '0.9 mg/dL (Örnek Yetişkin Referans)',
    questionTitle: 'Kreatinin değerim geçen ay 0.8 iken bu ay neden 1.2 çıktı?',
    factors: [
      {
        id: 'kreat-dehidrasyon',
        factorName: 'Yetersiz Su Tüketimi (Dehidrasyon)',
        category: 'Pre-Analitik (Hazırlık)',
        effectDirection: 'Yükseltir',
        explanation:
          'Tahlilden önceki gün az su içtiyseniz böbrek kan akımı azalır ve serum konsantre olur. Kreatinin geçici olarak 0.2 - 0.4 mg/dL kadar yükselebilir.',
        doctorComment: 'Yeterli hidrasyon sonrası tekrarlanan testte sıklıkla bazale döner.',
      },
      {
        id: 'kreat-et-kreatin',
        factorName: 'Ağır Pişmiş Kırmızı Et Yemeği veya Kreatin Takviyesi',
        category: 'Fizyolojik / Biyolojik',
        effectDirection: 'Yükseltir',
        explanation:
          'Testten önceki 24 saatte yoğun pişmiş kırmızı et veya kreatin monohidrat takviyesi tüketimi serum kreatininini geçici olarak artırabilir.',
        doctorComment: 'Böbrek parankim hasarından ziyade ekzojen kreatin yükünü yansıtır.',
      },
      {
        id: 'kreat-spor',
        factorName: 'Yoğun Direnç / Kas Antrenmanı',
        category: 'Fizyolojik / Biyolojik',
        effectDirection: 'Yükseltir',
        explanation:
          'Kas kütlesi ve kas dokusundaki kreatin fosfat yıkımı nedeniyle serum kreatinin bazal düzeyi kişiye göre yükselebilir.',
        doctorComment: 'Şüpheli olgularda kas kütlesinden bağımsız Sistatin C ve eGFRCr-Cys eklenir.',
      },
      {
        id: 'kreat-ilac',
        factorName: 'Tübüler Sekresyonu Engelleyen İlaçlar',
        category: 'İlaç & Takviye',
        effectDirection: 'Yükseltir',
        explanation:
          'Trimetoprim, simetidin veya bazı antiretroviraller gerçek GFR düşmeden kreatinin sekresyonunu azaltarak serum kreatininini artırabilir.',
        doctorComment: 'Klinik değerlendirmede ilaç öyküsü ve gerekirse Sistatin C incelenir.',
      },
      {
        id: 'kreat-yontem',
        factorName: 'Ölçüm Yöntemi Farkı (Jaffe vs Enzimatik)',
        category: 'Laboratuvar / Yöntem',
        effectDirection: 'Yalancı Sonuç Üretir',
        explanation:
          'Jaffe yönteminde bazı sefalosporinler, keton cisimleri veya yüksek bilirubin renk girişimi yapabilir; enzimatik yöntem bu açıdan daha seçicidir.',
        doctorComment: 'Seri takiplerin aynı yöntemle yorumlanması önerilir.',
      },
      {
        id: 'kreat-patoloji',
        factorName: 'Gerçek Akut veya Kronik Böbrek Hasarı',
        category: 'Gerçek Patoloji',
        effectDirection: 'Yükseltir',
        explanation:
          'Glomerüler filtrasyonun gerçekten azalması durumunda kreatinin birikir.',
        doctorComment: 'eGFR düşüklüğü veya idrarda albüminüri eşlik ediyorsa nefroloji değerlendirmesi gerekir.',
      },
    ],
  },
  {
    id: 'potasyum',
    name: 'Serum Potasyum (K+) Düzeyi',
    code: 'Potasyum (K+)',
    unit: 'mmol/L',
    baselineSample: '4.2 mmol/L (Örnek: 3.5 - 5.1)',
    questionTitle: 'Raporumda Potasyum aniden 6.2 çıktı, gerçek mi yoksa hatalı olabilir mi?',
    factors: [
      {
        id: 'pot-hemoliz',
        factorName: 'Hemoliz (Alyuvar Parçalanması)',
        category: 'Laboratuvar / Yöntem',
        effectDirection: 'Yalancı Sonuç Üretir',
        explanation:
          'Eritrosit içi potasyum konsantrasyonu serumdan çok daha yüksektir (~140 mmol/L). Kan alımındaki mekanik travma veya bekleme hemolize ve yalancı hiperkalemiye yol açar.',
        doctorComment: 'H-indeksi kontrol edilir ve yeni numune ile doğrulama istenir.',
      },
      {
        id: 'pot-turnike',
        factorName: 'Uzun Turnike & Yumruk Pompalama',
        category: 'Pre-Analitik (Hazırlık)',
        effectDirection: 'Yükseltir',
        explanation:
          '1 dakikadan uzun turnike ve tekrarlayan yumruk sıkma önkol kaslarından hücre dışı alana potasyum geçişini artırır.',
        doctorComment: 'İğne girişi sonrası turnike gevşetilmeli ve yumruk pompalanmamalıdır.',
      },
      {
        id: 'pot-psodo',
        factorName: 'Psödohiperkalemi (Trombositoz / Lökositoz / Soğukta Bekleme)',
        category: 'Fizyolojik / Biyolojik',
        effectDirection: 'Yalancı Sonuç Üretir',
        explanation:
          'Aşırı yüksek trombosit/lökosit sayısında pıhtılaşma sırasında veya santrifüj öncesi soğutulan tam kanda Na+/K+-ATPaz inhibisyonuyla potasyum seruma sızar.',
        doctorComment: 'Şüphede oda sıcaklığında hızlı işlenen heparinli plazma tercih edilebilir.',
      },
      {
        id: 'pot-patoloji',
        factorName: 'Gerçek Böbrek Yetmezliği veya İlaç Etkisi',
        category: 'Gerçek Patoloji',
        effectDirection: 'Yükseltir',
        explanation:
          'Renal atılım azalması, ACEi/ARB/spironolakton veya asidoz gerçek hiperkalemiye neden olabilir.',
        doctorComment: 'Hemoliz dışlandıktan sonra acil EKG ve hekim değerlendirmesi esastır.',
      },
    ],
  },
  {
    id: 'prolaktin',
    name: 'Serum Prolaktin Hormonu',
    code: 'Prolaktin',
    unit: 'ng/mL',
    baselineSample: '12 ng/mL',
    questionTitle: 'Prolaktinim orta düzeyde yüksek çıktı, hemen tümör mü düşünülür?',
    factors: [
      {
        id: 'pro-stres',
        factorName: 'Akut Stres & Kan Alma Gerginliği',
        category: 'Fizyolojik / Biyolojik',
        effectDirection: 'Yükseltir',
        explanation:
          'Prolaktin fiziksel veya psikolojik stresle dakikalar içinde geçici olarak yükselebilir.',
        doctorComment: 'Dinlenmiş halde tekrar ölçüm (seri kanül örneklemesi dahil) gerekebilir.',
      },
      {
        id: 'pro-zamanlama',
        factorName: 'Uyanır Uyanmaz Kan Verme',
        category: 'Pre-Analitik (Hazırlık)',
        effectDirection: 'Yükseltir',
        explanation:
          'Prolaktin uykuda fizyolojik zirve yapar; uyandıktan hemen sonra alınan kan yüksek çıkabilir.',
        doctorComment: 'Uyandıktan 2-3 saat sonra sakin ortamda örnekleme uygundur.',
      },
      {
        id: 'pro-ilac',
        factorName: 'Antidepresan, Antipsikotik ve Metoklopramid',
        category: 'İlaç & Takviye',
        effectDirection: 'Yükseltir',
        explanation:
          'Dopamin antagonistleri ve bazı psikotrop ilaçlar prolaktin baskılanmasını kaldırır.',
        doctorComment: 'Kullanılan tüm ilaçlar hekim tarafından gözden geçirilmelidir.',
      },
      {
        id: 'pro-makro',
        factorName: 'Makroprolaktinemi (Biyolojik İnaktif Kompleks)',
        category: 'Laboratuvar / Yöntem',
        effectDirection: 'Yalancı Sonuç Üretir',
        explanation:
          'Prolaktinin IgG antikorlarına bağlanmasıyla oluşan büyük kompleksler immünoassaylerde yüksek ölçülür ancak biyolojik aktivitesi düşüktür.',
        doctorComment: 'Semptomsuz hafif-orta yüksekliklerde PEG çöktürme testi aydınlatıcıdır.',
      },
    ],
  },
  {
    id: 'kortizol',
    name: 'Serum Kortizol',
    code: 'Kortizol',
    unit: 'µg/dL',
    baselineSample: 'Sabah 08:00 örneği referans alınır',
    questionTitle: 'Öğleden sonra verdiğim kortizol düşük çıktı, eksiklik mi var?',
    factors: [
      {
        id: 'kort-sirkadiyen',
        factorName: 'Sirkadiyen Biyolojik Ritim',
        category: 'Fizyolojik / Biyolojik',
        effectDirection: 'Düşürür',
        explanation:
          'Kortizol sabah erken saatlerde tepe yapar, öğleden sonra ve gece fizyolojik olarak belirgin şekilde düşer.',
        doctorComment: 'Bazal değerlendirme sabah 08:00–09:00 arası yapılmalıdır.',
      },
      {
        id: 'kort-stres-uykusuz',
        factorName: 'Gece Vardiyası / Uykusuzluk / Akut Hastalık',
        category: 'Fizyolojik / Biyolojik',
        effectDirection: 'Yükseltir',
        explanation:
          'Biyolojik saatin bozulması veya akut stres HPA aksını uyarır.',
        doctorComment: 'Dinlenmiş sabah koşulunda doğrulanmalıdır.',
      },
      {
        id: 'kort-ilac',
        factorName: 'Oral Östrojenler veya Ekzojen Steroidler',
        category: 'İlaç & Takviye',
        effectDirection: 'Yalancı Sonuç Üretir',
        explanation:
          'Östrojen içeren ilaçlar CBG proteinini artırarak total kortizolü yükseltirken, steroid kremler/spreyler endojen ekseni baskılayabilir.',
        doctorComment: 'Kortizol yorumunda steroid ve östrojen kullanımı mutlaka sorgulanır.',
      },
    ],
  },
  {
    id: 'demir-ferritin',
    name: 'Demir & Ferritin Değerleri',
    code: 'Demir / Ferritin',
    unit: 'Demir: µg/dL | Ferritin: ng/mL',
    baselineSample: 'CRP ile birlikte değerlendirilir',
    questionTitle: 'Ferritinim aniden yükselmiş, kanser miyim yoksa iltihap mı?',
    factors: [
      {
        id: 'dem-enfeksiyon',
        factorName: 'Akut Enfeksiyon veya Enflamasyon (Akut Faz Yanıtı)',
        category: 'Fizyolojik / Biyolojik',
        effectDirection: 'Yükseltir',
        explanation:
          'Ferritin pozitif bir akut faz reaktanıdır; enfeksiyon, cerrahi veya kronik iltihapta gerçek demir deposu düşükken bile yükselebilir.',
        doctorComment: 'WHO 2020 doğrultusunda CRP veya AGP ile birlikte yorumlanmalıdır.',
      },
      {
        id: 'dem-hap',
        factorName: 'Yakın Zamanda Alınan Demir Takviyesi',
        category: 'Pre-Analitik (Hazırlık)',
        effectDirection: 'Yükseltir',
        explanation:
          'Oral demir preparatları serum demirini saatler içinde belirgin yükseltir.',
        doctorComment: 'Serum demiri sabah ve takviye aralığı bilinerek değerlendirilmelidir.',
      },
      {
        id: 'dem-alkol-karaciger',
        factorName: 'Karaciğer Hasarı / Steatoz / Alkol',
        category: 'Fizyolojik / Biyolojik',
        effectDirection: 'Yükseltir',
        explanation:
          'Hepatosit hasarında hücre içi ferritin dolaşıma salınabilir.',
        doctorComment: 'ALT, AST, GGT ve TSAT ile birlikte değerlendirilir.',
      },
    ],
  },
  {
    id: 'tsh-biyotin',
    name: 'TSH (Tiroid Uyarıcı Hormon)',
    code: 'TSH',
    unit: 'mIU/L',
    baselineSample: 'Sabah sirkadiyen & immünoassay duyarlılığı',
    questionTitle: 'Şikayetim yokken TSH sonucum çok düşük veya dalgalı çıktı, neden?',
    factors: [
      {
        id: 'tsh-biyotin-etki',
        factorName: 'Yüksek Doz Biyotin (B7 Takviyesi)',
        category: 'İlaç & Takviye',
        effectDirection: 'Yalancı Sonuç Üretir',
        explanation:
          'Streptavidin-biyotin temelli bazı immünoassay platformlarında yüksek doz biyotin yanlış düşük TSH ve yanlış yüksek sT4/sT3 üretebilir (FDA uyarısı).',
        doctorComment: 'Takviye kesilip klinik durumla uyumlu bekleme sonrası (platforma bağlı birkaç gün) tekrarlanır.',
      },
      {
        id: 'tsh-non-tiroidal',
        factorName: 'Tiroid Dışı Hastalık (Non-Thyroidal Illness)',
        category: 'Fizyolojik / Biyolojik',
        effectDirection: 'Düşürür',
        explanation:
          'Ağır sistemik enfeksiyon, açlık veya travmada tiroid ekseni geçici olarak baskılanabilir.',
        doctorComment: 'Akut hastalık iyileştikten sonra tiroid panelinin tekrarı daha sağlıklıdır.',
      },
    ],
  },
];

interface RcvPreset {
  id: string;
  label: string;
  unit: string;
  defaultPrev: number;
  defaultCurr: number;
  cviPercent: number;
  cvaPercent: number;
  provenance: string;
  steadyStateNote?: string;
}

const RCV_PRESETS: RcvPreset[] = [
  {
    id: 'kreatinin',
    label: 'Kreatinin (Serum)',
    unit: 'mg/dL',
    defaultPrev: 0.85,
    defaultCurr: 1.02,
    cviPercent: 4.5,
    cvaPercent: 2.5,
    provenance: 'EFLM Biological Variation Database (sağlıklı yetişkin birey içi CVi ≈ %4.5).',
  },
  {
    id: 'tsh',
    label: 'TSH (Tiroid Uyarıcı Hormon)',
    unit: 'mIU/L',
    defaultPrev: 1.8,
    defaultCurr: 2.7,
    cviPercent: 17.7,
    cvaPercent: 4.0,
    provenance: 'EFLM Biological Variation Database (TSH yüksek birey-içi sirkadiyen değişkenlik gösterir, CVi ≈ %17.7).',
  },
  {
    id: 'alt',
    label: 'ALT (Alanin Aminotransferaz)',
    unit: 'U/L',
    defaultPrev: 22,
    defaultCurr: 34,
    cviPercent: 10.4,
    cvaPercent: 3.5,
    provenance: 'EFLM Biological Variation Database (CVi ≈ %10.4).',
  },
  {
    id: 'ldl',
    label: 'LDL-Kolesterol',
    unit: 'mg/dL',
    defaultPrev: 118,
    defaultCurr: 136,
    cviPercent: 8.3,
    cvaPercent: 3.0,
    provenance: 'EFLM Biological Variation Database (CVi ≈ %8.3).',
  },
  {
    id: 'hba1c',
    label: 'HbA1c (%)',
    unit: '%',
    defaultPrev: 5.7,
    defaultCurr: 6.1,
    cviPercent: 1.6,
    cvaPercent: 2.0,
    provenance: 'EFLM Biological Variation Database (HbA1c çok düşük CVi ≈ %1.6 değerine sahiptir; küçük % farkları bile anlamlı olabilir).',
  },
  {
    id: 'trigliserid',
    label: 'Trigliserid',
    unit: 'mg/dL',
    defaultPrev: 145,
    defaultCurr: 215,
    cviPercent: 19.9,
    cvaPercent: 3.0,
    provenance: 'EFLM Biological Variation Database (yüksek biyolojik ve postprandiyal oynaklık, CVi ≈ %19.9).',
  },
  {
    id: 'ferritin',
    label: 'Ferritin',
    unit: 'ng/mL',
    defaultPrev: 32,
    defaultCurr: 58,
    cviPercent: 12.8,
    cvaPercent: 4.5,
    provenance: 'EFLM Biological Variation Database (akut faz yanıtı yoksa kararlı durumda CVi ≈ %12.8).',
    steadyStateNote: 'Akut enfeksiyon/enflamasyon sırasında ferritin kararlı (steady-state) değildir; RCV bu durumda uygulanmamalıdır.',
  },
  {
    id: 'troponin',
    label: 'hs-Troponin I (Stabil İzlem)',
    unit: 'ng/L',
    defaultPrev: 6.0,
    defaultCurr: 14.0,
    cviPercent: 14.0,
    cvaPercent: 6.0,
    provenance: 'EFLM veritabanı yalnızca kronik kararlı (steady-state) dönemdeki hs-cTnI değişkenliği için tahmin sunar.',
    steadyStateNote: 'UYARI: Akut göğüs ağrısı / miyokard infarktüsü şüphesinde 0/1-saat veya 0/3-saat ESC delta algoritmaları geçerlidir; kronik RCV modeli akut tanı yerine geçmez!',
  },
];

export const TabWhyResultsChanged: React.FC = () => {
  // Section selector: RCV Analyzer vs Pre-analytical Investigator vs Value Explorer
  const [selectedCaseId, setSelectedCaseId] = useState<string>('kreatinin');
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<string>('all');

  // RCV Calculator State
  const [rcvPresetId, setRcvPresetId] = useState<string>('kreatinin');
  const activeRcvPreset = RCV_PRESETS.find((p) => p.id === rcvPresetId) || RCV_PRESETS[0];

  const [prevVal, setPrevVal] = useState<string>(String(activeRcvPreset.defaultPrev));
  const [currVal, setCurrVal] = useState<string>(String(activeRcvPreset.defaultCurr));
  const [prevDate, setPrevDate] = useState<string>('2026-10-15');
  const [currDate, setCurrDate] = useState<string>('2026-12-10');
  const [cvaInput, setCvaInput] = useState<string>(String(activeRcvPreset.cvaPercent));
  const [cviInput, setCviInput] = useState<string>(String(activeRcvPreset.cviPercent));
  const [unitLabel, setUnitLabel] = useState<string>(activeRcvPreset.unit);
  const [confidence, setConfidence] = useState<90 | 95 | 99>(95);
  const [sameLabMethod, setSameLabMethod] = useState<boolean>(true);

  const handleRcvPresetChange = (id: string) => {
    const p = RCV_PRESETS.find((item) => item.id === id) || RCV_PRESETS[0];
    setRcvPresetId(p.id);
    setPrevVal(String(p.defaultPrev));
    setCurrVal(String(p.defaultCurr));
    setCvaInput(String(p.cvaPercent));
    setCviInput(String(p.cviPercent));
    setUnitLabel(p.unit);
  };

  const rcvResult = useMemo(() => {
    const previousValue = Number(prevVal.replace(',', '.'));
    const currentValue = Number(currVal.replace(',', '.'));
    const cvaPercent = Number(cvaInput.replace(',', '.'));
    const cviPercent = Number(cviInput.replace(',', '.'));
    return calculateRcvAnalysis({
      previousValue,
      currentValue,
      cvaPercent,
      cviPercent,
      confidence,
    });
  }, [prevVal, currVal, cvaInput, cviInput, confidence]);

  const currentCase =
    RESULT_SHIFT_CASES.find((c) => c.id === selectedCaseId) || RESULT_SHIFT_CASES[0];

  const filteredFactors = currentCase.factors.filter((f) => {
    if (activeCategoryFilter === 'all') return true;
    return f.category === activeCategoryFilter;
  });

  // Timeline SVG math
  const prevNum = Number(prevVal.replace(',', '.'));
  const currNum = Number(currVal.replace(',', '.'));
  const svgPoints = useMemo(() => {
    if (!rcvResult || !Number.isFinite(prevNum) || !Number.isFinite(currNum) || prevNum <= 0) {
      return null;
    }
    const upperBound = prevNum * (1 + rcvResult.logNormalUpperPercent / 100);
    const lowerBound = prevNum * (1 + rcvResult.logNormalLowerPercent / 100);
    const minYVal = Math.min(prevNum, currNum, lowerBound) * 0.9;
    const maxYVal = Math.max(prevNum, currNum, upperBound) * 1.1;
    const span = Math.max(1e-6, maxYVal - minYVal);
    const toY = (v: number) => 170 - ((v - minYVal) / span) * 140;
    return {
      yPrev: toY(prevNum),
      yCurr: toY(currNum),
      yUpper: toY(upperBound),
      yLower: toY(lowerBound),
      upperBound,
      lowerBound,
    };
  }, [rcvResult, prevNum, currNum]);

  return (
    <div className="space-y-8">
      {/* Hero Header */}
      <section className="chem-hero text-white rounded-3xl p-6 sm:p-10 shadow-xl border border-cyan-500/20 relative overflow-hidden">
        <div className="relative z-10 max-w-3xl space-y-3.5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/15 text-cyan-200 border border-cyan-400/30 text-xs font-semibold">
            <FlaskConical className="w-3.5 h-3.5 text-cyan-300" />
            <span>Modül 03 · Biyolojik Varyasyon ve Seri Sonuç (RCV) Gezgini</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Laboratuvar Sonucum <span className="text-cyan-300">Neden Değişti?</span>
          </h1>

          <p className="text-slate-200 text-xs sm:text-sm sm:leading-relaxed">
            İki tahlil arasındaki fark her zaman yeni bir hastalık anlamına gelmez. Referans Değişim Değeri
            (RCV) analizi; cihaz kesinliği (CVa) ile doğal biyolojik dalgalanmanın (CVi) açıklayabileceği
            beklenen aralığı hesaplayarak gerçek klinik değişimi ayırmanıza yardımcı olur.
          </p>
        </div>
      </section>

      {/* SECTION 1: RCV & SERIAL COMPARISON TOOL */}
      <section className="bg-white rounded-3xl border border-slate-200 shadow-md p-6 sm:p-8 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-md bg-cyan-50 text-cyan-800 border border-cyan-200">
              RCV (Referans Değişim Değeri) Analizi
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mt-1">
              İki Ölçüm Arasındaki Fark İstatistiksel Olarak Anlamlı mı?
            </h2>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <select
              value={rcvPresetId}
              onChange={(e) => handleRcvPresetChange(e.target.value)}
              aria-label="RCV Parametre Seçimi"
              className="px-3 py-2 rounded-xl bg-slate-50 border border-slate-300 text-xs font-bold text-slate-800"
            >
              {RCV_PRESETS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.label} ({p.unit})
                </option>
              ))}
            </select>

            <div className="inline-flex rounded-xl bg-slate-100 p-0.5 text-xs">
              {([90, 95, 99] as const).map((conf) => (
                <button
                  key={conf}
                  onClick={() => setConfidence(conf)}
                  className={`px-2.5 py-1 rounded-lg font-bold transition-colors ${
                    confidence === conf ? 'bg-slate-900 text-white' : 'text-slate-600'
                  }`}
                >
                  %{conf}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Non-steady state / lab difference warnings */}
        {activeRcvPreset.steadyStateNote && (
          <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-xs text-rose-900 flex items-start gap-2.5">
            <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
            <span>{activeRcvPreset.steadyStateNote}</span>
          </div>
        )}

        <div className="grid lg:grid-cols-12 gap-6 items-start">
          {/* Inputs */}
          <div className="lg:col-span-6 space-y-4 bg-slate-50 p-5 rounded-2xl border border-slate-200 text-xs">
            <div className="grid sm:grid-cols-2 gap-3">
              <label className="space-y-1">
                <span className="font-bold text-slate-700 block">
                  Önceki Sonuç ({unitLabel})
                </span>
                <input
                  type="number"
                  step="any"
                  value={prevVal}
                  onChange={(e) => setPrevVal(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 font-mono font-bold text-slate-900"
                />
              </label>
              <label className="space-y-1">
                <span className="font-bold text-slate-700 block">Önceki Tarih</span>
                <input
                  type="date"
                  value={prevDate}
                  onChange={(e) => setPrevDate(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-slate-800"
                />
              </label>
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              <label className="space-y-1">
                <span className="font-bold text-slate-700 block">
                  Güncel Sonuç ({unitLabel})
                </span>
                <input
                  type="number"
                  step="any"
                  value={currVal}
                  onChange={(e) => setCurrVal(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 font-mono font-bold text-slate-900"
                />
              </label>
              <label className="space-y-1">
                <span className="font-bold text-slate-700 block">Güncel Tarih</span>
                <input
                  type="date"
                  value={currDate}
                  onChange={(e) => setCurrDate(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-slate-800"
                />
              </label>
            </div>

            <div className="grid sm:grid-cols-3 gap-3">
              <label className="space-y-1">
                <span className="font-bold text-slate-700 block">CVi (Biyolojik %)</span>
                <input
                  type="number"
                  step="0.1"
                  min="0"
                  value={cviInput}
                  onChange={(e) => setCviInput(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 font-mono text-slate-900"
                />
              </label>
              <label className="space-y-1">
                <span className="font-bold text-slate-700 block">CVa (Analitik %)</span>
                <input
                  type="number"
                  step="0.1"
                  min="0"
                  value={cvaInput}
                  onChange={(e) => setCvaInput(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 font-mono text-slate-900"
                />
              </label>
              <label className="space-y-1">
                <span className="font-bold text-slate-700 block">Birim (Tutarlı)</span>
                <select
                  value={unitLabel}
                  onChange={(e) => setUnitLabel(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 font-semibold text-slate-800"
                >
                  <option value={activeRcvPreset.unit}>{activeRcvPreset.unit}</option>
                  <option value="mg/dL">mg/dL</option>
                  <option value="mmol/L">mmol/L</option>
                  <option value="U/L">U/L</option>
                  <option value="mIU/L">mIU/L</option>
                  <option value="ng/mL">ng/mL</option>
                  <option value="%">%</option>
                </select>
              </label>
            </div>

            <label className="flex items-start gap-2.5 p-3 rounded-xl bg-white border border-slate-200 cursor-pointer">
              <input
                type="checkbox"
                checked={sameLabMethod}
                onChange={(e) => setSameLabMethod(e.target.checked)}
                className="mt-0.5 accent-cyan-700"
              />
              <span className="text-slate-700">
                İki test <strong>aynı laboratuvar ve aynı ölçüm yöntemiyle</strong> (aynı birimde) çalışıldı.
              </span>
            </label>

            {!sameLabMethod && (
              <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <span>
                  Farklı laboratuvarlar veya farklı yöntemler (ör. Jaffe vs Enzimatik veya farklı
                  immünoassay kitleri) kullanıldığında yöntemler arası <strong>sistematik bias farkı</strong> RCV
                  hesabına ek belirsizlik katar ve tek başına RCV formülü yetersiz kalabilir.
                </span>
              </div>
            )}

            <p className="text-[11px] text-slate-500 flex items-start gap-1.5">
              <Info className="w-3.5 h-3.5 text-cyan-700 shrink-0 mt-0.5" />
              <span>{activeRcvPreset.provenance}</span>
            </p>
          </div>

          {/* Outputs & Serial SVG Chart */}
          <div className="lg:col-span-6 space-y-4">
            {rcvResult ? (
              <>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-center">
                  <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                    <span className="text-[10px] text-slate-500 font-bold uppercase block">
                      Gözlenen Değişim
                    </span>
                    <span
                      className={`text-lg font-extrabold font-mono ${
                        rcvResult.percentChange > 0
                          ? 'text-rose-700'
                          : rcvResult.percentChange < 0
                          ? 'text-cyan-700'
                          : 'text-slate-900'
                      }`}
                    >
                      {rcvResult.percentChange >= 0 ? '+' : ''}
                      {rcvResult.percentChange}%
                    </span>
                    <span className="text-[10px] text-slate-500 block font-mono">
                      ({rcvResult.absoluteChange >= 0 ? '+' : ''}
                      {rcvResult.absoluteChange} {unitLabel})
                    </span>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                    <span className="text-[10px] text-slate-500 font-bold uppercase block">
                      Simetrik RCV (±%{confidence})
                    </span>
                    <span className="text-lg font-extrabold font-mono text-slate-900">
                      ±{rcvResult.symmetricRcvPercent}%
                    </span>
                    <span className="text-[10px] text-slate-500 block">Klasik model</span>
                  </div>

                  <div className="col-span-2 sm:col-span-1 p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                    <span className="text-[10px] text-slate-500 font-bold uppercase block">
                      Log-Normal RCV
                    </span>
                    <span className="text-xs font-extrabold font-mono text-slate-900 block mt-1">
                      {rcvResult.logNormalLowerPercent}% / +{rcvResult.logNormalUpperPercent}%
                    </span>
                    <span className="text-[10px] text-slate-500 block">Asimetrik aralık</span>
                  </div>
                </div>

                {/* SVG Timeline */}
                {svgPoints && (
                  <div className="bg-slate-950 rounded-2xl p-4 border border-slate-800 text-white space-y-2">
                    <div className="flex items-center justify-between text-[11px] font-mono text-cyan-300">
                      <span>Seri Değişim Grafiği &amp; Beklenen Varyasyon Bandı</span>
                      <span>
                        [{svgPoints.lowerBound.toFixed(2)} – {svgPoints.upperBound.toFixed(2)} {unitLabel}]
                      </span>
                    </div>
                    <svg viewBox="0 0 420 190" className="w-full h-44" role="img" aria-label="Seri Sonuç RCV Grafiği">
                      {/* Expected RCV Band */}
                      <rect
                        x={60}
                        y={Math.min(svgPoints.yUpper, svgPoints.yLower)}
                        width={300}
                        height={Math.max(4, Math.abs(svgPoints.yLower - svgPoints.yUpper))}
                        fill="#06b6d4"
                        opacity={0.14}
                      />
                      <line
                        x1={60}
                        y1={svgPoints.yUpper}
                        x2={360}
                        y2={svgPoints.yUpper}
                        stroke="#22d3ee"
                        strokeDasharray="4 4"
                        strokeWidth={1}
                      />
                      <line
                        x1={60}
                        y1={svgPoints.yLower}
                        x2={360}
                        y2={svgPoints.yLower}
                        stroke="#22d3ee"
                        strokeDasharray="4 4"
                        strokeWidth={1}
                      />

                      {/* Connecting segment */}
                      <line
                        x1={105}
                        y1={svgPoints.yPrev}
                        x2={315}
                        y2={svgPoints.yCurr}
                        stroke={rcvResult.exceedsLogNormalRcv ? '#fb7185' : '#34d399'}
                        strokeWidth={3}
                      />

                      <circle cx={105} cy={svgPoints.yPrev} r={6} fill="#38bdf8" stroke="#fff" strokeWidth={2} />
                      <circle
                        cx={315}
                        cy={svgPoints.yCurr}
                        r={6}
                        fill={rcvResult.exceedsLogNormalRcv ? '#f43f5e' : '#10b981'}
                        stroke="#fff"
                        strokeWidth={2}
                      />

                      <text x={105} y={svgPoints.yPrev - 12} textAnchor="middle" fill="#e2e8f0" fontSize="11" fontFamily="monospace">
                        {prevNum} {unitLabel}
                      </text>
                      <text x={315} y={svgPoints.yCurr - 12} textAnchor="middle" fill="#e2e8f0" fontSize="11" fontFamily="monospace">
                        {currNum} {unitLabel}
                      </text>
                      <text x={105} y={184} textAnchor="middle" fill="#94a3b8" fontSize="10">
                        {prevDate || 'Önceki'}
                      </text>
                      <text x={315} y={184} textAnchor="middle" fill="#94a3b8" fontSize="10">
                        {currDate || 'Güncel'}
                      </text>
                    </svg>
                  </div>
                )}

                {/* Interpretation Card */}
                <div
                  className={`p-4 rounded-2xl border text-xs leading-relaxed ${
                    rcvResult.exceedsLogNormalRcv
                      ? 'bg-rose-50 border-rose-200 text-rose-950'
                      : 'bg-emerald-50 border-emerald-200 text-emerald-950'
                  }`}
                >
                  <strong className="block mb-1">
                    {rcvResult.exceedsLogNormalRcv
                      ? `Beklenen Varyasyon Sınırı Aşıldı (Log-Normal RCV Dışında)`
                      : `Beklenen Biyolojik + Analitik Varyasyon İçinde`}
                  </strong>
                  {rcvResult.exceedsLogNormalRcv ? (
                    <span>
                      İki ölçüm arasındaki <strong>{rcvResult.percentChange}%</strong> değişim,{' '}
                      %{confidence} güven düzeyinde rastgele analitik ve biyolojik oynaklıkla
                      beklenen sınırı ({rcvResult.logNormalLowerPercent}% / +
                      {rcvResult.logNormalUpperPercent}%) aşmaktadır. Hekiminiz bu farkı pre-analitik
                      hazırlık farkları, yeni ilaç/diyet veya gerçek klinik değişim açısından
                      değerlendirecektir.
                    </span>
                  ) : (
                    <span>
                      İki ölçüm arasındaki <strong>{rcvResult.percentChange}%</strong> fark, tamamen
                      normal laboratuvar ölçüm belirsizliği (CVa) ve kişinin günlük doğal biyolojik
                      ritmi (CVi) içinde açıklanabilir. Tek başına kötüleşme veya iyileşme kanıtı
                      olarak yorumlanmamalıdır.
                    </span>
                  )}
                </div>
              </>
            ) : (
              <div className="p-5 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-900">
                RCV hesaplaması için lütfen pozitif önceki ve güncel değerler ile negatif olmayan CVi/CVa
                yüzdeleri giriniz.
              </div>
            )}
          </div>
        </div>
      </section>

      {/* SECTION 2: QUALITATIVE PRE-ANALYTICAL & BIOLOGICAL FACTORS */}
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-4 bg-white rounded-3xl p-4 border border-slate-200 shadow-xs space-y-2">
          <div className="px-2 pb-2 border-b border-slate-100">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Sık Karşılaşılan Dalgalanma Örnekleri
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

        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-md p-6 sm:p-8 space-y-6">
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

            <div className="space-y-3">
              {filteredFactors.map((factor) => (
                <div
                  key={factor.id}
                  className="p-5 rounded-2xl bg-slate-50 border border-slate-200 hover:border-amber-300 transition-all space-y-2 text-xs"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <div className="flex items-center gap-2 flex-wrap">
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

            <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200 flex items-start gap-3 text-xs text-amber-950">
              <ShieldCheck className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold block text-amber-900">
                  Dr. Behçet Kemal Sönmez'den Değerlendirme İlkesi:
                </span>
                <p className="leading-relaxed text-amber-900/90">
                  Beklenmedik bir tahlil sonucuyla karşılaşıldığında hekim önce numune bütünlüğü,
                  pre-analitik hazırlık ve biyolojik varyasyonu gözden geçirir; gerekirse standardize
                  koşullarda tekrarla doğrular.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 3: PRESERVED LAB VALUE EXPLORER */}
      <section className="space-y-3">
        <div className="flex items-center gap-2 text-xs font-bold text-slate-600 uppercase tracking-wider px-1">
          <Activity className="w-4 h-4 text-cyan-700" />
          <span>İnteraktif Referans Aralığı ve Değer Simülatörü</span>
        </div>
        <LabValueExplorer />
      </section>

      {/* Scientific Governance Footer */}
      <ModuleGovernancePanel
        scientificBasis="Biyolojik varyasyon veritabanı (EFLM), simetrik RCV (√2·Z·√(CVa²+CVi²)) ve log-normal asimetrik RCV hesaplamaları ile IFCC pre-analitik numune kalitesi ilkeleri."
        assumptions={[
          'RCV modeli, hastanın biyolojik olarak kararlı (steady-state) durumda olduğu ardışık iki ölçüm için geçerlidir.',
          'İki ölçümün aynı birimde, aynı yöntemle ve ihmal edilebilir yöntem-ler arası bias ile yapıldığı varsayılır.',
          'Simetrik formül küçük CV değerlerinde pratiktir; yüksek CVi olan analitlerde log-normal formül daha uygundur.',
        ]}
        limitations={[
          'Akut miyokard infarktüsü, sepsis, akut böbrek hasarı veya hızlı ilaç titrasyonu gibi dinamik durumlarda RCV karar verdirici değildir.',
          'Klinik karar için yalnızca RCV değil mutlak değer, karar limitleri ve semptomlar birlikte değerlendirilmelidir.',
        ]}
        referenceIds={['eflm-bv', 'ifcc-preanalytical', 'adlm-interferences']}
        reviewedAt="2026-12-16"
      />
    </div>
  );
};
