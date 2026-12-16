import React, { useState } from 'react';
import {
  Activity,
  AlertCircle,
  ArrowRight,
  Brain,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Droplet,
  Flame,
  FlaskConical,
  Heart,
  HelpCircle,
  Info,
  Layers,
  Microscope,
  Pill,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Zap,
} from 'lucide-react';

interface ClinicalPanel {
  id: string;
  name: string;
  shortName: string;
  icon: React.ReactNode;
  categoryBadge: string;
  testsIncluded: string[];
  whyRequestedTogether: string;
  clinicalThinkingExample: string;
  keyRule: string;
}

const CLINICAL_PANELS: ClinicalPanel[] = [
  {
    id: 'bobrek',
    name: 'Böbrek Fonksiyon Paneli',
    shortName: 'Böbrek Paneli',
    icon: <Droplet className="w-5 h-5 text-cyan-600" />,
    categoryBadge: 'Azot & Süzme',
    testsIncluded: ['Serum Kreatinin', 'eGFR (Süzme Hızı)', 'Üre / BUN', 'Ürik Asit', 'İdrar Albümin / Kreatinin'],
    whyRequestedTogether:
      'Kreatinin kas kütlesine bağlı üretilirken, üre dehidrasyon (susuzluk) ve protein alımından etkilenir. Hekim, BUN/Kreatinin oranına bakarak yetmezliğin böbreğin kendisinden mi (renal) yoksa susuzluk/kalp yetmezliği kaynaklı kan akımı azlığından mı (prerenal) olduğunu anlar. eGFR ise böbreğin gerçek süzme yüzdesini verir.',
    clinicalThinkingExample:
      'Vaka: Bir hastada kreatinin 1.3 mg/dL ve üre 75 mg/dL çıkmışsa, BUN/Kreatinin oranı >20 olduğundan hekim hastanın susuz kaldığını (dehidrasyon) anlar; hastaya serum veya bol su verildikten sonra değerler normale döner.',
    keyRule: 'Kreatinin tek başına organ fonksiyonunu göstermez; yaş, cinsiyet ve boyla kombine edilen eGFR hesaplaması şarttır.',
  },
  {
    id: 'karaciger',
    name: 'Karaciğer & Safra Yolları Paneli',
    shortName: 'Karaciğer Paneli',
    icon: <Activity className="w-5 h-5 text-emerald-600" />,
    categoryBadge: 'Hepatobiliyer',
    testsIncluded: ['ALT', 'AST', 'GGT', 'ALP', 'Total & Direkt Bilirubin', 'Serum Albümini'],
    whyRequestedTogether:
      'Karaciğer çok odacıklı bir fabrikadır: ALT ve AST hepatosit hücre hasarını (hepatit/yağlanma) gösterir; GGT ve ALP safra kanallarındaki staz ve tıkanıklığı (taş/tümör) gösterir; Albümin ve Bilirubin ise karaciğerin sentez ve temizleme gücünü yansıtır. Biri normalken diğeri yüksekse hasarın yeri netleşir.',
    clinicalThinkingExample:
      'Vaka: ALP yüksek ama GGT normalse sorun karaciğerde değil kemiktedir (kemik kırığı/Paget). Ancak hem ALP hem GGT yüksekse sorun kesinlikle safra yollarındadır.',
    keyRule: 'AST/ALT oranı (De Ritis): >2 ise alkolik karaciğer hasarı veya siroz; <1 ise viral hepatit veya basit yağlanma ön plandadır.',
  },
  {
    id: 'lipid',
    name: 'Lipid (Kolesterol) Paneli',
    shortName: 'Lipid Paneli',
    icon: <Heart className="w-5 h-5 text-rose-600" />,
    categoryBadge: 'Kardiyovasküler Risk',
    testsIncluded: ['Total Kolesterol', 'LDL Kolesterol', 'HDL Kolesterol', 'Trigliserid', 'Non-HDL Kolesterol'],
    whyRequestedTogether:
      'Damar tıkanıklığı riskini tek başına total kolesterole bakarak anlamak imkansızdır. Damar duvarına kolesterol taşıyan zararlı partiküller (LDL ve Trigliserid zengin kalıntılar) ile damarı temizleyen koruyucu HDL arasındaki denge kardiyovasküler riskin gerçek anahtarıdır.',
    clinicalThinkingExample:
      'Vaka: Total kolesterolü 210 mg/dL olan iki kişiden birinde HDL 75 mg/dL ise damar riski çok düşüktür; diğerinde HDL 30 ve Trigliserid 300 ise yüksek kalp krizi riski vardır.',
    keyRule: 'Trigliserid 400 mg/dL’yi aştığında standart Friedewald LDL hesaplama formülü bozulur ve direkt LDL ölçümü gerekir.',
  },
  {
    id: 'elektrolit',
    name: 'Elektrolit & Asit-Baz Paneli',
    shortName: 'Elektrolit Paneli',
    icon: <Zap className="w-5 h-5 text-blue-600" />,
    categoryBadge: 'Hücre Sıvı Dengesi',
    testsIncluded: ['Sodyum (Na+)', 'Potasyum (K+)', 'Klor (Cl-)', 'Bikarbonat (HCO3-)', 'Anyon Açığı'],
    whyRequestedTogether:
      'Vücudun ozmotik basıncını sodyum, hücre zarının elektriksel potansiyeli ve kalp ritmini potasyum, asit-baz dengesini ise bikarbonat ve anyon açığı yönetir. Bir elektrolit bozulduğunda böbrekler diğerini dengelemek için tutar veya atar.',
    clinicalThinkingExample:
      'Vaka: Ağır ishal veya diyabetik ketoasidozda Anyon Açığı [Na - (Cl + HCO3)] hesaplanarak metabolik asidozun kaynağı dakikalar içinde tespit edilir.',
    keyRule: 'Potasyumdaki 0.5 mEq/L’lik ufak bir sapma bile ölümcül kalp aritmilerine yol açabileceğinden acil panik değer uyarısı verilir.',
  },
  {
    id: 'kardiyak',
    name: 'Kardiyak Acil & Pompa Paneli',
    shortName: 'Kardiyak Panel',
    icon: <Heart className="w-5 h-5 text-red-600" />,
    categoryBadge: 'Miyokard Hasarı',
    testsIncluded: ['hs-Troponin (I veya T)', 'NT-proBNP / BNP', 'CK-MB', 'Miyoglobin'],
    whyRequestedTogether:
      'Göğüs ağrısı ve nefes darlığı ile gelen hastada hs-Troponin kalp kası hücresinin ölüp ölmediğini (enfarktüs) gösterir; NT-proBNP ise kalbin pompa odacıklarının aşırı basınç altında gerilip gerilmediğini (kalp yetmezliği) gösterir.',
    clinicalThinkingExample:
      'Vaka: 0. saat ve 1. saatte alınan hs-Troponin değerlerinde anlamlı bir delta (artış) saptanırsa, EKG normal olsa bile "Non-ST elevasyonlu miyokard enfarktüsü" tanısı kesinleşir.',
    keyRule: 'Troponin sadece kalp krizinde değil, ağır akciğer embolisinde veya böbrek klerensinin azaldığı ileri böbrek yetmezliğinde de yükselebilir.',
  },
  {
    id: 'demir',
    name: 'Demir & Anemi Paneli',
    shortName: 'Demir Paneli',
    icon: <FlaskConical className="w-5 h-5 text-amber-700" />,
    categoryBadge: 'Hematopoez',
    testsIncluded: ['Serum Demiri', 'Total Demir Bağlama Kapasitesi (TDBK)', 'Transferrin Saturasyonu', 'Serum Ferritini'],
    whyRequestedTogether:
      'Serum demiri son 24 saatte yenen bir porsiyon etle bile fırlayabilir; anemi tanısında tek başına anlamsızdır. Ferritin kemik iliği ve karaciğerdeki toplam depo rezervini, TDBK ise kandaki taşıyıcı proteinlerin açlığını gösterir.',
    clinicalThinkingExample:
      'Vaka: Serum demiri düşük, TDBK yüksek ve Transferrin saturasyonu <%15 ise klasik Demir Eksikliği Anemisidir. Ancak hem demir düşük hem TDBK düşük ve ferritin yüksekse Kronik Hastalık Anemisidir.',
    keyRule: 'Ferritin bir akut faz reaktanıdır; vücutta grip, romatizma veya enfeksiyon varsa demir depoları boş olsa dahi sahte yüksek çıkabilir.',
  },
  {
    id: 'inflamasyon',
    name: 'İnflamasyon & Akut Faz Paneli',
    shortName: 'İnflamasyon Paneli',
    icon: <Flame className="w-5 h-5 text-orange-600" />,
    categoryBadge: 'Bağışıklık & Enfeksiyon',
    testsIncluded: ['C-Reaktif Protein (CRP)', 'Eritrosit Sedimentasyon Hızı (ESH)', 'Prokalsitonin', 'Serum Ferritini', 'Fibrinojen'],
    whyRequestedTogether:
      'CRP enfeksiyonun 6-8. saatinde hızla yükselip iyileşmeyle hızla düşen "hızlı alarm"dır. Sedimentasyon ise antikor ve fibrinojenle ilişkili olup geç yükselir ve haftalarca yüksek kalır. Prokalsitonin ise özellikle bakteriyel enfeksiyonu virüslerden ayırır.',
    clinicalThinkingExample:
      'Vaka: Ateşli bir hastada Prokalsitonin yüksekse hekim antibiyotik başlar; Prokalsitonin normal ama CRP hafif yüksekse viral enfeksiyon düşünülerek gereksiz antibiyotik engellenir.',
    keyRule: 'Yüksek duyarlıklı hs-CRP, enfeksiyon için değil damar içi düşük dereceli iltihabı ve kalp krizi riskini ölçmek için <1, 1-3, >3 mg/L aralıklarında kullanılır.',
  },
  {
    id: 'tiroid',
    name: 'Tiroid Fonksiyon Paneli',
    shortName: 'Tiroid Paneli',
    icon: <Zap className="w-5 h-5 text-purple-600" />,
    categoryBadge: 'Endokrin Regülasyon',
    testsIncluded: ['TSH', 'Serbest T4 (sT4)', 'Serbest T3 (sT3)', 'Anti-TPO', 'Anti-Tiroglobulin'],
    whyRequestedTogether:
      'Hipofiz bezi (TSH) ile tiroid bezi (sT4/sT3) arasında ters orantılı bir negatif geri bildirim döngüsü vardır. Tiroid az hormon salgılarsa hipofiz bağırarak TSH’yı artırır. Otoantikorlar ise hasarın nedenini (Hashimoto tiroiditi) belgeler.',
    clinicalThinkingExample:
      'Vaka: TSH 7.2 mIU/L (yüksek) fakat sT4 normal sınırlardaysa bu "Subklinik Hipotiroidi"dir; hastanın şikayetlerine ve Anti-TPO pozitifliğine göre ilaç kararı verilir.',
    keyRule: 'Saç veya tırnak için kullanılan yüksek doz Biyotin takviyesi kanda analizörü şaşırtarak sahte hipertiroidi (düşük TSH, yüksek sT4) tablosu yaratır.',
  },
  {
    id: 'kemik-mineral',
    name: 'Kemik & Mineral Metabolizma Paneli',
    shortName: 'Kemik Paneli',
    icon: <Layers className="w-5 h-5 text-teal-600" />,
    categoryBadge: 'Mineral Homeostazı',
    testsIncluded: ['Total Kalsiyum', 'İnorganik Fosfor (P)', '25-OH D Vitamini', 'Parathormon (PTH)', 'Alkalen Fosfataz (ALP)'],
    whyRequestedTogether:
      'Kalsiyum ve fosfor kandaki bir terazi gibidir; kalsiyum artınca genelde fosfor düşer. Bu dengeyi bağırsaktan emilimi artıran D Vitamini ile kemikten kana kalsiyum çeken Parathormon (PTH) yönetir. ALP ise yeni kemik yapım hızını gösterir.',
    clinicalThinkingExample:
      'Vaka: Kalsiyum 11.2 mg/dL (yüksek) ve PTH 110 pg/mL (yüksek) ise paratiroid adenomuna bağlı Primer Hiperparatiroidizm tanısı konur; cerrahiyle tedavi edilir.',
    keyRule: 'Kalsiyum kanda albümin proteinine bağlanarak taşınır; albümin düşükse "Düzeltilmiş Kalsiyum = Ölçülen Ca + 0.8 * (4 - Albümin)" formülü uygulanmalıdır.',
  },
  {
    id: 'diyabet',
    name: 'Diyabet & Glisemik Metabolizma Paneli',
    shortName: 'Glisemik Panel',
    icon: <Sparkles className="w-5 h-5 text-amber-600" />,
    categoryBadge: 'Karbonhidrat Dengesi',
    testsIncluded: ['Açlık Kan Glukozu', 'Hemoglobin A1c (HbA1c)', 'Açlık İnsülini', 'HOMA-IR Skoru', 'C-Peptid'],
    whyRequestedTogether:
      'Glukoz anlık kan şekerini, HbA1c son 3 aylık hafızayı, İnsülin ve HOMA-IR şekeri hücreye sokmak için pankreasın ne kadar direndiğini, C-peptid ise pankreasın kendi insülin üretme rezervini gösterir.',
    clinicalThinkingExample:
      'Vaka: Açlık glukozu 92 mg/dL (normal) olan bir kişide açlık insülini 22 µIU/mL ise HOMA-IR 5.0 çıkar. Hasta henüz diyabet olmamıştır ama şiddetli insülin direnci vardır ve önlem alınmazsa diyabete girecektir.',
    keyRule: 'Diyabet tanısı tek bir testle konmaz; en az iki farklı günde açlık glukozunun ≥126 mg/dL veya HbA1c’nin ≥%6.5 çıkması şarttır.',
  },
  {
    id: 'idrar',
    name: 'Tam İdrar & Sediment Biyokimyası Paneli',
    shortName: 'İdrar Paneli',
    icon: <FlaskConical className="w-5 h-5 text-indigo-600" />,
    categoryBadge: 'Üriner Biyomarker',
    testsIncluded: ['İdrar Dansitesi', 'İdrar pH', 'Protein / Albümin', 'Glukoz & Keton', 'Lökosit Esteraz & Nitrit', 'Mikroskopik Sediment'],
    whyRequestedTogether:
      'İdrar çubuk (strip) reaksiyonu kimyasal analiti verirken, mikroskopi hücreleri ve kristalleri gösterir. Lökosit esteraz ve nitritin ikisinin birden pozitif olması bakteriyel üriner enfeksiyonun kanıtıdır.',
    clinicalThinkingExample:
      'Vaka: İdrarda protein pozitif çıktığında bunun geçici (ateş, ağır egzersiz) mi yoksa kalıcı glomerül hasarı mı olduğunu anlamak için 24 saatlik idrar veya spot İdrar Albümin/Kreatinin Oranı istenir.',
    keyRule: 'İdrar numunesi sabah ilk veya orta idrardan alınmalı, genital temizlik yapılmalı ve laboratuvara en geç 1 saat içinde ulaştırılmalıdır.',
  },
];

export const TabPanelLogic: React.FC = () => {
  const [selectedPanelId, setSelectedPanelId] = useState<string>('bobrek');

  const activePanel =
    CLINICAL_PANELS.find((p) => p.id === selectedPanelId) || CLINICAL_PANELS[0];

  return (
    <div className="space-y-8">
      {/* Hero Header */}
      <section className="chem-hero text-white rounded-3xl p-6 sm:p-10 shadow-xl border border-cyan-500/20 relative overflow-hidden">
        <div className="relative z-10 max-w-3xl space-y-3.5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/15 text-cyan-200 border border-cyan-400/30 text-xs font-semibold">
            <FlaskConical className="w-3.5 h-3.5 text-cyan-300" />
            <span>Klinik Değerlendirme Mantığı</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Panel Mantığı: <span className="text-cyan-300">Testler Neden Birlikte İstenir?</span>
          </h1>

          <p className="text-slate-200 text-xs sm:text-sm sm:leading-relaxed">
            Hekimler tahlil isterken tek bir satıra değil, aynı organın farklı yönlerini gösteren{' '}
            <strong className="text-white">panellere</strong> bakarlar. Bir testin tek başına eksik
            kaldığı yerde yanındaki diğer testler tabloyu netleştirir.
          </p>
        </div>
      </section>

      {/* Main Grid: Panel List on Left, Deep Analysis on Right */}
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Left 11 Panels Navigator */}
        <div className="lg:col-span-4 bg-white rounded-3xl p-4 border border-slate-200 shadow-xs space-y-2 max-h-[860px] overflow-y-auto">
          <div className="flex items-center justify-between px-2 pb-2 border-b border-slate-100">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Klinik Paneller (11 Panel)
            </span>
            <span className="text-[11px] text-blue-600 font-medium">Paneli seçin</span>
          </div>

          <div className="space-y-1.5">
            {CLINICAL_PANELS.map((panel) => {
              const isSelected = panel.id === selectedPanelId;
              return (
                <button
                  key={panel.id}
                  onClick={() => setSelectedPanelId(panel.id)}
                  className={`w-full p-3 rounded-2xl text-left transition-all border flex items-center justify-between ${
                    isSelected
                      ? 'bg-blue-50/90 border-blue-400 shadow-xs'
                      : 'bg-slate-50 hover:bg-slate-100 border-slate-200'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="p-2 rounded-xl bg-white border border-slate-200 shrink-0">
                      {panel.icon}
                    </div>
                    <div className="truncate">
                      <span className="font-extrabold text-xs text-slate-900 block truncate">
                        {panel.name}
                      </span>
                      <span className="text-[10px] text-slate-500 font-medium">
                        {panel.testsIncluded.length} Parametre • {panel.categoryBadge}
                      </span>
                    </div>
                  </div>
                  <span
                    className={`text-xs transition-transform ${
                      isSelected ? 'text-blue-600 font-bold translate-x-1' : 'text-slate-300'
                    }`}
                  >
                    →
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Panel Clinical Details */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-md p-6 sm:p-8 space-y-6">
            {/* Top Identity */}
            <div className="border-b border-slate-100 pb-4 space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-md bg-blue-50 text-blue-800 border border-blue-200">
                  {activePanel.categoryBadge}
                </span>
                <span className="text-xs font-semibold text-slate-500">
                  Klinik Yorumlama Kılavuzu
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 flex items-center gap-3">
                <span className="p-2.5 rounded-2xl bg-slate-100">{activePanel.icon}</span>
                <span>{activePanel.name}</span>
              </h2>
            </div>

            {/* Included Tests Chips */}
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">
                Bu Panelde Birlikte Değerlendirilen Parametreler:
              </span>
              <div className="flex flex-wrap gap-2">
                {activePanel.testsIncluded.map((tName, i) => (
                  <span
                    key={i}
                    className="px-3 py-1.5 rounded-xl bg-slate-100 border border-slate-200 text-slate-800 text-xs font-bold flex items-center gap-1.5"
                  >
                    <FlaskConical className="w-3.5 h-3.5 text-blue-600" />
                    <span>{tName}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Why Requested Together */}
            <div className="p-5 rounded-2xl bg-blue-50/70 border border-blue-200 space-y-2">
              <div className="flex items-center gap-2 text-blue-950 font-bold text-sm">
                <Stethoscope className="w-4 h-4 text-blue-600" />
                <span>Bu Testler Neden Mutlaka Birlikte İstenir?</span>
              </div>
              <p className="text-xs sm:text-sm text-blue-900 leading-relaxed font-medium">
                {activePanel.whyRequestedTogether}
              </p>
            </div>

            {/* Clinical Thinking / Real-life Case */}
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
                <Brain className="w-4 h-4 text-purple-600" />
                <span>Hekimin Klinik Düşünce Süreci (Örnek Vaka):</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed italic bg-white p-3.5 rounded-xl border border-slate-200">
                "{activePanel.clinicalThinkingExample}"
              </p>
            </div>

            {/* Key Golden Rule */}
            <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200 flex items-start gap-3 text-xs text-amber-950">
              <ShieldCheck className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold block text-amber-900">Altın Klinik Kural:</span>
                <p className="leading-relaxed text-amber-900/90">{activePanel.keyRule}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
