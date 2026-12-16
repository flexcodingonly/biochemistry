import { LabTestInfo, Molecule3DData, QuizQuestion } from '../types';
import { LAB_REFERENCE_CATALOG } from './labReferenceData';

export const LAB_TESTS: LabTestInfo[] = LAB_REFERENCE_CATALOG;

export const MOLECULES_3D: Molecule3DData[] = [
  {
    id: 'glucose',
    name: 'D-Glukoz',
    formula: 'C₆H₁₂O₆',
    category: 'Karbonhidrat Metabolizması',
    description: 'Canlı hücrelerin temel hücresel yakıtı. Beyin ve eritrositler için vazgeçilmez enerji kaynağıdır.',
    clinicalRole: 'Diyabet, insülin direnci ve metabolik takipte ölçülen en yaygın kan biyokimyası molekülüdür.',
    atoms: [
      { element: 'C', x: 0.0, y: 1.2, z: 0.0 },
      { element: 'C', x: 1.1, y: 0.4, z: 0.3 },
      { element: 'C', x: 0.9, y: -1.0, z: -0.2 },
      { element: 'C', x: -0.4, y: -1.4, z: 0.3 },
      { element: 'C', x: -1.4, y: -0.4, z: -0.2 },
      { element: 'O', x: -0.9, y: 0.9, z: 0.2 },
      { element: 'O', x: 2.2, y: 0.8, z: -0.4 },
      { element: 'O', x: 1.9, y: -1.8, z: 0.4 },
      { element: 'O', x: -0.6, y: -2.6, z: -0.4 },
      { element: 'C', x: -2.8, y: -0.8, z: 0.2 },
      { element: 'O', x: -3.6, y: 0.2, z: -0.3 },
      { element: 'H', x: 0.3, y: 2.1, z: -0.4 },
      { element: 'O', x: 0.2, y: 1.4, z: 1.4 },
      { element: 'H', x: 1.0, y: 1.9, z: 1.4 }
    ],
    bonds: [
      [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0],
      [1, 6], [2, 7], [3, 8], [4, 9], [9, 10], [0, 11], [0, 12], [12, 13]
    ]
  },
  {
    id: 'heme',
    name: 'Hem Grubu (Protoporfirin IX + Fe²⁺)',
    formula: 'C₃₄H₃₂FeN₄O₄',
    category: 'Solunum & Gaz Taşınması',
    description: 'Hemoglobin ve miyoglobinin kalbinde yer alan, merkezinde demir iyonu barındıran halkasal porfirin yapısıdır.',
    clinicalRole: 'Akciğerlerden dokulara oksijen (O₂) taşınması, anemi ve demir metabolizması biyokimyasının temel taşıdır.',
    atoms: [
      { element: 'Fe', x: 0.0, y: 0.0, z: 0.0 },
      { element: 'N', x: 1.4, y: 0.0, z: 0.0 },
      { element: 'N', x: 0.0, y: 1.4, z: 0.0 },
      { element: 'N', x: -1.4, y: 0.0, z: 0.0 },
      { element: 'N', x: 0.0, y: -1.4, z: 0.0 },
      { element: 'C', x: 2.2, y: 0.9, z: 0.0 },
      { element: 'C', x: 2.2, y: -0.9, z: 0.0 },
      { element: 'C', x: 0.9, y: 2.2, z: 0.0 },
      { element: 'C', x: -0.9, y: 2.2, z: 0.0 },
      { element: 'C', x: -2.2, y: 0.9, z: 0.0 },
      { element: 'C', x: -2.2, y: -0.9, z: 0.0 },
      { element: 'C', x: 0.9, y: -2.2, z: 0.0 },
      { element: 'C', x: -0.9, y: -2.2, z: 0.0 },
      { element: 'O', x: 0.0, y: 0.0, z: 1.6 },
      { element: 'O', x: 0.0, y: 0.8, z: 2.4 }
    ],
    bonds: [
      [0, 1], [0, 2], [0, 3], [0, 4],
      [1, 5], [1, 6], [2, 7], [2, 8],
      [3, 9], [3, 10], [4, 11], [4, 12],
      [5, 7], [8, 9], [10, 12], [11, 6],
      [0, 13], [13, 14]
    ]
  },
  {
    id: 'cholesterol',
    name: 'Kolesterol',
    formula: 'C₂₇H₄₆O',
    category: 'Lipid & Steroid Biyokimyası',
    description: 'Hücre zarının esnekliğini sağlayan, steroid hormonların (kortizol, östrojen, testosteron) ve D vitamininin ana öncülüdür.',
    clinicalRole: 'Lipid panelinde kardiyovasküler aterom plağı riskinin hesaplanmasında en kritik moleküldür.',
    atoms: [
      { element: 'C', x: -2.4, y: 0.0, z: 0.0 },
      { element: 'C', x: -1.7, y: 1.2, z: 0.2 },
      { element: 'C', x: -0.2, y: 1.1, z: -0.1 },
      { element: 'C', x: 0.4, y: -0.1, z: 0.1 },
      { element: 'C', x: -0.3, y: -1.3, z: -0.2 },
      { element: 'C', x: -1.8, y: -1.2, z: 0.0 },
      { element: 'O', x: -3.8, y: 0.1, z: 0.0 },
      { element: 'C', x: 1.9, y: 0.0, z: 0.1 },
      { element: 'C', x: 2.5, y: 1.3, z: -0.1 },
      { element: 'C', x: 3.9, y: 1.2, z: 0.0 },
      { element: 'C', x: 4.3, y: -0.2, z: 0.2 },
      { element: 'C', x: 5.8, y: -0.5, z: 0.0 }
    ],
    bonds: [
      [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0],
      [0, 6], [3, 7], [7, 8], [8, 9], [9, 10], [10, 11]
    ]
  },
  {
    id: 'atp',
    name: 'Adenozin Trifosfat (ATP)',
    formula: 'C₁₀H₁₆N₅O₁₃P₃',
    category: 'Hücresel Biyoenerjetik',
    description: 'Hücrenin evrensel enerji para birimidir. Kas kasılmasından aktif taşımaya kadar tüm yaşamsal işlevleri finanse eder.',
    clinicalRole: 'Mitokondriyal biyokimya, iskemi-reperfüzyon ve hücresel canlılığın merkezindedir.',
    atoms: [
      { element: 'P', x: 2.2, y: 0.0, z: 0.0 },
      { element: 'O', x: 2.2, y: 1.4, z: 0.0 },
      { element: 'P', x: 0.8, y: -0.6, z: 0.0 },
      { element: 'O', x: 0.8, y: -2.0, z: 0.0 },
      { element: 'P', x: -0.6, y: 0.2, z: 0.0 },
      { element: 'O', x: -0.6, y: 1.6, z: 0.0 },
      { element: 'O', x: -1.9, y: -0.4, z: 0.0 },
      { element: 'C', x: -3.0, y: 0.2, z: 0.0 },
      { element: 'N', x: -4.2, y: -0.5, z: 0.0 },
      { element: 'C', x: -5.0, y: 0.6, z: 0.0 }
    ],
    bonds: [
      [0, 1], [0, 2], [2, 3], [2, 4], [4, 5], [4, 6], [6, 7], [7, 8], [8, 9]
    ]
  },
  {
    id: 'creatinine',
    name: 'Kreatinin',
    formula: 'C₄H₇N₃O',
    category: 'Azot Metabolizması & Renal Fonksiyon',
    description: 'Kaslardaki kreatin fosfatın enzimatik olmayan spontan parçalanmasıyla sabit hızda üretilen halkasal bileşik.',
    clinicalRole: 'Böbrek glomerüllerinden serbestçe süzüldüğü için renal klirensin ve böbrek sağlığının birincil ölçütüdür.',
    atoms: [
      { element: 'C', x: 0.0, y: 1.1, z: 0.0 },
      { element: 'N', x: 1.1, y: 0.3, z: 0.0 },
      { element: 'C', x: 0.7, y: -1.0, z: 0.0 },
      { element: 'N', x: -0.7, y: -0.8, z: 0.0 },
      { element: 'C', x: -1.0, y: 0.6, z: 0.0 },
      { element: 'O', x: 0.1, y: 2.3, z: 0.0 },
      { element: 'N', x: 1.5, y: -2.0, z: 0.0 }
    ],
    bonds: [
      [0, 1], [1, 2], [2, 3], [3, 4], [4, 0],
      [0, 5], [2, 6]
    ]
  }
];

export const LAB_WORKFLOW_STEPS = [
  {
    step: 1,
    phase: 'Pre-Analitik Evre (%60-70 Hata Kaynağı)',
    title: 'Örnek Alma & Hasta Hazırlığı',
    color: 'from-amber-500 to-orange-500',
    description: 'Hastanın doğru açlık süresi, doğru kan tüpü seçimi (jelli sarı, EDTA mor, sitrat mavi), uygun barkodlama ve turnikenin 1 dakikadan fazla tutulmaması.',
    importance: 'Laboratuvar hatalarının %70’e yakını bu aşamada yaşanır. Hemoliz (eritrosit patlaması) potasyum ve enzim sonuçlarını sahte biçimde yükseltebilir.'
  },
  {
    step: 2,
    phase: 'Pre-Analitik / Transfer',
    title: 'Santrifüj & Numune Ayrıştırma',
    color: 'from-cyan-500 to-blue-500',
    description: 'Kan tüpleri kontrollü hız ve sürede (genelde 3500 rpm, 10 dakika) santrifüj edilerek hücresel kısımlar altta kalır ve berrak sarı serum ayrıştırılır.',
    importance: 'Yetersiz santrifüj veya pıhtılaşmanın tamamlanmaması analizör iğnelerini tıkayabilir ve yanlış ölçümlere yol açabilir.'
  },
  {
    step: 3,
    phase: 'Analitik Evre',
    title: 'Yüksek Teknolojili Otoanalizörler',
    color: 'from-blue-600 to-indigo-600',
    description: 'Fotometrik, iyon selektif elektrot (ISE) ve kemilüminesans immünokimya yöntemleriyle saatte binlerce parametre mikrolitre seviyesinde ölçülür.',
    importance: 'Her sabah kalibrasyon ve en az iki seviyeli İç Kalite Kontrol (IQC) yapılarak cihazların kesinliği (CV%) ve doğruluğu (Bias%) denetlenir.'
  },
  {
    step: 4,
    phase: 'Post-Analitik Evre',
    title: 'Delta Check & Uzman Hekim Onayı',
    color: 'from-emerald-500 to-teal-600',
    description: 'Klinik Biyokimya Uzmanı Dr. Behçet Kemal Sönmez ve uzman ekip tarafından sonuçlar hastanın eski tahlilleriyle (Delta Check) ve klinik verilerle karşılaştırılır.',
    importance: 'Kritik değerler (örneğin Potasyum > 6.0 mEq/L) anında hastayı takip eden hekime telefonla bildirilir ve hayat kurtarıcı müdahale başlatılır.'
  }
];

export const MYTH_BUSTER_QUIZ: QuizQuestion[] = [
  {
    id: 1,
    question: 'Kan vermeden önceki gece ve sabah sadece su içmek test sonucunu bozar mı?',
    options: [
      'Evet, su içmek kanı sulandırır ve tüm testleri sıfırlar.',
      'Hayır, su içilebilir (hatta hafif susuzluğu önler); ancak çay, kahve, meyve suyu ve sigara kesinlikle tüketilmemelidir.',
      'Sadece maden suyu içilmelidir.',
      'Testten 24 saat önce hiçbir sıvı alınmamalıdır.'
    ],
    correctIndex: 1,
    explanation: 'Açlık gereken kan tahlillerinde su içmek serbesttir. Hatta aşırı susuz kalmak damar bulmayı zorlaştırır ve bazı konsantrasyonları yapay yükseltebilir. Ancak şekersiz de olsa çay/kahve metabolik enzimleri uyarır.'
  },
  {
    id: 2,
    question: 'Vitamin D seviyesi ne kadar yüksek olursa o kadar sağlıklı mıyız?',
    options: [
      'Evet, D vitamini fazlası idrarla atılır, zararı yoktur.',
      'Hayır! D vitamini yağda erir ve vücutta birikir. >100-150 ng/mL düzeylerinde kanda kalsiyumu tehlikeli yükselterek böbrek taşı ve damar kireçlenmesine yol açabilir.',
      'Sadece kış aylarında sınırsız alınabilir.',
      'D vitamininin tahlille ölçülmesine hiç gerek yoktur.'
    ],
    correctIndex: 1,
    explanation: 'D vitamini suda değil yağda çözünen bir sekosteroiddir. Kendi kendine yüksek doz ampul içmek toksisiteye (hiperkalsemi, böbrek yetmezliği) neden olabilir. Mutlaka hekim kontrolünde ölçülerek alınmalıdır.'
  },
  {
    id: 3,
    question: 'Tahlil sonucunda çıkan kırmızı bir "Yüksek" veya "Düşük" işareti tek başına kesin bir hastalık mıdır?',
    options: [
      'Evet, tek bir yüksek değer o organda kesin iflas olduğunu gösterir.',
      'Hayır! Referans aralıkları sağlıklı nüfusun %95’ini kapsar; biyolojik varyasyon, stres, açlık süresi veya geçici faktörler etkileyebilir. Mutlaka doktor klinik muayeneyle birleştirir.',
      'Laboratuvar cihazları her zaman hata yapar.',
      'Sadece röntgen çekilirse doğrulanır.'
    ],
    correctIndex: 1,
    explanation: 'Laboratuvar sonuçları matematiksel birer rehberdir; klinik tanı değildir. Doktorunuz şikayetiniz, fizik muayeneniz ve geçmişinizle birleştirerek anlamlandırır.'
  },
  {
    id: 4,
    question: 'Neden Tiroid (TSH) ve Kortizol gibi hormon testlerinin sabah verilmesi istenir?',
    options: [
      'Laboratuvar çalışanları sabah daha az meşgul olduğu için.',
      'Hormonlar 24 saatlik sirkadiyen (biyolojik) ritme sahiptir; Kortizol sabah zirve yapar, TSH öğleden sonra düşüşe geçebilir. Standart referans sabah değerlerine göredir.',
      'Öğleden sonra kan tüpleri bittiği için.',
      'Hormonlar sadece güneş ışığında kanda dolaşır.'
    ],
    correctIndex: 1,
    explanation: 'Vücudumuzun biyolojik saati hormon salgısını anlık yönetir. Özellikle Kortizol sabah 08:00 civarında en yüksek seviyededir; bu nedenle sabah referans aralıklarıyla karşılaştırılmalıdır.'
  }
];

export const TUBE_GUIDE = [
  {
    color: 'Sarı / Kırmızı',
    additive: 'Jelli / Pıhtı Aktivatörlü',
    tests: 'Rutin Biyokimya (Glukoz, Üre, Kreatinin, Karaciğer enzimleri, Elektrolitler, Hormonlar, Vitaminler, Kardiyak belirteçler)',
    process: 'Kanın pıhtılaşması beklenir, santrifüjle üstteki sarı serum ayrıştırılır.'
  },
  {
    color: 'Mor (Lavanta)',
    additive: 'K₂EDTA (Antikoagülan)',
    tests: 'Hemogram (Tam Kan Sayımı), HbA1c, Sedimentasyon, Periferik Yayma, Genetik testler',
    process: 'Pıhtılaşma kalsiyum bağlanarak engellenir; tam kan olarak analiz edilir.'
  },
  {
    color: 'Açık Mavi',
    additive: '%3.2 Sodyum Sitrat',
    tests: 'Koagülasyon (PT, aPTT, INR, Fibrinojen, D-Dimer)',
    process: 'Kan/antikoagülan oranı 9:1 olmalıdır. Tüpün üzerindeki çizgiye kadar tam dolması zorunludur.'
  },
  {
    color: 'Yeşil',
    additive: 'Lityum / Sodyum Heparin',
    tests: 'Acil biyokimya, Kan gazları, Sitogenetik',
    process: 'Trombin oluşumunu inhibe ederek plazma elde edilir; hızlı sonuç için pıhtılaşma beklenmez.'
  },
  {
    color: 'Gri',
    additive: 'Sodyum Florür + Potasyum Oksalat',
    tests: 'Laktat ve hassas Glukoz tayini',
    process: 'Florür, kırmızı kürelerin glukozu tüketmesini (glikoliz) durdurur.'
  }
];
