import React, { useState } from 'react';
import {
  Activity,
  AlertCircle,
  AlertOctagon,
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Clock,
  Coffee,
  Cigarette,
  Dumbbell,
  FileCheck,
  FlaskConical,
  Heart,
  HelpCircle,
  Info,
  Layers,
  Pill,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Sun,
  Timer,
  Wine,
  XCircle,
  Zap,
} from 'lucide-react';

interface PrepItem {
  id: string;
  title: string;
  shortDesc: string;
  icon: React.ReactNode;
  badge: string;
  criticalRule: string;
  scientificReason: string;
  affectedParameters: string[];
}

const PREPARATION_TOPICS: PrepItem[] = [
  {
    id: 'aclik',
    title: 'Açlık Süresi & Su Tüketimi',
    shortDesc: '8-12 saatlik gece açlığı idealdir; 14 saatten uzun aç kalmak da tahlili bozar.',
    icon: <Clock className="w-5 h-5 text-cyan-600" />,
    badge: 'En Temel Kural',
    criticalRule: 'Testten önceki gece saat 22:00’den sonra hiçbir şey yemeyiniz. Ancak sabah bir bardak sade su içmek serbesttir ve damarlarınızın dolgunlaşarak kanın kolay alınmasını sağlar.',
    scientificReason: 'Yemek sonrası kanda emilen glukoz ve şilomikronlar glisemik ve yüksek trigliserid ölçümlerini etkiler. Ancak EAS/EFLM 2016 uzlaşısına göre rutin kolesterol taramalarında çoğu zaman açlık şart değildir; buna karşın açlık glukozu, insülin, HOMA-IR, serum demiri ve belirgin trigliserid yüksekliği takibinde 8-12 saat açlık önerilir. 16 saatten uzun açlık ise bilirubini ve ketonları yapay artırabilir.',
    affectedParameters: ['Açlık Glukozu', 'İnsülin & HOMA-IR', 'Açlık Trigliseridi', 'Serum Demiri', 'Fosfor'],
  },
  {
    id: 'kahve-cay',
    title: 'Kahve & Çay Tüketimi',
    shortDesc: 'Şekersiz veya sütsüz olsa dahi sabah kahvesi içilmemelidir.',
    icon: <Coffee className="w-5 h-5 text-amber-600" />,
    badge: 'Sık Yapılan Hata',
    criticalRule: 'Sabah kan vermeden önce sade kahve, espresso, yeşil çay veya siyah çay kesinlikle tüketilmemelidir. Yalnızca oda sıcaklığında sade su içiniz.',
    scientificReason: 'Kafein, sempatik sinir sistemini uyararak böbreküstü bezlerinden kortizol ve adrenalin salgılatır. Karaciğerde glikojen yıkımını tetikleyerek kan şekerini yapay yükseltir ve mide asidini uyarır.',
    affectedParameters: ['Glukoz', 'Kortizol', 'İnsülin', 'Mide & Bağırsak Peptidleri', 'Elektrolitler'],
  },
  {
    id: 'egzersiz',
    title: 'Yoğun Egzersiz & Spor',
    shortDesc: 'Ağır antrenman kas enzimlerini (CK, AST, LDH) yüzlerce kat fırlatabilir.',
    icon: <Dumbbell className="w-5 h-5 text-rose-600" />,
    badge: 'Kritik Fizyolojik Etki',
    criticalRule: 'Tahlilden önceki 24-48 saat içinde yoğun ağırlık kaldırma, maraton, crossfit veya ağır kardiyo yapmayınız. Yalnızca hafif tempolu yürüyüş serbesttir.',
    scientificReason: 'Egzersiz sırasında kas fibrillerinde mikroskobik yırtıklar oluşur. Hücre içindeki Kreatin Kinaz (CK), AST, LDH ve Miyoglobin kana sızar. Bu durum klinikte "yanlışlıkla kalp krizi veya karaciğer hasarı" şüphesi doğurabilir.',
    affectedParameters: ['CK (Kreatin Kinaz)', 'AST', 'LDH', 'Kreatinin', 'Ürik Asit', 'Miyoglobin'],
  },
  {
    id: 'biyotin',
    title: 'Biyotin (B7 Vitamini / Saç-Tırnak Takviyesi)',
    shortDesc: 'İmmünolojik laboratuvar test kitlerini sabote eden en tehlikeli takviyedir.',
    icon: <Pill className="w-5 h-5 text-purple-600" />,
    badge: 'Analitik İnterferans',
    criticalRule: 'Yüksek doz biyotin (5 mg - 10 mg / 5000-10000 mcg) içeren multivitamin veya saç hapları kullanıyorsanız, hekiminize danışarak testten 48-72 saat önce ara veriniz.',
    scientificReason: 'Dünyadaki modern analizörlerin çoğu "Biotin-Streptavidin" bağlama teknolojisi kullanır. Kanda aşırı biyotin serbestçe dolaşırken cihazın antikorlarına yapışır ve sahte DÜŞÜK TSH (zehirli guatr sanılır) veya sahte DÜŞÜK Troponin (kalp krizi atlanabilir!) üretir.',
    affectedParameters: ['TSH', 'Serbest T3/T4', 'hs-Troponin', 'FSH / LH', 'Ferritin', 'Kortizol'],
  },
  {
    id: 'sigara',
    title: 'Sigara & Tütün Ürünleri',
    shortDesc: 'Kan vermeden önceki saatlerde içilen sigara lökositleri ve glukozu bozar.',
    icon: <Cigarette className="w-5 h-5 text-slate-600" />,
    badge: 'Pre-Analitik Faktör',
    criticalRule: 'Tahlil sabahı ve kan alma koltuğuna oturmadan önceki en az 2 saat sigara veya elektronik sigara içmeyiniz.',
    scientificReason: 'Sigara dumanındaki nikotin katekolamin deşarjı ile kan şekerini ve kan basıncını yükseltir. Karbonmonoksit kanda karboksihemoglobin oluşturarak hematokrit ve lökosit (akyuvar) sayısını yalancı olarak artırır. Ayrıca CEA tümör belirtecini yükseltebilir.',
    affectedParameters: ['Lökosit (WBC)', 'Glukoz', 'CEA', 'Karboksihemoglobin', 'Eritrosit (RBC)'],
  },
  {
    id: 'alkol',
    title: 'Alkol Tüketimi',
    shortDesc: 'GGT enzimini ve trigliseridi günlerce yüksek tutabilir.',
    icon: <Wine className="w-5 h-5 text-rose-700" />,
    badge: 'Karaciğer Etkisi',
    criticalRule: 'Kan vermeden önceki en az 48 saat alkollü içecek tüketmeyiniz.',
    scientificReason: 'Alkol, karaciğer mikrozomal enzimlerini (özellikle GGT) indükler. Karaciğerde yağ asidi oksidasyonunu baskılayarak plazma trigliseridlerini 2-3 katına kadar yükseltebilir.',
    affectedParameters: ['GGT', 'Trigliserid', 'ALT/AST', 'Ürik Asit', 'Glukoz (Reaktif Hipoglisemi)'],
  },
  {
    id: 'sirkadiyen',
    title: 'Günün Saati & Sirkadiyen Ritim',
    shortDesc: 'Hormonlar ve demir 24 saatlik biyolojik saatle dalgalanır.',
    icon: <Sun className="w-5 h-5 text-amber-500" />,
    badge: 'Zamanlama Hayatidir',
    criticalRule: 'Hormon testleri, demir paneli ve rutin biyokimya için en ideal numune verme saati sabah 08:00 - 10:00 arasıdır.',
    scientificReason: 'Kortizol hormonu sabah 08:00’de kanda zirve yapar, gece yarısı minimuma iner. Serum demiri sabah saatlerinde akşam saatlerine göre %30-50 daha yüksektir. Testosteron ve TSH da belirgin sirkadiyen salınım gösterir.',
    affectedParameters: ['Kortizol', 'Serum Demiri', 'Testosteron', 'ACTH', 'TSH', 'Prolaktin'],
  },
  {
    id: 'menstruasyon',
    title: 'Menstruasyon (Regl Döngüsü)',
    shortDesc: 'Hormon günleri ve CA-125 fizyolojik olarak değişir.',
    icon: <Activity className="w-5 h-5 text-pink-600" />,
    badge: 'Döngüye Göre Planlama',
    criticalRule: 'FSH, LH ve Östradiol tahlilleri için hekiminiz aksi belirtmedikçe adetin 2. veya 3. günü kan veriniz. Tam idrar tahlilini kanama bittikten sonra yaptırınız.',
    scientificReason: 'Menstruasyon kanaması sırasında CA-125 tümör belirteci periton tahrişi nedeniyle fizyolojik olarak yükselebilir. İdrar tahlili verilirse vajinal kan bulaşması nedeniyle idrarda sahte eritrosit (hematüri) yanılgısı oluşur.',
    affectedParameters: ['FSH / LH', 'Östradiol (E2)', 'CA-125', 'Tam İdrar Tahlili', 'Ferritin'],
  },
  {
    id: 'turnike',
    title: 'Turnike Süresi & Yumruk Sıkma',
    shortDesc: 'Kolda 1 dakikadan uzun sıkılan turnike sahte potasyum ve kalsiyum artışı yapar.',
    icon: <Timer className="w-5 h-5 text-blue-600" />,
    badge: 'Kan Alma Evresi',
    criticalRule: 'Kan alınırken hemşire veya teknisyenin turnikeyi taktıktan sonra aşırı uzun bekletmemesi gerekir. Sürekli ritmik yumruk sıkıp bırakmayınız (sadece bir kez sıkıp sabit tutunuz).',
    scientificReason: '1 dakikadan uzun süren venöz staz, damar içi sıvının dokulara kaçmasına ve kanda proteinlerin konsantre olmasına (hemokonsantrasyon) neden olur. Kas pompalama hareketi ise hücre içindeki potasyumu hızla kana salarak sahte hiperpotasemiye yol açar.',
    affectedParameters: ['Potasyum (K+)', 'Kalsiyum (Albüminle birlikte)', 'Total Protein', 'Hematokrit'],
  },
  {
    id: 'hemoliz-lipemi',
    title: 'Hemoliz & Lipemi (Bozulmuş Numune)',
    shortDesc: 'Kırmızı kan hücrelerinin patlaması sonucu analizörler optik olarak körleşebilir.',
    icon: <AlertOctagon className="w-5 h-5 text-rose-600" />,
    badge: 'Numune Kalitesi',
    criticalRule: 'Laboratuvar sonuç raporunuzda "Hemolizli numune" veya "Lipemik numune" uyarısı varsa, o parametreler güvenilir değildir ve yeni kan verilmelidir.',
    scientificReason: 'Hemolizde eritrositler parçalanarak içlerindeki potasyumu, LDH ve AST enzimlerini seruma salar; sonuçlar sahte yüksek çıkar. Lipemide ise aşırı yağ spektrofotometrenin ışığını saçarak ölçümü engeller.',
    affectedParameters: ['Potasyum', 'LDH', 'AST', 'Bilirubin', 'Troponin', 'Tam Kan Sayımı'],
  },
];

export const TabPreparationGuide: React.FC = () => {
  const [selectedTopicId, setSelectedTopicId] = useState<string>('aclik');

  const activeTopic =
    PREPARATION_TOPICS.find((t) => t.id === selectedTopicId) || PREPARATION_TOPICS[0];

  return (
    <div className="space-y-8">
      {/* Hero Header */}
      <section className="chem-hero text-white rounded-3xl p-6 sm:p-10 shadow-xl border border-cyan-500/20 relative overflow-hidden">
        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/15 text-cyan-200 border border-cyan-400/30 text-xs font-semibold">
            <FlaskConical className="w-3.5 h-3.5 text-cyan-300" />
            <span>Kan Vermeden Önce Bilmeniz Gerekenler</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Tahlile Nasıl Hazırlanırım? <span className="text-cyan-300">Doğru Sonucun 10 Kuralı</span>
          </h1>

          <p className="text-slate-200 text-xs sm:text-sm sm:leading-relaxed">
            Dünya Sağlık Örgütü (WHO) ve IFCC verilerine göre laboratuvar hatalarının{' '}
            <strong className="text-white">%70’inden fazlası</strong> tüp daha cihaza girmeden, yani
            tahlil öncesi hazırlık ve kan alma sırasında ortaya çıkar. Doğru hazırlık, gereksiz
            tekrarları ve yersiz telaşları önler.
          </p>
        </div>
      </section>

      {/* CRITICAL SECURITY BARRIER: DO NOT STOP MEDICATIONS */}
      <section className="p-5 sm:p-6 rounded-3xl bg-rose-50/90 border border-rose-200 shadow-xs flex flex-col md:flex-row items-start md:items-center gap-4">
        <div className="w-12 h-12 rounded-2xl bg-rose-600 text-white flex items-center justify-center shrink-0 shadow-sm">
          <ShieldAlert className="w-6 h-6" />
        </div>
        <div className="space-y-1">
          <h3 className="text-base font-extrabold text-rose-950 tracking-tight">
            Önemli Hatırlatma: Düzenli ilaçlarınızı kendiniz kesmeyiniz
          </h3>
          <p className="text-xs sm:text-sm text-rose-950/90 leading-relaxed">
            Tansiyon, kalp, şeker, tiroid veya düzenli kullandığınız diğer ilaçları{' '}
            <strong>"kan vereceğim" diyerek kendi kararınızla bırakmayın ya da dozunu değiştirmeyin</strong>.
            Bazı ilaçlar sabah bir yudum suyla alınırken, bazıları kan verdikten hemen sonra içilir.
            İlacınızı ne zaman alacağınızı mutlaka hekiminize veya kan alma hemşirenize sorun.
          </p>
        </div>
      </section>

      {/* IFCC & CDC: TOTAL TESTING PROCESS (TTP) DIAGRAM */}
      <section className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-5">
        <div className="border-b border-slate-100 pb-3">
          <span className="text-[11px] font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-2.5 py-0.5 rounded-md border border-teal-200">
            IFCC & CDC Standartları
          </span>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mt-2">
            Laboratuvar Bir Bütündür: Total Testing Process (TTP)
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Modern klinik biyokimya, süreci yalnızca laboratuvar cihazının çalışması olarak değil, 3 evreli bir zincir olarak yönetir:
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-4 text-xs">
          {/* 1. Pre-Analitik */}
          <div className="p-4 rounded-2xl bg-teal-50/70 border border-teal-200 space-y-2 relative overflow-hidden">
            <div className="flex items-center justify-between">
              <span className="font-bold text-teal-900 text-sm">1. Pre-Analitik Evre</span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-teal-200 text-teal-950">
                Hataların %70'i Burada!
              </span>
            </div>
            <p className="text-teal-900 leading-relaxed text-[11px]">
              Doğru testin hekimce seçilmesi, hastanın açlık/ilaç hazırlığı, turnike süresi, doğru tüpe kan alınması ve laboratuvara doğru ısıda taşınması evresidir.
            </p>
            <div className="pt-1 text-[10px] font-bold text-teal-800">
              Sorumlu: Hasta, Hekim, Hemşire, Numune Taşıma
            </div>
          </div>

          {/* 2. Analitik */}
          <div className="p-4 rounded-2xl bg-blue-50/70 border border-blue-200 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-bold text-blue-900 text-sm">2. Analitik Evre</span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-blue-200 text-blue-950">
                Hataların %15'i
              </span>
            </div>
            <p className="text-blue-900 leading-relaxed text-[11px]">
              Otomatik biyokimya analizöründe reaktiflerle kimyasal reaksiyonun gerçekleşmesi, fotometrik okuma, iç kalite kontrol (IQC) ve kalibrasyon doğrulaması evresidir.
            </p>
            <div className="pt-1 text-[10px] font-bold text-blue-800">
              Sorumlu: Laboratuvar Uzmanı & Teknisyeni
            </div>
          </div>

          {/* 3. Post-Analitik */}
          <div className="p-4 rounded-2xl bg-indigo-50/70 border border-indigo-200 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-bold text-indigo-900 text-sm">3. Post-Analitik Evre</span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-indigo-200 text-indigo-950">
                Hataların %15'i
              </span>
            </div>
            <p className="text-indigo-900 leading-relaxed text-[11px]">
              Biyokimya uzmanının Delta Check (geçmiş sonuçla kıyaslama) ve panik değer kontrolü yaparak sonucu onaylaması; ardından poliklinik doktorunun klinik öyküyle hastaya açıklamasıdır.
            </p>
            <div className="pt-1 text-[10px] font-bold text-indigo-800">
              Sorumlu: Biyokimya Uzmanı & Takip Eden Hekim
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Preparation Explorer: List on Left, Deep View on Right */}
      <section className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
            Tahlil Öncesi 10 Kritik Faktör İncelemesi
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Öğrenmek istediğiniz hazırlık başlığına tıklayarak bilimsel gerekçesini okuyunuz.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-6 items-start">
          {/* Left Topic Buttons */}
          <div className="lg:col-span-5 space-y-2">
            {PREPARATION_TOPICS.map((topic) => {
              const isSelected = topic.id === selectedTopicId;
              return (
                <button
                  key={topic.id}
                  onClick={() => setSelectedTopicId(topic.id)}
                  className={`w-full p-3.5 rounded-2xl text-left transition-all border flex items-center gap-3 ${
                    isSelected
                      ? 'bg-teal-50 border-teal-400 shadow-xs'
                      : 'bg-slate-50 hover:bg-slate-100 border-slate-200'
                  }`}
                >
                  <div className="w-9 h-9 rounded-xl bg-white flex items-center justify-center shrink-0 border border-slate-200 shadow-2xs">
                    {topic.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <span className="font-extrabold text-xs text-slate-900 truncate">
                        {topic.title}
                      </span>
                      <span className="text-[9px] px-1.5 py-0.2 rounded-md bg-slate-200 text-slate-700 font-semibold shrink-0">
                        {topic.badge}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 truncate mt-0.5">
                      {topic.shortDesc}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Topic Detail Card */}
          <div className="lg:col-span-7 bg-slate-50 rounded-3xl p-6 border border-slate-200 space-y-5">
            <div className="border-b border-slate-200 pb-4">
              <span className="text-[11px] font-bold uppercase tracking-wider text-teal-800 bg-teal-100 px-2.5 py-0.5 rounded-md">
                Kategori: {activeTopic.badge}
              </span>
              <h3 className="text-2xl font-bold text-slate-900 mt-2 flex items-center gap-2">
                {activeTopic.icon}
                <span>{activeTopic.title}</span>
              </h3>
            </div>

            {/* Critical Rule */}
            <div className="p-4 bg-white rounded-2xl border border-slate-200 space-y-1.5 shadow-2xs">
              <div className="flex items-center gap-2 text-xs font-bold text-teal-900">
                <CheckCircle2 className="w-4 h-4 text-teal-600" />
                <span>Uygulamanız Gereken Altın Kural:</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-800 leading-relaxed font-medium">
                {activeTopic.criticalRule}
              </p>
            </div>

            {/* Scientific Reason */}
            <div className="p-4 bg-white rounded-2xl border border-slate-200 space-y-1.5 shadow-2xs">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
                <FlaskConical className="w-4 h-4 text-cyan-600" />
                <span>Biyokimyasal & Tıbbi Neden:</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {activeTopic.scientificReason}
              </p>
            </div>

            {/* Affected Parameters */}
            <div className="space-y-2">
              <span className="text-xs font-bold text-slate-700 block">
                Doğrudan Etkilenen Başlıca Testler:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {activeTopic.affectedParameters.map((param, i) => (
                  <span
                    key={i}
                    className="px-2.5 py-1 rounded-xl bg-teal-50 border border-teal-200 text-teal-900 text-xs font-semibold"
                  >
                    {param}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Simplified Doctor Quote Advice */}
      <section className="p-5 rounded-2xl bg-teal-50/70 border border-teal-200 flex items-center gap-3 text-xs text-teal-950">
        <ShieldCheck className="w-5 h-5 text-teal-600 shrink-0" />
        <p className="leading-relaxed">
          <strong>Dr. Behçet Kemal Sönmez'in Hatırlatması:</strong> Tahlil öncesi aldığınız bir takviyeyi veya dün gece yaptığınız ağır sporu gizlemeyiniz. Kan alırken görevliye bu bilgileri aktarmanız, hekiminizin gereksiz yere ileri tetkik istemesini engeller.
        </p>
      </section>
    </div>
  );
};
