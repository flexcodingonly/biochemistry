import { ActiveTab, LabTestInfo } from '../types';

export interface TabSeoConfig {
  id: ActiveTab;
  label: string;
  title: string;
  description: string;
  keywords: string[];
  faqs: Array<{ q: string; a: string }>;
}

export const TAB_SEO_MAP: Record<ActiveTab, TabSeoConfig> = {
  'ana-sayfa': {
    id: 'ana-sayfa',
    label: 'Ana Sayfa — Hızlı Tahlil Rehberi',
    title: 'SonmezBiyokimya — Uzm. Dr. Behçet Kemal Sönmez | Hızlı Tahlil Rehberi',
    description:
      'Klinik Biyokimya Uzmanı Dr. Behçet Kemal Sönmez tarafından hastalar için hazırlanan güvenilir tahlil rehberi. HbA1c, ALT, Kreatinin, LDL, TSH, Ferritin, CRP ve 86 test.',
    keywords: [
      'sonmezbiyokimya',
      'dr behçet kemal sönmez',
      'hızlı tahlil rehberi',
      'kan tahlili rehberi',
      'e-nabız tahlil sonuçları anlama',
      'tahlil sonucu nasıl yorumlanır',
      'kan tahlili kırmızı değer ne demek',
      'ldl nedir ne işe yarar',
      'alt sgpt nedir',
      'hba1c nedir',
      'tsh nedir',
      'ferritin nedir',
      'kreatinin nedir',
      'crp nedir',
      'd vitamini kaç olmalı',
    ],
    faqs: [
      {
        q: 'SonmezBiyokimya Hızlı Tahlil Rehberi nasıl kullanılır?',
        a: 'Ana sayfadaki arama kutusuna elinizdeki tahlilin adını veya kısaltmasını (HbA1c, ALT, Kreatinin, LDL, TSH, Ferritin, CRP vb.) yazarak testin ne anlama geldiğini, açlık gerektirip gerektirmediğini ve detaylı kılavuzunu hemen görüntüleyebilirsiniz.',
      },
      {
        q: 'Tahlil kağıdında yüksek veya düşük çıkan her değer hastalık mıdır?',
        a: 'Hayır. Tek bir rakam tek başına tanı koydurmaz; açlık durumu, spor, ilaçlar ve muayene bulgularıyla birlikte hekiminiz tarafından değerlendirilmelidir.',
      },
    ],
  },
  'ne-yapar': {
    id: 'ne-yapar',
    label: 'Klinik Biyokimya Nedir?',
    title: 'Klinik Biyokimya Nedir? Laboratuvar Tıbbı Rehberi | SonmezBiyokimya',
    description:
      'Klinik biyokimya nedir, kan ve idrar tahlilleri hastalıkların teşhisinde nasıl kullanılır? Uzm. Dr. Behçet Kemal Sönmez tarafından hazırlanan sade rehber.',
    keywords: [
      'sonmezbiyokimya',
      'dr behçet kemal sönmez',
      'klinik biyokimya nedir',
      'klinik biyokimya ne yapar',
      'kan tahlili nasıl okunur',
      'kan tahlili ne işe yarar',
      'biyokimya tahlili nedir',
      'laboratuvar sonuçları yorumlama',
      'ldl nedir',
      'alt ast nedir',
      'tsh nedir',
      'ferritin nedir',
      'hba1c nedir',
    ],
    faqs: [
      {
        q: 'Klinik biyokimya nedir ve ne işe yarar?',
        a: 'Klinik biyokimya; kan, idrar ve vücut sıvılarındaki enzim, hormon, elektrolit, protein ve metabolit düzeylerini ölçerek hastalıkların erken tanısını, tedavisini ve organ fonksiyonlarının takibini sağlayan tıp dalıdır.',
      },
      {
        q: 'LDL kolesterol nedir, ne işe yarar?',
        a: 'LDL kolesterol, karaciğerden dokulara ve damar çeperine kolesterol taşıyan düşük yoğunluklu lipoproteindir. Hücre zarı ve hormon sentezi için gerekli olmakla birlikte kanda aşırı yükseldiğinde damar sertliği (ateroskleroz) riskini artırır.',
      },
      {
        q: 'Tahlil sonuçlarındaki referans aralıkları neden laboratuvara göre değişir?',
        a: 'Her laboratuvarda kullanılan analiz cihazı, ölçüm yöntemi, reaktif kiti ve çalışılan toplumun yaş-cinsiyet dağılımı farklı olabileceği için sonuçlar daima raporunuzda basılı referans sınırlarıyla değerlendirilmelidir.',
      },
    ],
  },
  'tahlil-rehberi': {
    id: 'tahlil-rehberi',
    label: 'Tahlil Rehberi (86 Biyokimya Testi)',
    title: 'Tahlil Rehberi (86 Test) — Nedir, Ne İşe Yarar, Yüksekliği | SonmezBiyokimya',
    description:
      'LDL, HDL, ALT, AST, TSH, Ferritin, HbA1c, Kreatinin, CRP, D Vitamini ve 86 kan-idrar tahlili nedir, ne işe yarar, açlık gerekir mi ve değer değişimleri ne anlama gelir?',
    keywords: [
      'tahlil rehberi',
      'kan tahlili isimleri ve anlamları',
      'kan tahlili kısaltmaları',
      'biyokimya testleri listesi',
      'e-nabız tahlil değerleri anlamları',
      'yüksek çıkan kan değerleri ne anlama gelir',
      'ldl nedir ne işe yarar',
      'alt nedir yüksekliği',
      'ast nedir yüksekliği',
      'tsh nedir yüksekliği düşüklüğü',
      'ferritin nedir düşüklüğü',
      'hba1c nedir kaç olmalı',
      'kreatinin nedir yüksekliği',
      'crp nedir yüksekliği',
      'd vitamini referans aralığı',
      'referans aralığı nedir',
      'hemogram ve biyokimya farkı',
    ],
    faqs: [
      {
        q: 'Kan tahlili kısaltmaları (ALT, AST, LDL, TSH, CRP, Kreatinin) nasıl anlaşılır?',
        a: 'Tahlil Rehberi bölümünde 86 biyokimya parametresi için testin ne olduğu, neden istendiği, hangi tüpte çalışıldığı, açlık gereksinimi, yüksekliği/düşüklüğü ve sonucu etkileyen faktörler 10 standart başlıkta açıklanmaktadır.',
      },
      {
        q: 'Aç karnına kan tahlili hangi testlerde zorunludur?',
        a: 'Açlık kan şekeri (glukoz), trigliserid, insülin, HOMA-IR, demir ve bazı lipid/kemik belirteçleri için 8-12 saatlik gece açlığı gerekir; sade su içmek serbesttir.',
      },
    ],
  },
  'hazirlik-rehberi': {
    id: 'hazirlik-rehberi',
    label: 'Tahlile Nasıl Hazırlanırım?',
    title: 'Tahlile Nasıl Hazırlanırım? Açlık, Kahve, Spor, Biyotin | SonmezBiyokimya',
    description:
      'Kan tahlili öncesi kaç saat aç kalınır, su içilir mi, kahve ve sigara tahlili bozar mı? Yoğun egzersiz, biyotin, turnike süresi, hemoliz ve lipemi kuralları.',
    keywords: [
      'tahlile nasıl hazırlanırım',
      'kan tahlili öncesi açlık kaç saat',
      'kan vermeden önce su içilir mi',
      'kahve kan tahlilini bozar mı',
      'sigara kan tahlilini etkiler mi',
      'spor sonrası ast alt ck yükselir mi',
      'biyotin tiroid testi etkileşimi',
      'kan tahlili öncesi ilaç içilir mi',
      'hemoliz nedir tahlilde',
      'lipemi nedir',
    ],
    faqs: [
      {
        q: 'Kan tahlili vermeden önce su içilir mi?',
        a: 'Evet. Açlık gerektiren tahliller öncesinde sade, şekersiz ve katkısız su içmek serbesttir; hatta damar dolgunluğunu koruyarak kan alımını kolaylaştırır ve yalancı yoğunlaşmayı önler.',
      },
      {
        q: 'Kahve, sigara ve yoğun egzersiz kan tahlili sonucunu bozar mı?',
        a: 'Kafein kortizol ve serbest yağ asitlerini, sigara beyaz küre ve kortizolü, ağır egzersiz ise kas kaynaklı CK, AST ve LDH enzimlerini geçici olarak yükseltebilir.',
      },
    ],
  },
  'organ-tahlilleri': {
    id: 'organ-tahlilleri',
    label: 'Organlara Göre Tahliller',
    title: 'Organlara Göre Tahliller — Karaciğer, Böbrek, Tiroid, Kalp | SonmezBiyokimya',
    description:
      'Karaciğer (ALT, AST, GGT, ALP), böbrek (Kreatinin, eGFR, Üre), tiroid (TSH, sT4), kalp (Troponin, NT-proBNP) ve kemik testlerini interaktif organ haritasında inceleyin.',
    keywords: [
      'organlara göre kan tahlilleri',
      'karaciğer fonksiyon testleri nelerdir',
      'böbrek fonksiyon testleri nelerdir',
      'tiroid hormon testleri nelerdir',
      'kalp krizi kan testleri troponin',
      'kemik metabolizması testleri',
      'pankreas tahlilleri amilaz lipaz',
      'karaciğer enzimleri',
      'böbrek süzme hızı egfr',
    ],
    faqs: [
      {
        q: 'Karaciğer sağlığını değerlendirmek için hangi kan tahlilleri istenir?',
        a: 'Karaciğer fonksiyonlarını ve safra yollarını değerlendirmek için başlıca ALT, AST, GGT, ALP, Total/Direkt Bilirubin, Albümin ve pıhtılaşma testleri birlikte yorumlanır.',
      },
      {
        q: 'Böbrek fonksiyonları hangi biyokimya testleriyle ölçülür?',
        a: 'Böbrek süzme kapasitesi için Serum Kreatinin, yaş-cinsiyete göre hesaplanan eGFR, Sistatin C, Üre (BUN), elektrolitler ve idrarda albümin/kreatinin oranı (uACR) değerlendirilir.',
      },
    ],
  },
  'panel-mantigi': {
    id: 'panel-mantigi',
    label: 'Panel Mantığı',
    title: 'Biyokimya Panel Mantığı — Testler Neden Birlikte İstenir? | SonmezBiyokimya',
    description:
      'Böbrek, karaciğer, lipid (LDL/HDL/Trigliserid), elektrolit, kardiyak, demir, enflamasyon, tiroid, kemik, diyabet ve idrar panellerinin klinik yorum mantığı.',
    keywords: [
      'biyokimya panel mantığı',
      'lipid paneli nedir ldl hdl trigliserid',
      'karaciğer paneli alt ast ggt alp',
      'böbrek paneli kreatinin üre egfr',
      'demir paneli ferritin demir tdbk',
      'tiroid paneli tsh st4 st3',
      'diyabet paneli glukoz hba1c homa-ir',
      'elektrolit paneli sodyum potasyum',
      'testler neden birlikte istenir',
    ],
    faqs: [
      {
        q: 'Lipid panelinde neden sadece Total Kolesterol yerine LDL, HDL ve Trigliserid birlikte istenir?',
        a: 'Total kolesterol iyi (HDL) ve kötü (LDL, VLDL) lipoproteinlerin toplamıdır. Damar riskini doğru hesaplamak için LDL-K, HDL-K, Trigliserid ve Non-HDL kolesterol bileşenlerinin birlikte görülmesi gerekir.',
      },
      {
        q: 'Demir eksikliğinde tek başına serum demiri neden yeterli değildir?',
        a: 'Serum demiri gün içinde yemeklerden hızla etkilenir. Gerçek demir deposunu görmek için Ferritin, Total Demir Bağlama Kapasitesi (TDBK) ve Transferrin Saturasyonu birlikte değerlendirilir.',
      },
    ],
  },
  'tumor-belirtecleri': {
    id: 'tumor-belirtecleri',
    label: 'Tümör Belirteçleri',
    title: 'Tümör Belirteçleri (PSA, CEA, CA-125, CA 19-9, AFP) Rehberi | SonmezBiyokimya',
    description:
      'Tümör belirteci yüksekliği tek başına kanser tanısı koydurur mu? PSA, CEA, CA 19-9, CA-125, CA 15-3 ve AFP testlerinin gerçek kullanım amaçları ve yanılma nedenleri.',
    keywords: [
      'tümör belirteçleri nedir',
      'tümör marker yüksekliği kanser mi',
      'psa yüksekliği nedenleri',
      'cea yüksekliği ne anlama gelir',
      'ca 125 yüksekliği neden olur',
      'ca 19 9 yüksekliği nedenleri',
      'ca 15 3 nedir',
      'afp testi nedir',
      'kanser tarama kan testi var mı',
    ],
    faqs: [
      {
        q: 'Tümör belirteci (marker) yüksek çıkması kesin kanser anlamına mı gelir?',
        a: 'Hayır. Tümör belirteci yüksekliği tek başına kanser tanısı koydurmaz; enfeksiyonlar, iyi huylu kistler, sigara kullanımı, böbrek/karaciğer yetmezliği ve iltihabi durumlar da belirteçleri yükseltebilir.',
      },
      {
        q: 'Tümör belirteçleri sağlıklı kişilerde genel kanser taraması için kullanılır mı?',
        a: 'Çoğu tümör belirteci sağlıklı toplumda genel tarama testi değildir. Başlıca kullanım amaçları tanı almış hastalarda tedavi yanıtını ve nüks takibini izlemektir.',
      },
    ],
  },
  'neden-degisti': {
    id: 'neden-degisti',
    label: 'Sonucum Neden Değişti?',
    title: 'Laboratuvar Sonucum Neden Değişti? Dalgalanma Nedenleri | SonmezBiyokimya',
    description:
      'Kreatinin, potasyum, prolaktin, kortizol, ALT veya kan şekeri sonucum önceki tahlilden neden farklı çıktı? Hidrasyon, hemoliz, sirkadiyen ritim ve yöntem farkları.',
    keywords: [
      'tahlil sonucum neden değişti',
      'iki tahlil arasındaki fark neden olur',
      'potasyum neden yüksek çıkar hemoliz',
      'kreatinin neden yükselir',
      'prolaktin stresle yükselir mi',
      'kortizol saat kaçta ölçülür',
      'farklı laboratuvarda sonuç değişir mi',
    ],
    faqs: [
      {
        q: 'Potasyum sonucu neden hiçbir belirti yokken yüksek çıkabilir?',
        a: 'Kan alımı sırasında uzun süre turnike uygulanması, hastanın yumruk sıkıp açması veya tüpte kırmızı kan hücrelerinin parçalanması (hemoliz) hücre içi potasyumun seruma sızmasına yol açarak yalancı yüksekliğe (psödohiperkalemi) neden olabilir.',
      },
      {
        q: 'Prolaktin ve kortizol testleri neden günün saatine göre değişir?',
        a: 'Kortizol sabah 08:00 civarında en yüksek seviyededir ve akşama doğru düşer. Prolaktin ise uyku, stres, egzersiz ve meme uyarısı ile hızla dalgalandığı için uyandıktan 2-3 saat sonra dinlenmiş halde ölçülmelidir.',
      },
    ],
  },
  'perde-arkasi': {
    id: 'perde-arkasi',
    label: 'Laboratuvarın Perde Arkası',
    title: 'Laboratuvarın Perde Arkası — QC Stüdyosu, Westgard | SonmezBiyokimya',
    description:
      'Çok seviyeli Levey-Jennings, Westgard kuralları, Sigma metriği, ölçüm belirsizliği, EQA/PT, Delta Check ve kritik değer bildirimi süreçleri.',
    keywords: [
      'laboratuvarın perde arkası',
      'westgard kuralları nedir',
      'levey jennings grafiği nedir',
      'iç kalite kontrol laboratuvar',
      'dış kalite değerlendirmesi',
      'delta check nedir',
      'kritik değer bildirimi',
      'sigma metriği',
      'ölçüm belirsizliği iso 15189',
    ],
    faqs: [
      {
        q: 'Klinik laboratuvarlarda sonuç doğruluğu nasıl denetlenir?',
        a: 'Cihazlar her gün kalibrasyon ve iç kalite kontrol serumlarıyla test edilip Westgard kuralları ve Levey-Jennings grafikleriyle izlenir; ayrıca uluslararası dış kalite programlarına ve hasta geçmişiyle karşılaştıran Delta Check sistemine tabi tutulur.',
      },
    ],
  },
  'interferans-atlasi': {
    id: 'interferans-atlasi',
    label: 'İnterferans & Numune Kalitesi',
    title: 'Laboratuvar İnterferans Atlası (Hemoliz, İkter, Lipemi, Biyotin) | SonmezBiyokimya',
    description:
      'Hemoliz, ikter, lipemi (HIL), biyotin, EDTA bulaşı, soğuk zincir ve heterofil antikorların hangi kan tahlillerini yalancı yükselttiğini veya düşürdüğünü inceleyin.',
    keywords: [
      'hemoliz kan tahlilini nasıl etkiler',
      'lipemi interferansı',
      'ikterik serum nedir',
      'biyotin tiroid testi etkileşimi',
      'edta bulaşı kalsiyum potasyum',
      'analitik interferans atlası',
      'psödohiperkalemi psödohiponatremi',
    ],
    faqs: [
      {
        q: 'Hemolizli numunede neden en sık Potasyum ve AST/LDH yükselir?',
        a: 'Alyuvarların içindeki potasyum, LDH ve AST konsantrasyonu seruma göre çok daha yüksektir; hücrelerin parçalanması bu analitlerin seruma dökülmesine ve yalancı yüksek ölçüme neden olur.',
      },
    ],
  },
  hesaplayicilar: {
    id: 'hesaplayicilar',
    label: 'Klinik Biyokimya Hesaplayıcıları',
    title: 'Klinik Biyokimya Hesaplayıcıları (eGFR 2021, Düzeltilmiş Kalsiyum, Anyon Açığı) | SonmezBiyokimya',
    description:
      'Albümin düzeltilmiş kalsiyum, Figge anyon açığı, serum osmolalitesi, 2021 CKD-EPI eGFR (kreatinin & sistatin C), TSAT, Non-HDL kolesterol ve HOMA-IR araçları.',
    keywords: [
      'düzeltilmiş kalsiyum hesaplama',
      'anyon açığı hesaplama figge',
      'serum osmolalite hesaplama',
      'ckd epi 2021 egfr hesaplama',
      'sistatin c egfr',
      'transferrin satürasyonu tsat hesaplama',
      'non hdl kolesterol hesaplama',
      'homa ir hesaplama',
    ],
    faqs: [
      {
        q: 'Albümin düzeltilmiş kalsiyum ne zaman yetersiz kalır?',
        a: 'Asit-baz bozukluklarında, yoğun bakım hastalarında veya ağır lipemide Payne düzeltmesi yanılabilir; bu durumlarda doğrudan İyonize Kalsiyum ölçülmelidir.',
      },
    ],
  },
  'ilac-duzeyi': {
    id: 'ilac-duzeyi',
    label: 'Terapötik İlaç Düzeyi (TDM)',
    title: 'Terapötik İlaç Düzeyi İzlemi (Lityum, Valproat, Digoksin, Takrolimus) | SonmezBiyokimya',
    description:
      'Lityum, valproik asit, digoksin ve takrolimus kan düzeyi testlerinde doğru örnekleme zamanı, tüp seçimi, dağılım fazı hataları ve SI birim dönüşümleri.',
    keywords: [
      'lityum kan düzeyi ne zaman alınır',
      'digoksin 6 saat kuralı',
      'takrolimus edta tam kan',
      'valproik asit serbest total',
      'terapötik ilaç düzeyi izlemi tdm',
    ],
    faqs: [
      {
        q: 'Digoksin kan testi ilaç alındıktan hemen sonra neden alınmamalıdır?',
        a: 'Digoksin kandan kalp dokusuna yaklaşık 6 saatte dağılır; son dozdan en az 6–8 saat geçmeden alınan kan yalancı yüksek toksik düzey gösterebilir.',
      },
    ],
  },
  'test-secimi': {
    id: 'test-secimi',
    label: 'Klinik Test Seçim Rehberi',
    title: 'Klinik Akış & Test Seçim Rehberi (10 Senaryo) | SonmezBiyokimya',
    description:
      'Demir eksikliği, diyabet, karaciğer, böbrek, tiroid, kalsiyum/PTH, dislipidemi ve kardiyak yakınmalarda ilk basamak tarama ve doğrulama testleri.',
    keywords: [
      'hangi durumda hangi tahlil istenir',
      'demir eksikliği tahlilleri ferritin crp',
      'tiroid testi tsh st4',
      'böbrek taraması egfr uacr',
      'karaciğer enzimleri alt ast alp ggt',
    ],
    faqs: [
      {
        q: 'Tarama testi ile doğrulama testi arasındaki fark nedir?',
        a: 'Tarama testleri riski veya erken bozukluğu yüksek duyarlılıkla yakalamayı amaçlar; doğrulama testleri ise şüpheli sonucu özgül yöntemlerle teyit etmek için ikinci adımda istenir.',
      },
    ],
  },
  'referans-lab': {
    id: 'referans-lab',
    label: 'Referans Aralığı Labı',
    title: 'Referans Aralığı, Karar Limiti ve Yöntem Laboratuvarı | SonmezBiyokimya',
    description:
      'Popülasyon referans aralığı ile klinik karar limiti arasındaki fark, yaş/cinsiyet/gebelik bölmeleri, analizör farkları ve SI birim çevirici.',
    keywords: [
      'referans aralığı ile karar limiti farkı',
      'gebelikte tsh referans aralığı',
      'jaffe enzimatik kreatinin farkı',
      'kan tahlili birim çevirici mg dl mmol l',
      'clsi ep28 referans aralığı',
    ],
    faqs: [
      {
        q: 'Laboratuvar referans aralığı dışındaki her sonuç hastalık mıdır?',
        a: 'Referans aralığı sağlıklı bireylerin orta %95’ini kapsadığı için %5 sağlıklı birey sınırların hafif dışında ölçülebilir; tanı koymada ise kılavuz karar limitleri ve klinik bulgular esas alınır.',
      },
    ],
  },
  'uzman-hub': {
    id: 'uzman-hub',
    label: 'Klinik Biyokimya Uzman Hub’ı',
    title: 'Klinik Biyokimya Uzman Hub’ı — Westgard, RCV, HIL, TDM & Hesaplayıcılar | SonmezBiyokimya',
    description:
      'Klinik biyokimya uzmanları ve hekimler için tek merkez: çok seviyeli Levey-Jennings, Westgard & Sigma, HIL interferans atlası, EFLM RCV, 2021 CKD-EPI, TDM ve CLSI EP28 araçları.',
    keywords: [
      'klinik biyokimya uzmanı araçları',
      'klinik biyokimya uzman hub',
      'westgard sigma metriği hesaplama',
      'levey jennings kalite kontrol stüdyosu',
      'biyolojik varyasyon rcv hesaplama',
      'eflm rcv log normal',
      'hil interferans atlası hemoliz ikter lipemi',
      'terapötik ilaç düzeyi izlemi tdm',
      'clsi ep28 referans aralığı doğrulama',
      'figge anyon açığı düzeltilmiş kalsiyum',
      'kdigo 2024 ckd epi 2021 sistatin c',
      'otoanalizör sonuç onay protokolü',
    ],
    faqs: [
      {
        q: 'Klinik Biyokimya Uzman Hub’ı hangi profesyonel araçları içerir?',
        a: 'Çok seviyeli IQC ve Sigma stüdyosu, 17 maddelik analitik interferans atlası, EFLM tabanlı simetrik/log-normal RCV analizörü, 8 deterministik klinik hesaplayıcı, TDM örnekleme penceresi rehberi, 10 klinik test seçim algoritması ve CLSI EP28 referans aralığı laboratuvarını tek çatı altında toplar.',
      },
    ],
  },
  hakkimizda: {
    id: 'hakkimizda',
    label: 'Dr. Behçet Kemal Sönmez',
    title: 'Dr. Behçet Kemal Sönmez — Hakkında ve Soru Gönder | SonmezBiyokimya',
    description:
      'Klinik Biyokimya Uzmanı Uzm. Dr. Behçet Kemal Sönmez kimdir? Vizyonu, tıbbi rehber kuralları ve iletişim / soru gönderme sayfası.',
    keywords: [
      'dr behçet kemal sönmez',
      'dr kemal sönmez biyokimya',
      'behçet kemal sönmez biyokimya',
      'sonmezbiyokimya',
      'tahlil sonucu okuma kuralları',
      'kan tahlili rehberi',
      'ldl nedir ne işe yarar',
      'klinik biyokimya uzmanı',
    ],
    faqs: [
      {
        q: 'SonmezBiyokimya kim tarafından ve hangi amaçla hazırlandı?',
        a: 'SonmezBiyokimya, Klinik Biyokimya Uzmanı Dr. Behçet Kemal Sönmez tarafından hastaların tahlil kağıtlarındaki rakamları paniğe kapılmadan, tıbbi gerçeklerle uyumlu ve sade bir dille anlayabilmesi için hazırlanmıştır.',
      },
      {
        q: 'Tahlil kağıdında yüksek veya düşük çıkan her değer hastalık mıdır?',
        a: 'Hayır. Dr. Behçet Kemal Sönmez’in de vurguladığı gibi tek bir rakam tek başına tanı koydurmaz; açlık durumu, spor, ilaçlar ve muayene bulgularıyla birlikte hekiminiz tarafından değerlendirilmelidir.',
      },
    ],
  },
};

// Curated colloquial & clinical Turkish keyword derivations per test ID
export const TEST_EXTRA_KEYWORDS: Record<string, string[]> = {
  glukoz: ['açlık kan şekeri', 'kan şekeri kaç olmalı', 'diyabet şeker testi', 'hipoglisemi hiperglisemi', 'şeker yüksekliği'],
  'tokluk-glukoz': ['tokluk kan şekeri', 'yemekten 2 saat sonra şeker', 'ogtt şeker yükleme testi', 'gizli şeker testi'],
  hba1c: ['üç aylık şeker testi', '3 aylık ortalama şeker', 'hemoglobin a1c kaç olmalı', 'gizli şeker hba1c', 'şeker hastalığı tanısı'],
  insulin: ['açlık insülini kaç olmalı', 'insülin yüksekliği nedir', 'hiperinsülinemi', 'insülin hormonu ne işe yarar'],
  'homa-ir': ['insülin direnci testi', 'homa ir hesaplama', 'homa ir kaç olmalı', 'insülin direnci yüksekliği'],
  'c-peptid': ['pankreas insülin rezervi', 'c peptid nedir ne işe yarar', 'tip 1 tip 2 diyabet ayrımı'],
  fruktozamin: ['2-3 haftalık şeker ortalaması', 'fruktozamin ne işe yarar', 'kısa dönem glisemik kontrol'],
  alt: ['karaciğer enzimi yüksekliği', 'sgpt nedir', 'karaciğer yağlanması testi', 'alt yüksekliği nedenleri', 'alt ne işe yarar'],
  ast: ['sgot nedir', 'karaciğer ve kas enzimi', 'ast yüksekliği ne demek', 'ast alt oranı'],
  ggt: ['safra yolu enzimi', 'alkol karaciğer testi', 'ggt yüksekliği neden olur', 'gama gt nedir'],
  alp: ['alkalen fosfataz nedir', 'safra ve kemik enzimi', 'alp yüksekliği kemik karaciğer'],
  'total-bilirubin': ['sarılık testi', 'bilirubin yüksekliği nedir', 'gilbert sendromu testi', 'kanda sarılık değeri'],
  'direkt-bilirubin': ['konjuge bilirubin nedir', 'safra tıkanıklığı sarılık testi'],
  'indirekt-bilirubin': ['ankonjuge bilirubin nedir', 'hemoliz sarılık testi'],
  amilaz: ['pankreas enzimi', 'pankreatit testi amilaz', 'amilaz yüksekliği nedenleri'],
  lipaz: ['pankreas iltihabı testi', 'akut pankreatit lipaz', 'lipaz yüksekliği ne anlama gelir'],
  kreatinin: ['böbrek fonksiyon testi', 'kreatinin kaç olmalı', 'kreatinin yüksekliği neden olur', 'kas yıkımı böbrek süzme'],
  ure: ['kan üre azotu bun', 'üre yüksekliği nedenleri', 'böbrek testi üre kreatinin'],
  egfr: ['böbrek süzme hızı', 'egfr kaç olmalı', 'glomerüler filtrasyon hızı', 'böbrek yetmezliği evresi'],
  'sistatin-c': ['hassas böbrek testi', 'sistatin c nedir ne işe yarar', 'kreatinin alternatifi böbrek testi'],
  'urik-asit': ['gut hastalığı testi', 'ürik asit yüksekliği nedenleri', 'ürik asit ne işe yarar', 'eklem ağrısı ürik asit'],
  amonyak: ['kan amonyağı yüksekliği', 'hepatik ensefalopati testi', 'amonyak testi nasıl alınır'],
  'total-kolesterol': ['toplam kolesterol kaç olmalı', 'kolesterol yüksekliği nedir', 'kan yağları testi'],
  ldl: [
    'ldl nedir',
    'ldl ne işe yarar',
    'ldl kolesterol nedir',
    'ldl kolesterol ne işe yarar',
    'kötü kolesterol nedir',
    'ldl yüksekliği ne anlama gelir',
    'ldl düşüklüğü nedir',
    'ldl kaç olmalı',
    'ldl nasıl düşürülür',
  ],
  hdl: [
    'hdl nedir',
    'hdl ne işe yarar',
    'iyi kolesterol nedir',
    'hdl kolesterol yüksekliği',
    'hdl düşüklüğü kalp riski',
    'hdl kaç olmalı',
  ],
  vldl: ['vldl kolesterol nedir', 'trigliserid taşıyan lipoprotein', 'vldl ne işe yarar'],
  'non-hdl': ['hdl dışı kolesterol', 'non hdl kolesterol nedir', 'kardiyovasküler risk kolesterolü'],
  trigliserid: ['trigliserid nedir', 'trigliserit yüksekliği neden olur', 'kan yağı trigliserid kaç olmalı', 'açlık trigliserid'],
  'lp-a': ['lipoprotein a nedir', 'genetik kolesterol testi', 'apob nedir ne işe yarar', 'kalıtsal damar riski'],
  troponin: ['kalp krizi kan testi', 'troponin yüksekliği nedir', 'hs troponin i t ne işe yarar', 'göğüs ağrısı testi'],
  'nt-probnp': ['kalp yetmezliği kan testi', 'bnp nt probnp nedir', 'nefes darlığı kalp testi'],
  ck: ['kreatin kinaz nedir', 'kas hasarı enzimi', 'cpk yüksekliği spor kas yıkımı'],
  'ck-mb': ['kalp kası enzimi ck mb', 'ck mb yüksekliği nedir'],
  ldh: ['laktat dehidrogenaz nedir', 'hücre yıkımı enzimi', 'ldh yüksekliği neden olur', 'hemoliz ldh'],
  miyoglobin: ['erken kas ve kalp hasarı', 'miyoglobin nedir ne işe yarar'],
  homosistein: ['damar riski homosistein', 'b12 folat eksikliği homosistein', 'homosistein yüksekliği'],
  sodyum: ['kan tuzu sodyum', 'hiponatremi hipernatremi nedir', 'sodyum düşüklüğü belirtileri'],
  potasyum: ['potasyum nedir ne işe yarar', 'potasyum yüksekliği hemoliz', 'hipokalemi hiperkalemi'],
  klor: ['elektrolit klor testi', 'asit baz dengesi klor nedir'],
  kalsiyum: ['kalsiyum yüksekliği düşüklüğü', 'kemik mineral testi', 'kan kalsiyumu kaç olmalı'],
  'iyonize-kalsiyum': ['serbest aktif kalsiyum', 'iyonize kalsiyum nedir'],
  fosfor: ['fosfat testi nedir', 'fosfor yüksekliği böbrek', 'fosfor düşüklüğü'],
  magnezyum: ['magnezyum eksikliği belirtileri', 'kan magnezyum testi ne işe yarar'],
  bikarbonat: ['asidoz alkaloz testi', 'bikarbonat hco3 nedir'],
  laktat: ['laktik asit testi nedir', 'doku oksijenlenmesi sepsis laktat'],
  'kan-gazi': ['arteriyel kan gazı değerleri', 'ph pco2 po2 nedir', 'solunum asidozu testi'],
  tsh: ['tiroid testi tsh nedir', 'guatr tahlili', 'hipotiroidi hipertiroidi tsh', 'tsh kaç olmalı', 'tsh yüksekliği düşüklüğü'],
  'serbest-t4': ['st4 tiroid hormonu', 'serbest tiroksin nedir', 'ft4 ne işe yarar'],
  'serbest-t3': ['st3 tiroid hormonu', 'serbest t3 nedir ne işe yarar'],
  'anti-tpo': ['haşimato testi', 'tiroid antikoru anti tpo nedir', 'otoimmün tiroidit'],
  'anti-tg': ['anti tiroglobulin antikoru nedir', 'tiroid otoantikoru'],
  pth: ['parathormon nedir', 'paratiroid testi', 'pth kalsiyum ilişkisi'],
  kortizol: ['stres hormonu kortizol', 'sabah kortizol testi', 'cushing addison testi'],
  acth: ['hipofiz kortizol hormonu', 'acth testi nedir ne işe yarar'],
  prolaktin: ['süt hormonu prolaktin', 'prolaktin yüksekliği neden olur', 'stres ve prolaktin'],
  fsh: ['yumurtalık rezervi fsh', 'adet düzeni hormonu', 'menopoz fsh testi'],
  lh: ['yumurtlama hormonu lh', 'polikistik over lh fsh oranı'],
  estradiol: ['östrojen hormonu e2', 'estradiol nedir ne işe yarar'],
  testosteron: ['erkeklik hormonu testosteron', 'total testosteron kaç olmalı'],
  'beta-hcg': ['gebelik kan testi', 'beta hcg kaç olmalı', 'hamilelik hormonu hcg'],
  'd-vitamini': ['d vitamini kaç olmalı', '25 oh d vitamini eksikliği', 'd vitamini ne işe yarar'],
  b12: ['b12 vitamini eksikliği belirtileri', 'kobalamin kaç olmalı', 'unutkanlık yorgunluk b12'],
  folat: ['folik asit b9 testi', 'gebelik öncesi folat testi'],
  ferritin: ['demir deposu ferritin', 'ferritin düşüklüğü belirtileri', 'ferritin kaç olmalı', 'saç dökülmesi ferritin'],
  demir: ['serum demiri ne işe yarar', 'kansızlık demir tahlili'],
  tdbk: ['demir bağlama kapasitesi', 'tibc tdbk nedir'],
  'transferrin-sat': ['transferrin satürasyonu nasıl hesaplanır', 'demir yüklenmesi hemokromatoz'],
  cinko: ['çinko eksikliği testi', 'bağışıklık minerali çinko'],
  crp: ['iltihap testi crp', 'enfeksiyon değeri crp kaç olmalı', 'crp yüksekliği nedenleri'],
  'hs-crp': ['kalp damar iltihabı hs crp', 'yüksek duyarlıklı crp nedir'],
  prokalsitonin: ['bakteriyel enfeksiyon sepsis testi', 'prokalsitonin yüksekliği'],
  'total-protein': ['kan proteini total protein', 'beslenme karaciğer böbrek protein'],
  albumin: ['albümin nedir ne işe yarar', 'ödem karaciğer böbrek albümin düşüklüğü'],
  globulin: ['globülin yüksekliği nedir', 'albümin globülin oranı'],
  'rf-aso': ['romatoid faktör eklem romatizması', 'aso streptokok boğaz enfeksiyonu'],
  psa: ['prostat testi psa nedir', 'psa yüksekliği kanser mi', 'serbest total psa oranı'],
  cea: ['kolon kalın bağırsak belirteci cea', 'sigara cea yüksekliği'],
  'ca-19-9': ['pankreas safra yolu belirteci ca 19 9', 'ca 19 9 yüksekliği nedenleri'],
  'ca-125': ['yumurtalık kist belirteci ca 125', 'endometriozis ca 125 yüksekliği'],
  'ca-15-3': ['meme dokusu belirteci ca 15 3', 'ca 15 3 ne işe yarar'],
  afp: ['alfa fetoprotein nedir', 'karaciğer tümör belirteci afp'],
  'idrar-protein': ['idrar mikroalbüminüri testi', 'diyabet böbrek taraması uacr'],
  'idrar-dansite': ['idrar yoğunluğu özgül ağırlık', 'susuzluk idrar dansitesi'],
  'idrar-ph-keton': ['tam idrar tahlili tit', 'idrarda keton glukoz ph nedir'],
  '24s-idrar-protein': ['24 saatlik idrar toplama', 'kreatinin klirensi proteinüri'],
  ggk: ['gaitada gizli kan fit testi', 'bağırsak polip taraması ggk'],
};

function cleanLabelForKeyword(raw: string): string {
  return raw
    .replace(/\([^)]*\)/g, '')
    .replace(/["'“”]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function getTestSearchKeywords(test: LabTestInfo): string[] {
  const shortClean = cleanLabelForKeyword(test.shortName);
  const nameClean = cleanLabelForKeyword(test.name);

  const generated = [
    `${shortClean} nedir`,
    `${shortClean} ne işe yarar`,
    `${shortClean} testi`,
    `${shortClean} tahlili`,
    `${shortClean} tahlili sonucu`,
    `${shortClean} kaç olmalı`,
    `${shortClean} yüksekliği`,
    `${shortClean} yüksekliği belirtileri`,
    `${shortClean} düşüklüğü`,
    `${shortClean} düşüklüğü belirtileri`,
    `${shortClean} neden yükselir`,
    `${shortClean} neden düşer`,
    `${shortClean} normal değeri`,
    `${shortClean} referans aralığı`,
    `e-nabız ${shortClean}`,
    `${nameClean} nedir`,
    `${nameClean} ne işe yarar`,
    `${nameClean} normal değerleri`,
    test.fastingRequired ? `${shortClean} aç karnına mı yapılır` : `${shortClean} açlık gerekir mi`,
    test.analyteType,
  ];

  const extra = TEST_EXTRA_KEYWORDS[test.id] || [];

  // Deduplicate case-insensitively while preserving order
  const seen = new Set<string>();
  const combined: string[] = [];
  for (const item of [...extra, ...generated]) {
    const trimmed = item.trim();
    const key = trimmed.toLocaleLowerCase('tr');
    if (trimmed && !seen.has(key)) {
      seen.add(key);
      combined.push(trimmed);
    }
  }
  return combined;
}

export function getTestSeoData(test: LabTestInfo) {
  const shortClean = cleanLabelForKeyword(test.shortName);
  const keywords = getTestSearchKeywords(test);
  const title = `${test.name} (${shortClean}) Nedir, Ne İşe Yarar? Yüksekliği ve Düşüklüğü | SonmezBiyokimya`;
  const description = `${test.name} (${shortClean}) nedir, ne işe yarar, neden istenir? Örnek referans (${test.normalRange}), açlık durumu, yüksekliği ve düşüklüğü nedenleri — Dr. Behçet Kemal Sönmez.`;

  const whyRequested =
    test.whyRequested ||
    `${test.name}, ${test.analyteType} dengesini ve ilgili organ sistemlerinin fonksiyonlarını değerlendirmek amacıyla istenir.`;
  const whyRefVaries =
    test.whyRefVaries ||
    'Laboratuvarda kullanılan cihaz, ölçüm yöntemi, yaş, cinsiyet ve popülasyona göre referans aralıkları değişebilir; sonuçlar kendi raporunuzdaki sınırlarla kıyaslanmalıdır.';

  const faqs = [
    {
      q: `${test.name} (${shortClean}) nedir ve ne işe yarar?`,
      a: `${test.description} ${test.clinicalSignificance}`,
    },
    {
      q: `${shortClean} testi neden istenir ve açlık gerekir mi?`,
      a: `${whyRequested} ${
        test.fastingRequired
          ? 'Test öncesi genellikle 8-12 saat gece açlığı önerilir (sade su içilebilir).'
          : 'Rutin olarak açlık zorunlu değildir.'
      } ${test.preparation}`,
    },
    {
      q: `${shortClean} yüksekliği ve düşüklüğü ne anlama gelir?`,
      a: `Yüksekliği: ${test.highMeaning} Düşüklüğü: ${test.lowMeaning}`,
    },
    {
      q: `${shortClean} normal değeri (referans aralığı) nedir ve neden değişir?`,
      a: `Örnek yetişkin referansı ${test.normalRange} düzeyindedir. ${whyRefVaries}`,
    },
  ];

  return { title, description, keywords, faqs };
}

export function buildTabUrl(tab: ActiveTab, testId?: string): string {
  if (tab === 'ana-sayfa') {
    return '/';
  }
  if (tab === 'tahlil-rehberi' && testId) {
    return `/tahlil/${testId}/`;
  }
  return `/bolum/${tab}/`;
}

export function buildLegacyTabUrl(tab: ActiveTab, testId?: string): string {
  if (tab === 'ana-sayfa') {
    return '/';
  }
  const params = new URLSearchParams();
  params.set('sekme', tab);
  if (tab === 'tahlil-rehberi' && testId) {
    params.set('test', testId);
  }
  return `/?${params.toString()}`;
}

export interface ResolvedRouteState {
  tab: ActiveTab;
  testId: string;
  searchQuery: string;
  isUnknownRoute: boolean;
  routeMode: 'clean' | 'legacy';
}

export function resolveRouteFromLocation(
  pathname: string,
  search: string,
  validTestIds: Set<string>
): ResolvedRouteState {
  const cleanPath = pathname.replace(/\/+$/, '') || '/';
  const params = new URLSearchParams(search);
  const sekmeParam = params.get('sekme');
  const testParam = params.get('test');
  const queryParam = params.get('q') || '';

  // 1. Clean test route: /tahlil/:id
  if (cleanPath.startsWith('/tahlil/')) {
    const id = cleanPath.slice('/tahlil/'.length).split('/')[0];
    if (id && validTestIds.has(id)) {
      return {
        tab: 'tahlil-rehberi',
        testId: id,
        searchQuery: queryParam,
        isUnknownRoute: false,
        routeMode: 'clean',
      };
    }
    return {
      tab: 'ana-sayfa',
      testId: 'alt',
      searchQuery: '',
      isUnknownRoute: true,
      routeMode: 'clean',
    };
  }

  // 2. Clean section route: /bolum/:tab
  if (cleanPath.startsWith('/bolum/')) {
    const tabSlug = cleanPath.slice('/bolum/'.length).split('/')[0];
    if (tabSlug && tabSlug in TAB_SEO_MAP) {
      return {
        tab: tabSlug as ActiveTab,
        testId: testParam && validTestIds.has(testParam) ? testParam : 'alt',
        searchQuery: queryParam,
        isUnknownRoute: false,
        routeMode: 'clean',
      };
    }
    return {
      tab: 'ana-sayfa',
      testId: 'alt',
      searchQuery: '',
      isUnknownRoute: true,
      routeMode: 'clean',
    };
  }

  // 3. Unknown top-level path
  if (cleanPath !== '/' && cleanPath !== '/index.html') {
    return {
      tab: 'ana-sayfa',
      testId: 'alt',
      searchQuery: '',
      isUnknownRoute: true,
      routeMode: 'clean',
    };
  }

  // 4. Legacy query parameters: ?sekme=...&test=...&q=...
  if (sekmeParam !== null) {
    if (!(sekmeParam in TAB_SEO_MAP)) {
      return {
        tab: 'ana-sayfa',
        testId: 'alt',
        searchQuery: '',
        isUnknownRoute: true,
        routeMode: 'legacy',
      };
    }
    if (sekmeParam === 'tahlil-rehberi' && testParam !== null && !validTestIds.has(testParam)) {
      return {
        tab: 'tahlil-rehberi',
        testId: 'alt',
        searchQuery: '',
        isUnknownRoute: true,
        routeMode: 'legacy',
      };
    }
    return {
      tab: sekmeParam as ActiveTab,
      testId: testParam && validTestIds.has(testParam) ? testParam : 'alt',
      searchQuery: queryParam,
      isUnknownRoute: false,
      routeMode: 'legacy',
    };
  }

  if (testParam !== null) {
    if (!validTestIds.has(testParam)) {
      return {
        tab: 'tahlil-rehberi',
        testId: 'alt',
        searchQuery: '',
        isUnknownRoute: true,
        routeMode: 'legacy',
      };
    }
    return {
      tab: 'tahlil-rehberi',
      testId: testParam,
      searchQuery: queryParam,
      isUnknownRoute: false,
      routeMode: 'legacy',
    };
  }

  if (queryParam) {
    return {
      tab: 'tahlil-rehberi',
      testId: 'alt',
      searchQuery: queryParam,
      isUnknownRoute: false,
      routeMode: 'legacy',
    };
  }

  return {
    tab: 'ana-sayfa',
    testId: 'alt',
    searchQuery: '',
    isUnknownRoute: false,
    routeMode: 'clean',
  };
}

function upsertMeta(attrName: 'name' | 'property', attrValue: string, content: string) {
  let el = document.head.querySelector(`meta[${attrName}="${attrValue}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href: string) {
  let link = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export function applyDocumentSeo(
  activeTab: ActiveTab,
  activeTest?: LabTestInfo | null,
  options?: { isUnknownRoute?: boolean; preserveLegacyCanonical?: boolean; currentSearch?: string }
) {
  if (typeof document === 'undefined' || typeof window === 'undefined') return;

  const baseOrigin = 'https://drkemalsonmez.com';

  if (options?.isUnknownRoute) {
    const title = 'Sayfa Bulunamadı (404) | SonmezBiyokimya';
    const description =
      'Aradığınız sayfa veya test bulunamadı. SonmezBiyokimya 86 testlik tahlil rehberine dönebilirsiniz.';
    document.title = title;
    upsertMeta('name', 'robots', 'noindex, follow');
    upsertMeta('name', 'description', description);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertCanonical(`${baseOrigin}/`);
    return;
  }

  upsertMeta('name', 'robots', 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1');

  const tabSeo = TAB_SEO_MAP[activeTab] || TAB_SEO_MAP['ne-yapar'];
  const isSpecificTest = activeTab === 'tahlil-rehberi' && Boolean(activeTest);
  const testSeo = isSpecificTest && activeTest ? getTestSeoData(activeTest) : null;

  const title = testSeo ? testSeo.title : tabSeo.title;
  const description = testSeo ? testSeo.description : tabSeo.description;
  const keywords = testSeo ? testSeo.keywords : tabSeo.keywords;
  const faqs = testSeo ? testSeo.faqs : tabSeo.faqs;

  const cleanRel = buildTabUrl(activeTab, isSpecificTest && activeTest ? activeTest.id : undefined);
  const canonicalUrl =
    options?.preserveLegacyCanonical && options.currentSearch?.includes('sekme=')
      ? `${baseOrigin}/${options.currentSearch}`
      : `${baseOrigin}${cleanRel}`;

  document.title = title;
  upsertMeta('name', 'description', description);
  upsertMeta('name', 'keywords', keywords.join(', '));
  upsertMeta('property', 'og:title', title);
  upsertMeta('property', 'og:description', description);
  upsertMeta('property', 'og:url', canonicalUrl);
  upsertMeta('name', 'twitter:title', title);
  upsertMeta('name', 'twitter:description', description);
  upsertCanonical(canonicalUrl);

  const graph: Record<string, unknown>[] = [
    {
      '@type': 'MedicalWebPage',
      '@id': `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: title,
      description,
      inLanguage: 'tr',
      author: {
        '@type': 'Person',
        name: 'Uzm. Dr. Behçet Kemal Sönmez',
        jobTitle: 'Klinik Biyokimya Uzmanı',
        email: 'mailto:sonmezbiyokimya@gmail.com',
      },
      publisher: {
        '@type': 'Organization',
        name: 'SonmezBiyokimya',
      },
      about:
        isSpecificTest && activeTest
          ? {
              '@type': 'MedicalTest',
              name: activeTest.name,
              alternateName: activeTest.shortName,
              description: `${activeTest.description} ${activeTest.clinicalSignificance}`,
              usesDevice: activeTest.tubeType,
            }
          : undefined,
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Ana Sayfa — SonmezBiyokimya',
          item: `${baseOrigin}/`,
        },
        ...(activeTab !== 'ana-sayfa'
          ? [
              {
                '@type': 'ListItem',
                position: 2,
                name: tabSeo.label,
                item: `${baseOrigin}${buildTabUrl(activeTab)}`,
              },
            ]
          : []),
        ...(isSpecificTest && activeTest
          ? [
              {
                '@type': 'ListItem',
                position: 3,
                name: `${activeTest.name} (${activeTest.shortName})`,
                item: canonicalUrl,
              },
            ]
          : []),
      ],
    },
  ];

  if (faqs.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: faqs.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.a,
        },
      })),
    });
  }

  let scriptEl = document.getElementById('dynamic-seo-jsonld') as HTMLScriptElement | null;
  if (!scriptEl) {
    scriptEl = document.createElement('script');
    scriptEl.id = 'dynamic-seo-jsonld';
    scriptEl.type = 'application/ld+json';
    document.head.appendChild(scriptEl);
  }
  scriptEl.textContent = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': graph,
  });
}
