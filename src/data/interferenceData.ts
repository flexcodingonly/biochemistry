export interface InterferenceRecord {
  id: string;
  name: string;
  category: 'Endojen Numune' | 'Pre-Analitik / Toplama' | 'İmmünokimyasal' | 'İlaç / Takviye / Klinik';
  severity: 'Kritik' | 'Yüksek' | 'Orta';
  affectedAssayTypes: string[];
  directionality: string;
  affectedTests: Array<{ id: string; label: string; impact: string }>;
  mechanism: string;
  physiologicalVsAnalytical: string;
  detectionHint: string;
  resolutionStrategy: string;
  referenceIds: string[];
}

export const INTERFERENCE_RECORDS: InterferenceRecord[] = [
  {
    id: 'hemolysis',
    name: 'Hemoliz (In-Vitro Eritrosit Parçalanması)',
    category: 'Endojen Numune',
    severity: 'Kritik',
    affectedAssayTypes: ['Spektrofotometrik (415/540 nm)', 'Kinetik Enzimatik', 'İmmünokimya (bazı cTn kitleri)'],
    directionality: 'Hücre içi analitleri yapay artırır (K⁺, LDH, AST, Folat); bazı kimyasal yöntemleri (Bilirubin, bazı insülin kitleri) düşürebilir.',
    affectedTests: [
      { id: 'potasyum', label: 'Potasyum (K⁺)', impact: 'Belirgin sahte yükselme (psödohiperkalemi)' },
      { id: 'ldh', label: 'LDH', impact: 'Şiddetli sahte yükselme (~150 kat konsantrasyon farkı)' },
      { id: 'ast', label: 'AST', impact: 'Belirgin sahte yükselme' },
      { id: 'folat', label: 'Folat', impact: 'Eksikliği gizleyecek düzeyde sahte yükselme' },
      { id: 'insulin', label: 'İnsülin', impact: 'İnsülin parçalayan enzim salınımı nedeniyle sahte düşüş' },
      { id: 'total-bilirubin', label: 'Total Bilirubin', impact: 'Diazo yönteminde optik/kimyasal negatif veya pozitif sapma' },
    ],
    mechanism:
      'İnce iğneyle zorlu kan alımı, tüpün şiddetle çalkalanması, buzla doğrudan temas veya gecikmiş santrifüj sonrası eritrosit zarları parçalanır ve hücre içi içerik (hemoglobin + enzim/iyonlar) seruma karışır.',
    physiologicalVsAnalytical:
      'Gerçek in-vivo hemolitik anemide haptoglobin düşer, retikülosit ve indirekt bilirubin birlikte yükselir; in-vitro örnek hemolizinde hasta klinik olarak stabildir ve tek başına tüpte yüksek H-indeksi saptanır.',
    detectionHint: 'Otoanalizör H-İndeksi ölçümü (415/570 nm absorbans oranı) ve santrifüj sonrası serumun pembe-kırmızı görünmesi.',
    resolutionStrategy: 'Yeni, atravmatik venöz kan alımı; hafif hemolizde etkilenmeyen testlerin yöntem eşiğine göre H-indeksi değerlendirmesi.',
    referenceIds: ['ifcc-preanalytical', 'adlm-interferences'],
  },
  {
    id: 'lipemia',
    name: 'Lipemi (Şilomikron / Trigliserid Bulanıklığı)',
    category: 'Endojen Numune',
    severity: 'Yüksek',
    affectedAssayTypes: ['Spektrofotometrik (Işık Saçılımı)', 'İndirekt ISE (Hacim Dışlama)', 'Nefelometri / Türbidimetri'],
    directionality: 'Optik absorbansı artırır veya indirekt ISE elektrolitlerini (Na⁺, Cl⁻) yapay düşürür.',
    affectedTests: [
      { id: 'sodyum', label: 'Sodyum (Na⁺)', impact: 'İndirekt ISE yönteminde sahte düşüş (psödohiponatremi)' },
      { id: 'alt', label: 'ALT / AST', impact: 'Yüksek zemin absorbansı nedeniyle hatalı okuma veya okuma hatası' },
      { id: 'amilaz', label: 'Amilaz', impact: 'Şiddetli lipemide enzim aktivitesi baskılanabilir' },
      { id: 'total-bilirubin', label: 'Bilirubin', impact: 'Işık saçılımına bağlı pozitif interferans' },
      { id: 'trigliserid', label: 'Trigliserid', impact: 'Aşırı yüksek değerlerde lineerite aşımı' },
    ],
    mechanism:
      'Şilomikron ve VLDL partikülleri 340–700 nm aralığında ışığı saçarak fotometrik tepkimeleri bozar ve sulu plazma fraksiyonunu hacmen azaltarak indirekt ISE’de seyrelme hatası doğurur.',
    physiologicalVsAnalytical:
      'Ağır hipertrigliseridemi gerçek pankreatit riski taşırken, eşlik eden düşük sodyum (indirekt ISE) gerçek hiponatremi değildir; serum ozmolalitesi normaldir.',
    detectionHint: 'Otomatik L-İndeksi yüksekliği ve serumun süt/krema benzeri bulanık görünümü.',
    resolutionStrategy: 'Elektrolitler için direkt ISE (kan gazı cihazı), diğer kimya testleri için ultrasantrifügasyon veya yüksek hızlı santrifüj + lipid berraklaştırma.',
    referenceIds: ['ifcc-preanalytical', 'adlm-interferences'],
  },
  {
    id: 'icterus',
    name: 'İkter / Hiperbilirubinemi',
    category: 'Endojen Numune',
    severity: 'Orta',
    affectedAssayTypes: ['Jaffe Kreatinin', 'Trinder Peroksidaz (H₂O₂) Yöntemleri'],
    directionality: 'Yönteme göre negatif veya pozitif kimyasal/spektral sapma yaratır.',
    affectedTests: [
      { id: 'kreatinin', label: 'Kreatinin', impact: 'Klasik Jaffe yönteminde sahte düşüş (veya sapma)' },
      { id: 'trigliserid', label: 'Trigliserid / Kolesterol', impact: 'Peroksidaz bazlı Trinder reaksiyonlarında H₂O₂ yarışmasıyla sahte düşüş' },
      { id: 'urik-asit', label: 'Ürik Asit', impact: 'Ürikaz-PAP reaksiyonunda negatif sapma' },
    ],
    mechanism:
      'Konjuge ve ankonjuge bilirubin 400–520 nm dalga boyunda güçlü ışık emer ve H₂O₂ ara ürününü tüketerek peroksidaz eşleşmeli kolorimetrik testleri azaltır.',
    physiologicalVsAnalytical:
      'Hastada gerçek kolestatik veya hepatosellüler sarılık vardır; ancak beraberinde raporlanan kreatinin veya lipid düşüklüğü klinik iyileşme değil analitik bilirubin interferansı olabilir.',
    detectionHint: 'Yüksek I-İndeksi ve koyu sarı-kahverengi serum görünümü.',
    resolutionStrategy: 'Kreatinin için enzimatik yöntem veya oran-düzeltmeli (rate-blanked) Jaffe kullanımı; I-indeks eşiğine göre seyreltme veya alternatif metot.',
    referenceIds: ['ifcc-preanalytical', 'adlm-interferences'],
  },
  {
    id: 'biotin',
    name: 'Yüksek Doz Biyotin (B7 Vitamini)',
    category: 'İlaç / Takviye / Klinik',
    severity: 'Kritik',
    affectedAssayTypes: ['Streptavidin–Biyotin İmmünokimya Platformları'],
    directionality: 'Sandviç yöntemlerde sahte DÜŞÜK (TSH, Troponin, PTH); yarışmalı yöntemlerde sahte YÜKSEK (sT4, sT3, Kortizol, Testosteron) sonuç üretir.',
    affectedTests: [
      { id: 'troponin', label: 'hs-Troponin', impact: 'Sandviç assayde tehlikeli sahte DÜŞÜK ölçüm riski (FDA uyarısı)' },
      { id: 'tsh', label: 'TSH', impact: 'Sahte DÜŞÜK ölçülerek hipertiroidiyi taklit eder' },
      { id: 'serbest-t4', label: 'Serbest T4', impact: 'Yarışmalı assayde sahte YÜKSEK çıkar' },
      { id: 'pth', label: 'PTH', impact: 'Sahte DÜŞÜK sonuç' },
      { id: 'ferritin', label: 'Ferritin', impact: 'Sahte DÜŞÜK sonuç' },
    ],
    mechanism:
      'Yüksek doz takviyelerden (5–300 mg/gün) gelen serbest biyotin, reaktifteki streptavidin kaplı manyetik partiküllere bağlanarak biyotinlenmiş antikorların bağlanmasını bloke eder.',
    physiologicalVsAnalytical:
      'Hastada klinik tirotoksikoz bulgusu olmadığı halde “düşük TSH + yüksek sT4” tablosu Graves hastalığını birebir taklit edebilir veya miyokard hasarında troponini gizleyebilir.',
    detectionHint: 'Klinik uyumsuz tiroid profili (TSH çok düşük + sT4 yüksek + nabız normal) ve ayrıntılı takviye öyküsü.',
    resolutionStrategy: 'Takviyeye 48–72 saat ara verip tekrar ölçüm veya biyotin-dirençli immünokimya platformunda analiz.',
    referenceIds: ['fda-biotin', 'adlm-interferences'],
  },
  {
    id: 'heterophile-hama',
    name: 'Heterofil Antikorlar & HAMA / HAAA',
    category: 'İmmünokimyasal',
    severity: 'Kritik',
    affectedAssayTypes: ['İki Bölgeli Sandviç İmmünokimya'],
    directionality: 'Genellikle sahte YÜKSEK sonuç (nadiren blokajla düşük).',
    affectedTests: [
      { id: 'beta-hcg', label: 'Beta-hCG', impact: 'Gereksiz kemoterapi/kürtaj riski doğuran "hayalet hCG" pozitifliği' },
      { id: 'tsh', label: 'TSH', impact: 'Normal sT4 eşliğinde uyumsuz yüksek TSH' },
      { id: 'troponin', label: 'Troponin', impact: 'Klinik korelasyonsuz kalıcı yüksek troponin' },
      { id: 'ca-125', label: 'CA-125 / CEA', impact: 'Yalancı tümör belirteci yüksekliği' },
    ],
    mechanism:
      'Hastadaki insan anti-hayvan antikorları (HAMA/HAAA) veya romatoid faktör gibi polireaktif antikorlar, antijen olmasa bile yakalama ve sinyal antikorlarını birbirine köprüler.',
    physiologicalVsAnalytical:
      'Endokrin veya onkolojik patoloji yoktur; antikorun kendisi yalnızca immunoassay mimarisinde sinyal köprüsü kurmaktadır.',
    detectionHint: 'İdrar testi negatifken kanda sürekli pozitif hCG; lineer olmayan seri dilüsyonlar.',
    resolutionStrategy: 'Heterofil blokör tüpleriyle işlem (HBT), PEG çöktürme, alternatif üretici platformunda tekrar veya LC-MS/MS.',
    referenceIds: ['adlm-interferences'],
  },
  {
    id: 'macroprolactin',
    name: 'Makroprolaktinemi (Big-Big Prolaktin)',
    category: 'İmmünokimyasal',
    severity: 'Yüksek',
    affectedAssayTypes: ['İmmünokimya Prolaktin Kitleri (Kitlere Göre Değişken Reaktivite)'],
    directionality: 'Toplam serum prolaktinini sahte YÜKSEK gösterir.',
    affectedTests: [
      { id: 'prolaktin', label: 'Prolaktin', impact: 'Klinik belirtisiz 40–150+ ng/mL düzeyinde sahte yükseklik' },
    ],
    mechanism:
      'Monomerik (23 kDa) biyolojik aktif prolaktinin IgG otoantikorlarına bağlanarak ~150–170 kDa ağırlığında dev kompleksler oluşturmasıdır; böbrek klirensi yavaşladığı için kanda birikir ancak damar dışına geçip hipofiz/meme dokusunu uyaramaz.',
    physiologicalVsAnalytical:
      'Gerçek prolaktinomada adet kesilmesi/galaktore ve görme alanı bulgusu eşlik eder; makroprolaktinemide hasta genellikle asemptomatiktir ve gereksiz dopamin agonisti/hipofiz MR riski doğar.',
    detectionHint: 'Yüksek prolaktin saptanan ancak galaktore/amenoresi olmayan hastalar.',
    resolutionStrategy: '%25 Polietilen Glikol (PEG 6000) çöktürmesi ile monomerik (geri kazanım %40-60 altıysa makroprolaktin ağırlıklı) prolaktinin raporlanması.',
    referenceIds: ['adlm-interferences'],
  },
  {
    id: 'macroenzymes',
    name: 'Makroenzimler (Makro-AST, Makro-CK, Makroamilaz)',
    category: 'İmmünokimyasal',
    severity: 'Yüksek',
    affectedAssayTypes: ['Kinetik Enzim Aktivite Ölçümleri', 'CK-MB İmmünoinhibisyon'],
    directionality: 'Yalnızca izole tek bir enzim aktivitesinde kalıcı sahte yükselme.',
    affectedTests: [
      { id: 'ast', label: 'AST', impact: 'ALT ve GGT tamamen normalken kalıcı izole AST yüksekliği' },
      { id: 'ck-mb', label: 'CK-MB', impact: 'İmmünoinhibisyon yönteminde CK-MB > Total CK paradoksu!' },
      { id: 'amilaz', label: 'Amilaz', impact: 'Lipaz ve idrar amilazı normalken/düşükken yüksek serum amilazı' },
    ],
    mechanism:
      'Enzim molekülleri immünoglobulinlerle (IgG/IgA) kompleks oluşturduğunda glomerüllerden süzülemez ve yarı ömürleri uzayarak plazmada birikir.',
    physiologicalVsAnalytical:
      'Karaciğer, kalp veya pankreas doku hasarı yoktur; yalnızca dolaşımdan temizlenemeyen zararsız bir enzim-antikor kompleksi mevcuttur.',
    detectionHint: 'İzole, stabil seyreden tek enzim yüksekliği ve klinik/radyolojik bulgu yokluğu (makroamilazemide idrar amilazı düşüktür).',
    resolutionStrategy: 'PEG çöktürme testi, CK-MB Mass (kütle) ölçümü veya enzim elektroforezi.',
    referenceIds: ['adlm-interferences'],
  },
  {
    id: 'hook-effect',
    name: 'Yüksek Doz Hook Etkisi (Prozon Etkisi)',
    category: 'İmmünokimyasal',
    severity: 'Kritik',
    affectedAssayTypes: ['Tek Basamaklı Sandviç İmmünokimya'],
    directionality: 'Aşırı yüksek antijen düzeylerinde PARADOKSAL DÜŞÜK sonuç üretir.',
    affectedTests: [
      { id: 'prolaktin', label: 'Prolaktin', impact: 'Dev prolaktinomada (>2000 ng/mL) sahte hafif yüksek/normal değer!' },
      { id: 'beta-hcg', label: 'Beta-hCG', impact: 'Mol gebelik / koryokarsinomda sahte düşük veya negatif idrar hCG' },
      { id: 'ferritin', label: 'Ferritin', impact: 'Hemofagositik sendromda ekstrem değerlerde basıklanma' },
      { id: 'psa', label: 'PSA / Tümör Belirteçleri', impact: 'Yaygın metastatik yükte beklenenden düşük sonuç' },
    ],
    mechanism:
      'Tek adımlı sandviç reaksiyonda aşırı miktardaki analit hem katı faz yakalama antikorunu hem de işaretli antikorları ayrı ayrı doyurur; böylece sandviç köprüsü oluşamaz ve sinyal düşer.',
    physiologicalVsAnalytical:
      'Görüntülemede 4 cm dev hipofiz tümörü varken prolaktinin 35 ng/mL çıkması klinisyeni yanlış tanıya (non-fonksiyonel adenom ameliyatına) sürükleyebilir.',
    detectionHint: 'Görüntüleme/klinik tümör yükü ile laboratuvar değeri arasında aşırı uyumsuzluk.',
    resolutionStrategy: 'Örneğin 1:10 ve 1:100 otomatik/manuel seyreltme (dilüsyon) ile yeniden çalışılması; dilüsyon sonrası değer dramatik fırlar.',
    referenceIds: ['adlm-interferences'],
  },
  {
    id: 'paraproteinemia',
    name: 'Paraproteinemi (Monoklonal Gammapati / IgM-IgG)',
    category: 'Endojen Numune',
    severity: 'Yüksek',
    affectedAssayTypes: ['Fotometrik Çökelme / Türbidite', 'İndirekt ISE'],
    directionality: 'Fosfat, bilirubin, HDL veya kalsiyumda sahte artış ya da azalma; total proteinde beklenmedik pıhtılaşma/jelasyon.',
    affectedTests: [
      { id: 'fosfor', label: 'İnorganik Fosfor', impact: 'İnorganik fosfat normal olsa bile asidik molibdat çökelmesiyle sahte aşırı hiperphosphatemia (>8-12 mg/dL)' },
      { id: 'total-bilirubin', label: 'Total/Direkt Bilirubin', impact: 'Çökelmeye bağlı bulanıklıkla yalancı yükselme' },
      { id: 'sodyum', label: 'Sodyum (Na⁺)', impact: 'Yüksek protein hacmi nedeniyle indirekt ISE’de psödohiponatremi' },
      { id: 'hdl', label: 'HDL Kolesterol', impact: 'Bazı direkt yöntemlerde yalancı çok düşük HDL (<5 mg/dL)' },
    ],
    mechanism:
      'Multipl miyelom veya Waldenström makroglobulinemisindeki aşırı monoklonal IgG/IgM antikorları asidik ya da iyonik güç değişimi yaratan reaktiflerde mikro-çökelek oluşturur ve reaksiyon eğrisini bozar.',
    physiologicalVsAnalytical:
      'Hasta asemptomatikken “akut tümör lizisi düşündüren 11 mg/dL fosfor + normal kalsiyum ve böbrek” tablosu aslında yalnızca paraprotein çökelmesidir.',
    detectionHint: 'Yüksek Total Protein + tersine dönmüş A/G oranı, kalsiyumla uyumsuz dev fosfor ve cihaz reaksiyon eğrisi alarmı.',
    resolutionStrategy: 'Protein uzaklaştırma (deproteinizasyon), serum dilüsyonu, direkt ISE ve serum protein elektroforezi önerisi.',
    referenceIds: ['adlm-interferences'],
  },
  {
    id: 'ascorbic-acid',
    name: 'Askorbik Asit (Yüksek Doz C Vitamini)',
    category: 'İlaç / Takviye / Klinik',
    severity: 'Orta',
    affectedAssayTypes: ['Trinder Peroksidaz (H₂O₂) Testleri', 'İdrar Kimyasal Çubukları'],
    directionality: 'H₂O₂ aracılı testlerde ve idrar striplerinde SAHTE DÜŞÜK / YALANCI NEGATİF sonuç.',
    affectedTests: [
      { id: 'idrar-ph-keton', label: 'İdrar Çubuğu (Kan/Glukoz)', impact: 'Mikroskobik hematüri veya glukozüri varken yalancı negatif strip' },
      { id: 'glukoz', label: 'Glukoz (Glukoz Oksidaz)', impact: 'H₂O₂ tüketimi ile sahte düşük glukoz (Heksokinaz etkilenmez)' },
      { id: 'trigliserid', label: 'Trigliserid / Kolesterol / Ürik Asit', impact: 'Yüksek IV C vitamini sonrası hafif-orta negatif sapma' },
    ],
    mechanism:
      'Güçlü indirgeyici antioksidan olan askorbik asit, reaksiyon sırasında üretilen hidrojen peroksiti (H₂O₂) kromojenden önce tüketerek renk gelişimini engeller.',
    physiologicalVsAnalytical:
      'İdrar sediment mikroskopisinde eritrositler görülürken kimyasal çubuğun kan için negatif çıkması doğrudan C vitamini interferansına işaret eder.',
    detectionHint: 'İdrar mikroskopisi ile strip uyumsuzluğu; yüksek doz IV/oral C vitamini öyküsü.',
    resolutionStrategy: 'Askorbat dirençli idrar stribi, heksokinaz glukoz metodu veya askorbat atılımından sonra tekrar.',
    referenceIds: ['ifcc-preanalytical', 'adlm-interferences'],
  },
  {
    id: 'venous-stasis',
    name: 'Uzun Süreli Turnike / Venöz Staz & Postür',
    category: 'Pre-Analitik / Toplama',
    severity: 'Yüksek',
    affectedAssayTypes: ['Tüm Protein Bazlı ve Proteine Bağlı Analitler'],
    directionality: 'Büyük moleküller ve proteine bağlı analitlerde yalancı yükselme (%5–15).',
    affectedTests: [
      { id: 'kalsiyum', label: 'Total Kalsiyum', impact: 'Albümin artışına bağlı sahte hiperkalsemi' },
      { id: 'albumin', label: 'Albümin / Total Protein', impact: 'Damar dışı sıvı kaçağı nedeniyle hemokonsantrasyon' },
      { id: 'potasyum', label: 'Potasyum (K⁺)', impact: 'Kas pompalaması eşlik ederse belirgin yükselme' },
      { id: 'total-kolesterol', label: 'Lipidler / Enzimler', impact: 'Postür (ayakta vs yatar) + turnike ile %8-12 artış' },
    ],
    mechanism:
      'Turnike 1 dakikayı aştığında artan hidrostatik basınç suyu ve küçük elektrolitleri dokulara iter; ancak proteinler ve proteine bağlı moleküller damar içinde yoğunlaşır.',
    physiologicalVsAnalytical:
      'Hastada gerçek paratiroid veya protein hastalığı yoktur; kan alım tekniği düzeltildiğinde değer bazale iner.',
    detectionHint: 'Albümin ve kalsiyumun eş zamanlı sınırdan hafif yukarı çıkması.',
    resolutionStrategy: 'Turnikeyi iğne damara girer girmez (<60 sn) çözmek; standart 15 dk oturur pozisyon sonrası kan almak.',
    referenceIds: ['ifcc-preanalytical'],
  },
  {
    id: 'edta-contamination',
    name: 'K2/K3-EDTA Tüp Kontaminasyonu (Sıra Hatası)',
    category: 'Pre-Analitik / Toplama',
    severity: 'Kritik',
    affectedAssayTypes: ['Tüm Biyokimya Analizörleri'],
    directionality: 'Potasyum aşırı YÜKSEK (>8–15 mmol/L); Kalsiyum, Magnezyum ve ALP sıfıra yakın DÜŞÜK.',
    affectedTests: [
      { id: 'potasyum', label: 'Potasyum (K⁺)', impact: 'Yaşamla bağdaşmayan düzeylerde yalancı aşırı yükseklik' },
      { id: 'kalsiyum', label: 'Kalsiyum (Ca²⁺)', impact: 'EDTA şelasyonu nedeniyle < 2.0 mg/dL (kritik düşük)' },
      { id: 'magnezyum', label: 'Magnezyum (Mg²⁺)', impact: 'EDTA şelasyonu ile aşırı düşüş' },
      { id: 'alp', label: 'Alkalen Fosfataz (ALP)', impact: 'Zn²⁺/Mg²⁺ kofaktör bağlanmasıyla aktivitenin çökmesi' },
    ],
    mechanism:
      'Mor kapaklı hemogram tüpündeki potasyum-EDTA’nın iğne ucuyla veya boşaltma yoluyla sarı biyokimya tüpüne bulaşması, kofaktör metalleri şelatlar ve potasyumu aşırı yükseltir.',
    physiologicalVsAnalytical:
      'K⁺ 11 mmol/L ve Ca 1.5 mg/dL olan uyanık, EKG’si normal bir hastada tablo kesinlikle EDTA bulaşıdır; acil kalsiyum/insülin tedavisi öncesi fark edilmesi hayati önem taşır.',
    detectionHint: 'Aynı anda aşırı K↑ + sıfıra yakın Ca↓↓ + düşük Mg/ALP üçlüsü (Laboratuvarda EDTA ölçümüyle de doğrulanabilir).',
    resolutionStrategy: 'Tüp sırasına (order of draw: önce jelli/düz biyokimya veya sitrat, en son mor EDTA) uyulması ve taze yeni kan alınması.',
    referenceIds: ['ifcc-preanalytical', 'iso-15189'],
  },
  {
    id: 'delayed-separation',
    name: 'Santrifüj Gecikmesi (Glikoliz & Hücre Sızıntısı)',
    category: 'Pre-Analitik / Toplama',
    severity: 'Yüksek',
    affectedAssayTypes: ['Serum / Tam Kan Gecikmeli Çalışma'],
    directionality: 'Glukoz DÜŞER; Potasyum, Fosfor, LDH ve Amonyak YÜKSELİR.',
    affectedTests: [
      { id: 'glukoz', label: 'Glukoz', impact: 'Oda ısısında saatte ~%5–7 düşüş (yalancı hipoglisemi)' },
      { id: 'potasyum', label: 'Potasyum', impact: 'Na/K-ATPaz pompası yavaşladıkça saatler içinde kademeli artış' },
      { id: 'amonyak', label: 'Amonyak', impact: 'Soğuk zincir bozulursa dakikalar içinde yapay yükselme' },
      { id: 'homosistein', label: 'Homosistein', impact: 'Eritrositlerden salınımla saatte %10 sahte artış' },
    ],
    mechanism:
      'Santrifüj edilmemiş tam kan tüpünde canlı eritrositler ve lökositler glukozu tüketmeye, laktat/amonyak/homosistein üretmeye ve soğutulan tüpte potasyum sızdırmaya devam eder.',
    physiologicalVsAnalytical:
      'Asemptomatik ayaktan hastada çıkan 45 mg/dL glukoz genellikle hipoglisemi değil, merkeze geç ulaşan tüpteki glikolizdir.',
    detectionHint: 'Tüp alım saati ile laboratuvara kabul/santrifüj saati arasındaki farkın >2 saat olması.',
    resolutionStrategy: 'Alımdan sonra 30–60 dakika içinde santrifüj; glukoz için NaF veya sitratlı glikoliz inhibitörü tüp, amonyak/homosistein için buzlu taşıma.',
    referenceIds: ['ifcc-preanalytical'],
  },
  {
    id: 'iv-dilution',
    name: 'Damar İçi Sıvı / Kateter Kontaminasyonu',
    category: 'Pre-Analitik / Toplama',
    severity: 'Kritik',
    affectedAssayTypes: ['Tüm Rutin Analizler'],
    directionality: 'Verilen solüsyonun içeriğini aşırı YÜKSEK, diğer tüm kan değerlerini seyrelmiş (DÜŞÜK) gösterir.',
    affectedTests: [
      { id: 'glukoz', label: 'Glukoz', impact: 'Dekstroz takılı koldan kan alınırsa >600-1000 mg/dL sahte hiperglisemi' },
      { id: 'kreatinin', label: 'Kreatinin / Albümin', impact: 'Tüm diğer analitlerin aniden %30-50 seyrelmesi (Delta Check alarmı)' },
      { id: 'sodyum', label: 'Sodyum / Klor', impact: 'İzotonik NaCl infüzyonunda yapay yükselme veya seyrelme' },
    ],
    mechanism:
      'İnfüzyon giden venöz hattın proksimalinden veya serum kapatılmadan kan çekilmesi.',
    physiologicalVsAnalytical:
      'Diyabeti olmayan hastada tek ölçümlük 900 mg/dL glukoz eşliğinde albümin, kreatinin ve hemoglobinin birden yarıya düşmesi seyrelme artefaktıdır.',
    detectionHint: 'Çoklu analitte ani eş zamanlı düşüş + tek bir sıvı bileşeninde ekstrem sıçrama (Delta Check).',
    resolutionStrategy: 'Karşı koldan veya infüzyon durdurulup yeterli ölü boşluk atıldıktan sonra yeniden kan alma.',
    referenceIds: ['ifcc-preanalytical', 'clsi-gp47'],
  },
  {
    id: 'contrast-media',
    name: 'Kontrast Madde (Gadolinyum & İyotlu Kontrast)',
    category: 'İlaç / Takviye / Klinik',
    severity: 'Orta',
    affectedAssayTypes: ['Kalorimetrik Kalsiyum (o-CPC / Arsenazo)', 'Kapiller Elektroforez'],
    directionality: 'Lineer Gadodiamid sonrası sahte DÜŞÜK kalsiyum; iyotlu kontrast sonrası sahte protein bandı/dansite artışı.',
    affectedTests: [
      { id: 'kalsiyum', label: 'Total Kalsiyum', impact: 'Bazı MR kontrast maddeleriyle o-CPC yönteminde sahte kritik hipokalsemi' },
      { id: 'idrar-dansite', label: 'İdrar Dansitesi', impact: 'Refraktometrede >1.040 aşırı yüksek özgül ağırlık' },
    ],
    mechanism:
      'Şelattan ayrılan kontrast ajanları kolorimetrik kalsiyum boyasıyla bağlanarak reaksiyonu engeller veya idrarda optik kırılma indisini artırır.',
    physiologicalVsAnalytical:
      'Hastada Chvostek/tetani bulgusu ve EKG QT uzaması yoktur; iyonize kalsiyum normaldir.',
    detectionHint: 'MR/BT çekiminden sonraki ilk 24 saatte izole şaşırtıcı total kalsiyum düşüklüğü.',
    resolutionStrategy: 'İyonize kalsiyum veya Arsenazo III/NM-BAPTA metodu; kontrast sonrası bekleme.',
    referenceIds: ['adlm-interferences'],
  },
  {
    id: 'pseudohyperkalemia',
    name: 'Psödohiperkalemi (Hücresel / Soğuk / Trombositoz)',
    category: 'Pre-Analitik / Toplama',
    severity: 'Kritik',
    affectedAssayTypes: ['Serum Potasyumu'],
    directionality: 'Serum potasyumunu sahte YÜKSEK gösterir; plazma ve tam kanda normaldir.',
    affectedTests: [
      { id: 'potasyum', label: 'Potasyum (K⁺)', impact: 'Trombosit >500.000, KLL lökositozu veya kışın soğuk kargo sırasında sahte >6.0 mmol/L' },
    ],
    mechanism:
      'Tüp pıhtılaşırken aşırı sayıdaki trombositlerden potasyum salınır veya KLL hastalarında kırılgan lökositler mekanik baskı/soğuk nedeniyle parçalanır.',
    physiologicalVsAnalytical:
      'Gerçek hiperkalemide EKG’de sivri T dalgası vardır; psödohiperkalemide EKG tamamen normaldir ve gereksiz potasyum düşürücü tedavi hastayı hipokalemiye sokabilir.',
    detectionHint: 'Hemoliz yokken yüksek trombosit/lökosit sayısı + normal EKG.',
    resolutionStrategy: 'Pıhtılaşmayı beklemeyen Lityum-Heparinli plazma veya hemen ölçülen tam kan (kan gazı cihazı) ile karşılaştırma.',
    referenceIds: ['ifcc-preanalytical', 'clsi-gp47'],
  },
  {
    id: 'pseudohyponatremia',
    name: 'Psödohiponatremi (İndirekt ISE Hacim Etkisi)',
    category: 'Endojen Numune',
    severity: 'Yüksek',
    affectedAssayTypes: ['İndirekt İyon Selektif Elektrot (Otoanalizör)'],
    directionality: 'Serum sodyumunu (Na⁺) sahte DÜŞÜK gösterir.',
    affectedTests: [
      { id: 'sodyum', label: 'Sodyum (Na⁺)', impact: 'Ağır hiperlipidemi veya miyelomda yapay 120–130 mmol/L ölçümü' },
      { id: 'klor', label: 'Klor (Cl⁻)', impact: 'Benzer şekilde hafif negatif sapma' },
    ],
    mechanism:
      'Rutin otoanalizörler örneği sabit hacimde ön-seyreltme yaparak okur (İndirekt ISE). Plazma normalde %93 su iken aşırı lipid/protein bu oranı %80’e düşürürse sabit hacimde daha az su ve sodyum çekilir.',
    physiologicalVsAnalytical:
      'Gerçek hiponatremide plazma ozmolalitesi düşüktür; psödohiponatremide ölçülen ozmolalite NORMALDİR ve hasta semptomsuzdur.',
    detectionHint: 'Lipemi / Total Protein > 10 g/dL ile birlikte normal ölçülen ozmolalite.',
    resolutionStrategy: 'Seyreltme yapmayan Direkt ISE (kan gazı analizörü) ile sodyum doğrulaması.',
    referenceIds: ['adlm-interferences', 'ifcc-preanalytical'],
  },
];
