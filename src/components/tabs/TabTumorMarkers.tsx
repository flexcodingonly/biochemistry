import React, { useState } from 'react';
import {
  AlertCircle,
  AlertOctagon,
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  FileText,
  HelpCircle,
  Info,
  Layers,
  Microscope,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Stethoscope,
  XCircle,
} from 'lucide-react';

interface TumorMarkerDetail {
  id: string;
  name: string;
  code: string;
  associatedCancer: string;
  realClinicalPurpose: string;
  benignCausesOfElevation: string[];
  whyScreeningFails: string;
  sampleReference: string;
  doctorSummary: string;
}

const TUMOR_MARKERS: TumorMarkerDetail[] = [
  {
    id: 'psa',
    name: 'Prostat Spesifik Antijen',
    code: 'Total & Serbest PSA',
    associatedCancer: 'Prostat Adenokarsinomu',
    realClinicalPurpose:
      'Hekim kontrolünde riskli erkeklerde prostat kanseri şüphesini değerlendirmek, biyopsi gerekliliğini tartışmak ve ameliyat/radyoterapi sonrasında nüksü (biyokimyasal nüks) 0.1 ng/mL hassasiyetinde yakalamak için kullanılır.',
    benignCausesOfElevation: [
      'BPH (İyi Huylu Prostat Büyümesi - yaşla birlikte çok sık)',
      'Prostatit (Prostat bezinin bakteriyel veya abakteriyel iltihabı)',
      'İdrar yolu enfeksiyonu veya idrar sondası takılması',
      'Uzun süreli bisiklete binme (prostata doğrudan mekanik bası)',
      'Rektal muayene veya tahlilden önceki 48 saatte cinsel boşalma',
    ],
    whyScreeningFails:
      'PSA prostat kanserine değil, prostat dokusuna özgü bir enzimdir. Yüksek çıkan PSA hastalarının yaklaşık %70’inde kanser değil iyi huylu büyüme veya iltihap saptanır.',
    sampleReference: '< 4.0 ng/mL (Yaşa göre: 40-49 yaş <2.5, 50-59 yaş <3.5, 60-69 yaş <4.5)',
    doctorSummary:
      'PSA tek başına ameliyat kararı verdirmez. Serbest/Total PSA oranı (%15-20 altı şüphelidir) ve Multiparametrik Prostat MR (mpMR) ile biyopsi öncesi doğrulanmalıdır.',
  },
  {
    id: 'ca125',
    name: 'Kanser Antijeni 125',
    code: 'CA-125',
    associatedCancer: 'Over (Yumurtalık) Kanseri',
    realClinicalPurpose:
      'Teşhis edilmiş over karsinomlu kadınlarda cerrahi sonrası kemoterapiye yanıtı takip etmek ve nüks gelişimini erken tespit etmek için kullanılır.',
    benignCausesOfElevation: [
      'Endometriozis (Çikolata kisti)',
      'Menstruasyon (Aktif regl kanaması dönemi)',
      'Uterus miyomları ve adenomiyozis',
      'Pelvik İnflamatuar Hastalık (PID)',
      'Karında sıvı toplanması (Asit), karaciğer sirozu ve plörit',
      'Gebeliğin ilk trimesteri',
    ],
    whyScreeningFails:
      'Genel kadın popülasyonunda hiçbir şikayeti olmayan bir kadında yapılan CA-125 taraması, gereksiz pelvik cerrahilere ve organ kaybına yol açar. Erken evre over kanserlerinin %50’sinde normal çıkabilirken, genç kadınlarda basit bir kistle bile 100 U/mL’ye çıkabilir.',
    sampleReference: '< 35 U/mL',
    doctorSummary:
      'Menopoz öncesi dönemde adetliyken kan verilmemeli; tek başına CA-125 ile ameliyat kararı verilmemeli, HE4 ve ROMA skoru ile kombine edilmelidir.',
  },
  {
    id: 'ca19-9',
    name: 'Karbonhidrat Antijeni 19-9',
    code: 'CA 19-9',
    associatedCancer: 'Pankreas ve Safra Yolları (Kolanjiyokarsinom)',
    realClinicalPurpose:
      'Pankreas adenokarsinomu tanısı almış hastalarda cerrahi rezektabiliteyi öngörmek, kemoterapi etkinliğini ve nüksü izlemek amacıyla istenir.',
    benignCausesOfElevation: [
      'Safra kesesi taşları ve safra kanalı tıkanıklıkları (koledokolitiyazis)',
      'Akut veya kronik pankreatit',
      'Karaciğer sirozu ve akut hepatit',
      'Kistik fibrozis ve tiroid hastalıkları',
    ],
    whyScreeningFails:
      'Safra kanalı tıkandığında basit bir safra stazı bile CA 19-9 değerini 1000 U/mL’nin üzerine fırlatabilir (taş düşürülünce normale döner). Ayrıca toplumun yaklaşık %5-10’u "Lewis antijeni negatif" genotiptedir ve bu kişilerde pankreas kanseri son evrede dahi olsa CA 19-9 SIFIR çıkar!',
    sampleReference: '< 37 U/mL',
    doctorSummary:
      'Pankreas tarama testi değildir. Safra yolu tıkanıklığı olan sarılıklı hastada yüksek çıkması doğrudan kanser anlamına gelmez; safra yolu açıldıktan sonra tekrar ölçülmelidir.',
  },
  {
    id: 'cea',
    name: 'Karsinoembriyonik Antijen',
    code: 'CEA',
    associatedCancer: 'Kolorektal (Kalın Bağırsak) Kanseri',
    realClinicalPurpose:
      'Kolorektal kanser ameliyatı geçirmiş hastalarda nüks takibi (her 3-6 ayda bir). Tedaviden sonra taban değere inen CEA’nın aniden tırmanmaya başlaması metastaz habercisidir.',
    benignCausesOfElevation: [
      'Yoğun sigara ve tütün kullanımı (sigara içenlerde 5-10 ng/mL’ye kadar normaldir)',
      'İnflamatuar Bağırsak Hastalıkları (Ülseratif Kolit, Crohn)',
      'Mide ülseri, kronik gastrit ve divertikülit',
      'Karaciğer sirozu, kronik hepatit ve KOAH',
    ],
    whyScreeningFails:
      'Erken evre (Evre I-II) bağırsak kanserlerinin büyük kısmında CEA kanda yükselmez; dolayısıyla kolonoskopinin yerini kesinlikle tutamaz. Tarama amacıyla kullanılması hastaya sahte bir güven hissi verir.',
    sampleReference: 'Sigara içmeyen: < 3.0 ng/mL | Sigara içen: < 5.0 ng/mL',
    doctorSummary:
      'Kalın bağırsak taramasının altın standardı kolonoskopi ve gaytada gizli kandır; CEA bir tarama testi değil, ameliyat sonrası radar takip testidir.',
  },
  {
    id: 'afp',
    name: 'Alfa-Fetoprotein',
    code: 'AFP',
    associatedCancer: 'Hepatoselüler Karsinom (Karaciğer Kanseri) & Testis Germ Hücreli Tümörler',
    realClinicalPurpose:
      'Sirozlu veya Hepatit B/C taşıyıcısı yüksek riskli hastalarda 6 ayda bir ultrasonla birlikte karaciğer kanserini erken yakalamak; testis tümörlerinde tedavi yanıtını izlemek.',
    benignCausesOfElevation: [
      'Normal gebelik (fetal karaciğer tarafından üretilir)',
      'Akut ve kronik viral hepatit alevlenmeleri',
      'Karaciğer parankim yenilenmesi (rejenerasyon)',
      'Ataksi-telenjiektazi gibi nadir genetik hastalıklar',
    ],
    whyScreeningFails:
      'Sağlıklı bireylerde karaciğer kanseri taraması için önerilmez. Karaciğer hücreleri akut hasar sonrası iyileşirken de yoğun AFP üretir.',
    sampleReference: '< 7.0 - 8.5 ng/mL (Yetişkin, gebe olmayan)',
    doctorSummary:
      'AFP değeri kronik karaciğer hastalarında ultrasonografi ile birlikte yorumlanır. 200 ng/mL üzerindeki değerler karaciğer kitlesiyle birlikte anlam kazanır.',
  },
  {
    id: 'ca15-3',
    name: 'Kanser Antijeni 15-3',
    code: 'CA 15-3',
    associatedCancer: 'Meme Kanseri',
    realClinicalPurpose:
      'İleri evre veya metastatik meme kanseri olan hastalarda uygulanan kemoterapi veya hormonoterapinin etkinliğini değerlendirmek.',
    benignCausesOfElevation: [
      'İyi huylu meme kistleri ve fibrokistik meme hastalığı',
      'Mastit (meme dokusu enfeksiyonu)',
      'Karaciğer hepatiti ve siroz',
      'Otoimmün bağ dokusu hastalıkları',
    ],
    whyScreeningFails:
      'Erken evre meme kanserinde duyarlılığı son derece düşüktür (<%20). Erken meme kanserini yakalayamaz. Bu nedenle mamografi ve meme ultrasonunun asla alternatifi olamaz.',
    sampleReference: '< 30 U/mL',
    doctorSummary:
      'Erken evrede kesinlikle istenmez; uluslararası onkoloji kılavuzları (ASCO, NCCN) meme kanseri taramasında CA 15-3 kullanımını açıkça yasaklar.',
  },
];

export const TabTumorMarkers: React.FC = () => {
  const [selectedMarkerId, setSelectedMarkerId] = useState<string>('psa');

  const activeMarker =
    TUMOR_MARKERS.find((m) => m.id === selectedMarkerId) || TUMOR_MARKERS[0];

  return (
    <div className="space-y-8">
      {/* Hero Header */}
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-rose-950 text-white rounded-3xl p-6 sm:p-10 shadow-xl border border-slate-800 relative overflow-hidden">
        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-400/30 text-xs font-semibold">
            <ShieldCheck className="w-3.5 h-3.5 text-rose-400" />
            <span>Bilimsel Gerçekler & Klinik Kılavuzlar</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Tümör Belirteçleri: <span className="text-rose-400">Doğrular ve Yanılgılar</span>
          </h1>

          <p className="text-slate-300 text-xs sm:text-sm sm:leading-relaxed">
            Halk arasında en çok endişe ve paniğe yol açan laboratuvar test grubu tümör belirteçleridir (markerlar). Bilimsel kanıtlarla bu testlerin gerçek amacını öğrenin.
          </p>
        </div>
      </section>

      {/* MANDATORY PROMINENT SAFETY WARNING BOX */}
      <section className="p-6 sm:p-8 rounded-3xl bg-amber-50 border-2 border-amber-300 shadow-md space-y-3">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-2xl bg-amber-500 text-white flex items-center justify-center shrink-0 shadow-md">
            <AlertTriangle className="w-7 h-7" />
          </div>
          <div className="space-y-2">
            <h2 className="text-lg sm:text-xl font-extrabold text-amber-950 tracking-tight">
              TÜMÖR BELİRTECİ YÜKSEKLİĞİ TEK BAŞINA KANSER TANISI KOYDURMAZ!
            </h2>
            <p className="text-xs sm:text-sm text-amber-900 leading-relaxed font-medium">
              Çoğu tümör belirteci <strong>sağlıklı toplumda genel kanser tarama testi DEĞİLDİR</strong>. Basit bir iltihap, adet dönemi, sigara kullanımı, safra taşı veya iyi huylu doku büyümeleri bu değerleri belirgin şekilde yükseltebilir. Tahlil kağıdındaki kırmızı renkli bir marker sonucu kanser olduğunuz anlamına gelmez; mutlaka doktorunuzla görüşünüz.
            </p>
          </div>
        </div>
      </section>

      {/* Comparison: Tarama Testi vs Tedavi Takibi */}
      <section className="grid md:grid-cols-2 gap-4 text-xs">
        <div className="p-5 rounded-2xl bg-rose-50 border border-rose-200 space-y-2">
          <div className="flex items-center gap-2 font-bold text-rose-950 text-sm">
            <XCircle className="w-5 h-5 text-rose-600" />
            <span>Neden Genel Tarama Testi Değildir?</span>
          </div>
          <p className="text-rose-900 leading-relaxed">
            İdeal bir tarama testinin duyarlılığı ve özgüllüğü %95’in üzerinde olmalıdır. Oysa tümör belirteçleri erken evrede kanda hiç yükselmeyebilir (yanıltıcı negatiflik) veya tamamen sağlıklı kişilerde iyi huylu nedenlerle yüksek çıkabilir (yanıltıcı pozitiflik). Bu durum gereksiz biyopsilere ve büyük psikolojik travmalara yol açar.
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-emerald-50 border border-emerald-200 space-y-2">
          <div className="flex items-center gap-2 font-bold text-emerald-950 text-sm">
            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            <span>Gerçek ve En Değerli Kullanım Alanı Nedir?</span>
          </div>
          <p className="text-emerald-900 leading-relaxed">
            Tümör belirteçleri onkolojide <strong>"tedavi yanıtı ve nüks radarı"</strong> olarak paha biçilmezdir. Teşhisi konmuş bir hastada ameliyat veya kemoterapi sonrası marker seviyesinin sıfıra inmesi tedavinin başarısını kanıtlar. Aylar sonra tekrar yükselmeye başlaması ise henüz tomografide bile görünmeyen nüksü haber verir.
          </p>
        </div>
      </section>

      {/* Interactive Tumor Marker Explorer */}
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Left Marker Selector */}
        <div className="lg:col-span-4 bg-white rounded-3xl p-4 border border-slate-200 shadow-xs space-y-2">
          <div className="px-2 pb-2 border-b border-slate-100">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              En Sık İstenen 6 Belirteç
            </span>
          </div>

          <div className="space-y-1.5">
            {TUMOR_MARKERS.map((marker) => {
              const isSelected = marker.id === selectedMarkerId;
              return (
                <button
                  key={marker.id}
                  onClick={() => setSelectedMarkerId(marker.id)}
                  className={`w-full p-3 rounded-2xl text-left transition-all border flex items-center justify-between ${
                    isSelected
                      ? 'bg-rose-50/90 border-rose-400 shadow-xs'
                      : 'bg-slate-50 hover:bg-slate-100 border-slate-200'
                  }`}
                >
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span className="font-extrabold text-xs text-slate-900">{marker.code}</span>
                      <span className="text-[10px] text-slate-500 truncate max-w-[130px]">
                        {marker.name}
                      </span>
                    </div>
                    <span className="text-[10px] text-rose-700 font-medium block">
                      İlişki: {marker.associatedCancer}
                    </span>
                  </div>
                  <span
                    className={`text-xs transition-transform ${
                      isSelected ? 'text-rose-600 font-bold translate-x-1' : 'text-slate-300'
                    }`}
                  >
                    →
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Marker Deep Dive Card */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-md p-6 sm:p-8 space-y-6">
            {/* Header */}
            <div className="border-b border-slate-100 pb-4 space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-md bg-rose-50 text-rose-800 border border-rose-200">
                  İlişkili Kanser: {activeMarker.associatedCancer}
                </span>
                <span className="text-xs font-mono font-bold text-slate-500">
                  Ref: {activeMarker.sampleReference}
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                {activeMarker.name} ({activeMarker.code})
              </h3>
            </div>

            {/* Asıl Kullanım Amacı */}
            <div className="p-4 rounded-2xl bg-emerald-50/60 border border-emerald-200 space-y-1 text-xs">
              <div className="flex items-center gap-2 text-emerald-950 font-bold text-sm">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Bilimsel ve Doğru Kullanım Amacı:</span>
              </div>
              <p className="text-emerald-900 leading-relaxed font-medium pl-6">
                {activeMarker.realClinicalPurpose}
              </p>
            </div>

            {/* Kanser Dışı (İyi Huylu) Yükselme Sebepleri */}
            <div className="p-5 rounded-2xl bg-amber-50/60 border border-amber-200 space-y-2 text-xs">
              <div className="flex items-center gap-2 text-amber-950 font-bold text-sm">
                <AlertCircle className="w-4 h-4 text-amber-600" />
                <span>Kanser Olmadan da Yükseltebilen İyi Huylu Nedenler:</span>
              </div>
              <ul className="pl-6 space-y-1 text-amber-900">
                {activeMarker.benignCausesOfElevation.map((cause, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-600 shrink-0 mt-1.5" />
                    <span>{cause}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Neden Sağlıklı Bireyde Taramada Yanıltır? */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5 text-xs">
              <div className="flex items-center gap-2 text-slate-900 font-bold text-xs">
                <Info className="w-4 h-4 text-slate-500" />
                <span>Neden Sağlıklı Bireyde Rutin Tarama Olarak Kullanılmaz?</span>
              </div>
              <p className="text-slate-600 leading-relaxed pl-6">
                {activeMarker.whyScreeningFails}
              </p>
            </div>

            {/* Uzman Hekim Notu */}
            <div className="p-4 rounded-2xl bg-rose-50/70 border border-rose-200 flex items-start gap-3 text-xs text-rose-950">
              <Stethoscope className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-rose-900 block">Dr. Behçet Kemal Sönmez'in Klinik Uyarısı:</span>
                <p className="leading-relaxed text-rose-900/90">{activeMarker.doctorSummary}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
