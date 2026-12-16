import React, { useState } from 'react';
import {
  Activity,
  ArrowRight,
  Bone,
  CheckCircle2,
  ChevronRight,
  Clock,
  Droplet,
  Eye,
  Flame,
  FlaskConical,
  Heart,
  Info,
  Layers,
  Microscope,
  RotateCcw,
  Shield,
  ShieldCheck,
  Sparkles,
  Zap,
} from 'lucide-react';

interface OrganInfo {
  id: string;
  name: string;
  latinName: string;
  icon: React.ReactNode;
  color: string;
  bgLight: string;
  borderLight: string;
  roleSummary: string;
  tests: Array<{
    name: string;
    code: string;
    description: string;
    normalSample: string;
    clinicalAlert: string;
  }>;
  doctorTip: string;
  position: { top: string; left: string }; // Position on human body map
}

const ORGANS: OrganInfo[] = [
  {
    id: 'tiroid',
    name: 'Tiroid Bezi',
    latinName: 'Glandula Thyroidea',
    icon: <Zap className="w-5 h-5 text-amber-500" />,
    color: 'from-amber-500 to-orange-500',
    bgLight: 'bg-amber-50',
    borderLight: 'border-amber-200',
    roleSummary:
      'Boynun ön kısmında kelebek şeklinde yerleşmiş, vücudun bazal metabolizma hızını, kalp ritmini, vücut ısısını ve enerji tüketimini yöneten orkestra şefidir.',
    doctorTip:
      'Tiroid fonksiyonunun en duyarlı ilk tarama testi TSH’dır. TSH normal sınırlardaysa genelde tiroid hormon üretimi dengededir.',
    position: { top: '16%', left: '50%' },
    tests: [
      {
        name: 'Tiroid Stimüle Edici Hormon',
        code: 'TSH',
        description: 'Hipofiz bezinden salınarak tiroidi uyaran ana kontrol hormonudur.',
        normalSample: '0.4 - 4.0 mIU/L',
        clinicalAlert: 'Yüksekliği hipotiroidi (yavaş çalışan tiroid); düşüklüğü hipertiroidi göstergesidir.',
      },
      {
        name: 'Serbest Tiroksin',
        code: 'sT4',
        description: 'Kandaki biyolojik olarak aktif tiroid hormonudur.',
        normalSample: '0.8 - 1.8 ng/dL',
        clinicalAlert: 'TSH ile birlikte hipotiroidi/hipertiroidi derecesini belirler.',
      },
      {
        name: 'Serbest Triiyodotironin',
        code: 'sT3',
        description: 'T4’ün dokularda dönüşmesiyle oluşan en güçlü aktif formdur.',
        normalSample: '2.3 - 4.2 pg/mL',
        clinicalAlert: 'Özellikle T3 toksikozu veya hipertiroidi takibinde kritiktir.',
      },
      {
        name: 'Anti-TPO (Tiroid Peroksidaz Antikoru)',
        code: 'Anti-TPO',
        description: 'Bağışıklık sisteminin tiroid dokusuna saldırdığını gösteren otoantikor.',
        normalSample: '< 35 IU/mL',
        clinicalAlert: 'Hashimoto tiroiditi tanısının en önemli belirtecidir.',
      },
    ],
  },
  {
    id: 'kalp',
    name: 'Kalp ve Dolaşım Sistemi',
    latinName: 'Cor & Circulatio',
    icon: <Heart className="w-5 h-5 text-rose-500" />,
    color: 'from-rose-500 to-red-600',
    bgLight: 'bg-rose-50',
    borderLight: 'border-rose-200',
    roleSummary:
      'Günde yaklaşık 100.000 kez kasılarak 7.500 litre kanı tüm organlara pompalayan hayati motordur. Hücresel hasarında dakikalar içinde kilit enzimler kana salınır.',
    doctorTip:
      'Göğüs ağrısıyla acile başvuran hastada hs-Troponin seviyesindeki saatlik artış trendi kalp krizi tanısını dakikalar içinde koydurur.',
    position: { top: '30%', left: '54%' },
    tests: [
      {
        name: 'Yüksek Duyarlıklı Troponin',
        code: 'hs-cTnI / hs-cTnT',
        description: 'Kalp kası hücresi ölümünün (miyokard nekrozu) altın standart belirtecidir.',
        normalSample: '< 14 ng/L (Üreticiye göre değişir)',
        clinicalAlert: 'Akut koroner sendrom ve kalp krizinin acil teşhisinde hayati önem taşır.',
      },
      {
        name: 'NT-proBNP / BNP',
        code: 'NT-proBNP',
        description: 'Kalp odacıkları aşırı gerildiğinde ve basınç arttığında salınan natriüretik peptiddir.',
        normalSample: '< 125 - 300 pg/mL (Yaşa göre)',
        clinicalAlert: 'Kalp yetersizliğinin erken tanısı ve nefes darlığının akciğer/kalp ayrımında kullanılır.',
      },
      {
        name: 'Kreatin Kinaz MB Fraksiyonu',
        code: 'CK-MB',
        description: 'Miyokard dokusuna özgüllüğü yüksek enzim fraksiyonudur.',
        normalSample: '< 25 U/L veya CK’nın <%5’i',
        clinicalAlert: 'Tekrarlayan (erken nüks) enfarktüslerin tespitinde yol gösterir.',
      },
      {
        name: 'LDL Kolesterol ("Kötü Kolesterol")',
        code: 'LDL',
        description: 'Damar duvarında birikerek aterom plağı ve damar sertliği oluşturan partikül.',
        normalSample: '< 100 - 115 mg/dL',
        clinicalAlert: 'Yüksekliği koroner arter hastalığı ve felç riskini artırır.',
      },
    ],
  },
  {
    id: 'karaciger',
    name: 'Karaciğer ve Safra Yolları',
    latinName: 'Hepar & Viae Biliares',
    icon: <Shield className="w-5 h-5 text-emerald-600" />,
    color: 'from-emerald-500 to-teal-600',
    bgLight: 'bg-emerald-50',
    borderLight: 'border-emerald-200',
    roleSummary:
      'Vücudun en büyük iç organı ve ana kimya fabrikasıdır. İlaçları toksinsizleştirir, kan pıhtılaşma proteinlerini ve albümini üretir, safrayı salgılar.',
    doctorTip:
      'Karaciğer enzimlerinin (ALT/AST) yüksek olması tek başına siroz demek değildir; hafif yağlanma veya basit bir kas travması da değerleri artırabilir.',
    position: { top: '40%', left: '44%' },
    tests: [
      {
        name: 'Alanin Aminotransferaz',
        code: 'ALT',
        description: 'Karaciğer hücresi hasarına en özgül ve hassas sitoplazmik enzimdir.',
        normalSample: '< 35 - 45 U/L',
        clinicalAlert: 'Yağlanma, viral hepatitler ve toksik ilaç hasarında hızla kana sızar.',
      },
      {
        name: 'Aspartat Aminotransferaz',
        code: 'AST',
        description: 'Karaciğer, kalp ve iskelet kasında bulunan mitokondriyal ve sitozolik enzim.',
        normalSample: '< 35 - 40 U/L',
        clinicalAlert: 'AST/ALT oranı (De Ritis) alkole bağlı hasar ile basit yağlanmayı ayırır.',
      },
      {
        name: 'Gama-Glutamil Transferaz',
        code: 'GGT',
        description: 'Safra kanalı epitelinde bulunan ve safra stazına olağanüstü duyarlı enzim.',
        normalSample: '< 36 U/L (Kadın) / < 61 U/L (Erkek)',
        clinicalAlert: 'Safra taşı tıkanıklığı, alkol kullanımı ve karaciğer yağlanmasında yükselir.',
      },
      {
        name: 'Alkalen Fosfataz',
        code: 'ALP',
        description: 'Safra yolları epiteli ve kemik yapım hücreleri (osteoblastlar) tarafından üretilir.',
        normalSample: '35 - 130 U/L',
        clinicalAlert: 'Safra yolu tıkanıklıklarında ve kemik hastalıklarında belirgin artar.',
      },
      {
        name: 'Total & Direkt Bilirubin',
        code: 'T. & D. Bilirubin',
        description: 'Hemoglobinin parçalanma ürünü sarı pigment; safrayla atılır.',
        normalSample: 'Total < 1.2 mg/dL | Direkt < 0.3 mg/dL',
        clinicalAlert: 'Kanda birikmesi ciltte ve göz aklarında sarılığa (ikter) yol açar.',
      },
      {
        name: 'Albümin',
        code: 'Albümin',
        description: 'Karaciğerde üretilen ve kanın damar içinde tutulmasını sağlayan ana protein.',
        normalSample: '3.5 - 5.2 g/dL',
        clinicalAlert: 'Düşüklüğü kronik karaciğer yetmezliği veya böbrekten protein kaçağını gösterir.',
      },
    ],
  },
  {
    id: 'bobrek',
    name: 'Böbrekler ve Boşaltım',
    latinName: 'Renes & Systema Urinarium',
    icon: <Droplet className="w-5 h-5 text-blue-600" />,
    color: 'from-blue-500 to-indigo-600',
    bgLight: 'bg-blue-50',
    borderLight: 'border-blue-200',
    roleSummary:
      'Günde yaklaşık 180 litre kanı süzerek zararlı azotlu atıkları (üre, kreatinin) temizleyen, su-tuz-elektrolit dengesini ve kan basıncını düzenleyen filtrelerdir.',
    doctorTip:
      'Böbrek fonksiyonunu değerlendirirken tek başına kreatinine değil, yaş ve cinsiyete göre hesaplanan eGFR (Glomerüler Süzme Hızı) değerine bakılmalıdır.',
    position: { top: '50%', left: '50%' },
    tests: [
      {
        name: 'Serum Kreatinin',
        code: 'Kreatinin',
        description: 'Kas metabolizması atığıdır; böbrek süzme kapasitesinin en temel biyomarkerıdır.',
        normalSample: '0.6 - 1.2 mg/dL',
        clinicalAlert: 'Böbrek süzme kabiliyeti azaldıkça kanda birikerek yükselir.',
      },
      {
        name: 'Tahmini Glomerüler Süzme Hızı',
        code: 'eGFR',
        description: 'Böbreğin dakikada kaç mililitre kanı temizlediğini gösteren gerçek kapasitedir.',
        normalSample: '> 90 mL/dk/1.73m²',
        clinicalAlert: '<60 mL/dk/1.73m² olması kronik böbrek hastalığı (KBH) evrelemesinde esastır.',
      },
      {
        name: 'Üre ve Kan Üre Azotu',
        code: 'Üre / BUN',
        description: 'Protein metabolizmasının karaciğerde üretilen azotlu atık maddesidir.',
        normalSample: 'Üre: 17 - 49 mg/dL | BUN: 8 - 23 mg/dL',
        clinicalAlert: 'Dehidrasyonda (susuzluk), aşırı protein tüketiminde ve böbrek yetmezliğinde artar.',
      },
      {
        name: 'İdrar Mikroalbümin / Kreatinin Oranı',
        code: 'ACR',
        description: 'Böbrek filtrelerinin delinip idrara protein kaçırıp kaçırmadığını gösteren erken test.',
        normalSample: '< 30 mg/g kreatinin',
        clinicalAlert: 'Diyabetik nefropati ve hipertansif böbrek hasarının ilk sessiz uyarısıdır.',
      },
      {
        name: 'Potasyum & Sodyum',
        code: 'K+ / Na+',
        description: 'Böbrek tübüllerinin ayarladığı hayati elektrolit dengesi.',
        normalSample: 'K: 3.5 - 5.1 mEq/L | Na: 136 - 145 mEq/L',
        clinicalAlert: 'Böbrek yetmezliğinde potasyum birikmesi ölümcül kalp ritim bozukluğu yaratabilir.',
      },
    ],
  },
  {
    id: 'kemik-mineral',
    name: 'Kemik ve Mineral Sistemi',
    latinName: 'Systema Skeletale',
    icon: <Bone className="w-5 h-5 text-teal-600" />,
    color: 'from-teal-500 to-cyan-600',
    bgLight: 'bg-teal-50',
    borderLight: 'border-teal-200',
    roleSummary:
      'Vücudun mekanik iskeletini oluşturmanın ötesinde kalsiyum, fosfor ve magnezyumun dinamik bir depo havuzudur. Kemik yıkım ve yapımı sürekli bir biyokimyasal denge içindedir.',
    doctorTip:
      'Kalsiyum kanda albümine bağlı dolaşır; kan albümininiz düşükse mutlaka "Düzeltilmiş Kalsiyum" formülü ile değerlendirilmelidir.',
    position: { top: '68%', left: '46%' },
    tests: [
      {
        name: 'Serum Kalsiyumu',
        code: 'Ca',
        description: 'Kemik sertliği, sinir iletimi ve kas kasılmasının en temel minerali.',
        normalSample: '8.8 - 10.2 mg/dL',
        clinicalAlert: 'Yüksekliği hiperparatiroidizm ve malignitelerde; düşüklüğü D vit eksikliğinde görülür.',
      },
      {
        name: '25-Hidroksi Vitamin D',
        code: '25(OH)D',
        description: 'Bağırsaktan kalsiyum emilimini sağlayan ana depo sekosteroid hormondur.',
        normalSample: '30 - 60 ng/mL',
        clinicalAlert: '<20 ng/mL kemik erimesi (osteomalazi/osteoporoz) ve kas güçsüzlüğü yapar.',
      },
      {
        name: 'Parathormon',
        code: 'PTH',
        description: 'Paratiroid bezlerinden salınarak kan kalsiyumunu kemikten çekip yükselten hormon.',
        normalSample: '15 - 65 pg/mL',
        clinicalAlert: 'Böbrek yetmezliğinde ve kalsiyum dengesizliklerinde ana regülatördür.',
      },
      {
        name: 'İnorganik Fosfor',
        code: 'P',
        description: 'Kemik hidroksiapatit kristalinde kalsiyumun zorunlu eşlikçisidir.',
        normalSample: '2.5 - 4.5 mg/dL',
        clinicalAlert: 'Böbrek yetmezliğinde kanda birikerek damar kireçlenmesi yapar.',
      },
      {
        name: 'Kemik İzoenzimi / Kemik ALP',
        code: 'ALP',
        description: 'Osteoblastların yeni kemik dokusu örerken ürettiği enzim.',
        normalSample: '35 - 130 U/L',
        clinicalAlert: 'Kemik kırığı iyileşmesinde ve Paget hastalığında belirgin yükselir.',
      },
    ],
  },
  {
    id: 'pankreas',
    name: 'Pankreas & Glisemik Metabolizma',
    latinName: 'Pancreas',
    icon: <Flame className="w-5 h-5 text-orange-600" />,
    color: 'from-orange-500 to-amber-600',
    bgLight: 'bg-orange-50',
    borderLight: 'border-orange-200',
    roleSummary:
      'Hem sindirim enzimlerini (amilaz, lipaz) onikiparmak bağırsağına salgılayan (ekzokrin), hem de insülin ve glukagon üreterek kan şekerini dengeleyen (endokrin) çift işlevli hayati bezdir.',
    doctorTip:
      'Şiddetli kuşak tarzı karın ağrısında Lipaz enziminin normalin 3 katından fazla çıkması akut pankreatit tanısını koydurur.',
    position: { top: '44%', left: '56%' },
    tests: [
      {
        name: 'Açlık Kan Şekeri (Glukoz)',
        code: 'Glukoz',
        description: 'Pankreasın insülin/glukagon dengesini yansıtan anlık kan şekeri.',
        normalSample: '70 - 100 mg/dL',
        clinicalAlert: '≥126 mg/dL tekrarlayan ölçümlerde diyabet tanısı koydurur.',
      },
      {
        name: 'Hemoglobin A1c',
        code: 'HbA1c',
        description: 'Son 3 aylık kan şekeri hafızasını gösteren altın standart parametre.',
        normalSample: '< %5.7 (Normal) | %5.7-%6.4 Pre-diyabet | ≥%6.5 Diyabet',
        clinicalAlert: 'Diyabetin uzun dönem damar hasarı riskini doğrudan öngörür.',
      },
      {
        name: 'Lipaz',
        code: 'Lipaz',
        description: 'Pankreas asinüs hücrelerinden salınan yağ sindirici enzimdir.',
        normalSample: '< 60 U/L',
        clinicalAlert: 'Akut pankreatitte amilazdan daha özgül ve daha uzun süre yüksek kalır.',
      },
      {
        name: 'Açlık İnsülini & HOMA-IR',
        code: 'İnsülin / HOMA-IR',
        description: 'Pankreasın şekeri hücreye sokmak için harcadığı efor.',
        normalSample: 'İnsülin < 10 µIU/mL | HOMA-IR < 2.5',
        clinicalAlert: 'Yüksekliği insülin direncini ve ileride gelişecek Tip 2 diyabeti haber verir.',
      },
    ],
  },
  {
    id: 'kas-iskelet',
    name: 'İskelet Kası & Travma',
    latinName: 'Musculi Sceleti',
    icon: <Activity className="w-5 h-5 text-indigo-600" />,
    color: 'from-indigo-500 to-violet-600',
    bgLight: 'bg-indigo-50',
    borderLight: 'border-indigo-200',
    roleSummary:
      'Vücut ağırlığının yaklaşık %40’ını oluşturan motor ünitedir. Ağır travma, ezilme, yoğun antrenman veya statin ilaçlarında kas enzimleri hızla kana dökülür.',
    doctorTip:
      'Ağır spor sonrası CK yüksekliği sıktır; ancak idrar rengi kola rengine dönmüşse rabdomiyoliz ve böbrek tıkanması açısından acil hekim kontrolü gerekir.',
    position: { top: '80%', left: '50%' },
    tests: [
      {
        name: 'Kreatin Kinaz Total',
        code: 'CK',
        description: 'Kas hücrelerinin enerji deposunda görev alan en zengin sitozolik enzimdir.',
        normalSample: '< 170 U/L (Kadın) / < 190 U/L (Erkek)',
        clinicalAlert: 'Ağır spor, intramüsküler enjeksiyon ve kas ezilmelerinde binlerce üniteye fırlar.',
      },
      {
        name: 'Laktat Dehidrogenaz',
        code: 'LDH',
        description: 'Hücre içi glikolizin enzimidir; doku yıkımının yaygınlığını yansıtır.',
        normalSample: '135 - 250 U/L',
        clinicalAlert: 'Kas hasarı, hemoliz ve hematolojik hastalıklarda yükselir.',
      },
      {
        name: 'Miyoglobin',
        code: 'Miyoglobin',
        description: 'Kaslarda oksijen depolayan küçük protein; yıkımda böbrek tübüllerini tıkayabilir.',
        normalSample: '< 70 µg/L',
        clinicalAlert: 'Rabdomiyolizde idrara geçer ve idrarı koyu kırmızı/kahverengi yapar.',
      },
    ],
  },
];

export const TabOrganBasedTests: React.FC = () => {
  const [selectedOrganId, setSelectedOrganId] = useState<string>('karaciger');

  const selectedOrgan = ORGANS.find((o) => o.id === selectedOrganId) || ORGANS[2];

  return (
    <div className="space-y-8">
      {/* Hero Header */}
      <section className="chem-hero text-white rounded-3xl p-6 sm:p-10 shadow-xl border border-cyan-500/20 relative overflow-hidden">
        <div className="relative z-10 max-w-3xl space-y-3.5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/15 text-cyan-200 border border-cyan-400/30 text-xs font-semibold">
            <Microscope className="w-3.5 h-3.5 text-cyan-300" />
            <span>İnteraktif Vücut &amp; Organ Haritası</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Organlara Göre Tahliller: <span className="text-cyan-300">Hangi Test Nereye Bakar?</span>
          </h1>

          <p className="text-slate-200 text-xs sm:text-sm sm:leading-relaxed">
            Kan kağıdındaki kısaltmaların vücudunuzda hangi organı yansıttığını görmek için
            modeldeki organlara dokunabilirsiniz. Karaciğer, böbrek, tiroid, kalp ve kemik
            testlerini bir bakışta inceleyin.
          </p>
        </div>
      </section>

      {/* Main Interactive Anatomy & Organ Explorer */}
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Left Interactive Anatomical Model Panel */}
        <div className="lg:col-span-5 bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <span className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
              <Eye className="w-4 h-4 text-cyan-600" />
              <span>Anatomik Organ Seçici</span>
            </span>
            <span className="text-[11px] text-slate-500">Dokunup organı değiştirin</span>
          </div>

          {/* Interactive Human Silhouette Map */}
          <div className="relative w-full h-[460px] bg-gradient-to-b from-slate-900 to-slate-950 rounded-2xl overflow-hidden p-4 flex items-center justify-center border border-slate-800">
            {/* Ambient biological grid line */}
            <div className="absolute inset-0 bg-[radial-gradient(#06b6d4_1px,transparent_1px)] [background-size:16px_16px] opacity-15 pointer-events-none" />

            {/* Stylized Human Body Silhouette SVG */}
            <svg
              viewBox="0 0 200 400"
              className="h-full w-auto opacity-35 text-slate-400 fill-current"
            >
              {/* Head */}
              <circle cx="100" cy="35" r="22" />
              {/* Neck */}
              <rect x="94" y="56" width="12" height="15" rx="3" />
              {/* Torso */}
              <path d="M 65 72 C 60 120, 60 190, 72 230 C 78 250, 122 250, 128 230 C 140 190, 140 120, 135 72 Z" />
              {/* Arms */}
              <path d="M 64 74 C 50 110, 42 160, 36 210 C 33 225, 43 228, 46 215 C 52 168, 58 120, 70 82 Z" />
              <path d="M 136 74 C 150 110, 158 160, 164 210 C 167 225, 157 228, 154 215 C 148 168, 142 120, 130 82 Z" />
              {/* Legs */}
              <path d="M 74 235 C 72 290, 68 340, 66 385 C 65 392, 80 395, 84 385 C 88 340, 93 290, 96 238 Z" />
              <path d="M 126 235 C 128 290, 132 340, 134 385 C 135 392, 120 395, 116 385 C 112 340, 107 290, 104 238 Z" />
            </svg>

            {/* Organ Hotspot Nodes overlaid on the body */}
            {ORGANS.map((organ) => {
              const isSelected = organ.id === selectedOrganId;
              return (
                <button
                  key={organ.id}
                  onClick={() => setSelectedOrganId(organ.id)}
                  style={{ top: organ.position.top, left: organ.position.left }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 group transition-all duration-300 z-20 ${
                    isSelected ? 'scale-125' : 'hover:scale-115'
                  }`}
                  title={`${organ.name} (${organ.latinName})`}
                >
                  <div
                    className={`px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-lg backdrop-blur-md border text-[11px] font-bold transition-all ${
                      isSelected
                        ? 'bg-cyan-500 text-slate-950 border-white shadow-cyan-500/50 scale-105'
                        : 'bg-slate-900/85 text-white border-slate-700 hover:border-cyan-400'
                    }`}
                  >
                    <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                    <span>{organ.name}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Organ Quick Switcher Buttons */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 pt-1">
            {ORGANS.map((organ) => {
              const isSelected = organ.id === selectedOrganId;
              return (
                <button
                  key={organ.id}
                  onClick={() => setSelectedOrganId(organ.id)}
                  className={`p-2 rounded-xl text-left border transition-all text-xs flex items-center gap-2 ${
                    isSelected
                      ? 'bg-cyan-50 border-cyan-400 font-bold text-cyan-900 shadow-2xs'
                      : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700'
                  }`}
                >
                  <span className="shrink-0">{organ.icon}</span>
                  <span className="truncate">{organ.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Organ Deep Dive View */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-md p-6 sm:p-8 space-y-6">
            {/* Header Identity */}
            <div className="border-b border-slate-100 pb-4 space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-600 font-mono">
                  {selectedOrgan.latinName}
                </span>
                <span className="text-xs font-semibold text-cyan-600">
                  {selectedOrgan.tests.length} Temel Biyomarker
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 flex items-center gap-3">
                <span className="p-2 rounded-2xl bg-slate-100">{selectedOrgan.icon}</span>
                <span>{selectedOrgan.name}</span>
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pt-1">
                {selectedOrgan.roleSummary}
              </p>
            </div>

            {/* Organ Tests List */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Bu Organın Sağlığını Gösteren Laboratuvar Testleri:
              </h3>

              <div className="space-y-2.5">
                {selectedOrgan.tests.map((test, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-slate-50/90 border border-slate-200/80 hover:border-cyan-300 hover:shadow-xs transition-all space-y-2 text-xs"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                      <div className="flex items-center gap-2">
                        <span className="w-6 h-6 rounded-lg bg-cyan-100 text-cyan-800 flex items-center justify-center font-bold text-xs">
                          {idx + 1}
                        </span>
                        <span className="font-bold text-slate-900 text-sm">{test.name}</span>
                        <span className="px-2 py-0.5 rounded-md bg-white border border-slate-200 font-mono font-bold text-[11px] text-cyan-700">
                          {test.code}
                        </span>
                      </div>
                      <div className="text-[11px] font-mono text-slate-500 bg-white px-2 py-0.5 rounded-md border border-slate-200">
                        Ref: {test.normalSample}
                      </div>
                    </div>

                    <p className="text-slate-600 leading-relaxed text-xs pl-8">
                      {test.description}
                    </p>

                    <div className="pl-8 pt-1 text-[11px] text-rose-800 bg-rose-50/70 p-2 rounded-xl border border-rose-200/70 flex items-start gap-1.5">
                      <Activity className="w-3.5 h-3.5 text-rose-600 shrink-0 mt-0.5" />
                      <span>
                        <strong>Klinik Anlamı:</strong> {test.clinicalAlert}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Doctor Tip for this organ */}
            <div className="p-4 rounded-2xl bg-cyan-50/70 border border-cyan-200 text-xs text-cyan-950 flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-cyan-600 shrink-0 mt-0.5" />
              <div className="space-y-0.5">
                <span className="font-bold text-cyan-900 block">Dr. Behçet Kemal Sönmez'in Uzman Tavsiyesi:</span>
                <p className="leading-relaxed">{selectedOrgan.doctorTip}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
