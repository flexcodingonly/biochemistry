export interface ReferencePartitionRow {
  id: string;
  populationLabel: string;
  specimen: 'Serum' | 'Plazma' | 'Tam Kan EDTA';
  refLow: number;
  refHigh: number;
  unit: string;
  evidenceType: 'published' | 'illustrative';
  notes: string;
}

export interface MethodComparisonNote {
  methodA: string;
  methodB: string;
  impactSummary: string;
}

export interface DecisionLimitMarker {
  label: string;
  valueText: string;
  thresholdType: 'decision' | 'critical';
  sourceNote: string;
}

export interface ReferenceLabAnalyte {
  id: string;
  name: string;
  shortName: string;
  conventionalUnit: string;
  siUnit: string;
  factorToSi: number; // SI = conventional * factorToSi
  scaleMin: number;
  scaleMax: number;
  partitions: ReferencePartitionRow[];
  decisionAndCriticalLimits: DecisionLimitMarker[];
  methodComparison: MethodComparisonNote;
  provenanceNote: string;
}

export function convertRefUnit(
  value: number,
  factorToSi: number,
  direction: 'to-si' | 'to-conv'
): number | null {
  if (!Number.isFinite(value) || value < 0 || !Number.isFinite(factorToSi) || factorToSi <= 0) {
    return null;
  }
  const res = direction === 'to-si' ? value * factorToSi : value / factorToSi;
  return Math.round((res + Number.EPSILON) * 100) / 100;
}

export const REFERENCE_LAB_ANALYTES: ReferenceLabAnalyte[] = [
  {
    id: 'glukoz',
    name: 'Glukoz (Açlık Plazma / Serum)',
    shortName: 'Glukoz',
    conventionalUnit: 'mg/dL',
    siUnit: 'mmol/L',
    factorToSi: 0.0555,
    scaleMin: 30,
    scaleMax: 220,
    partitions: [
      {
        id: 'adult-all',
        populationLabel: 'Yetişkin (Kadın & Erkek, 8–12s Açlık)',
        specimen: 'Plazma',
        refLow: 70,
        refHigh: 99,
        unit: 'mg/dL',
        evidenceType: 'published',
        notes: 'ADA 2025 normal açlık plazma glukozu <100 mg/dL; 100–125 mg/dL bozulmuş açlık glukozu (IFG) olarak sınıflandırılır.',
      },
      {
        id: 'pediatric-illustrative',
        populationLabel: 'Çocuk & Adölesan (Örnek Aralık)',
        specimen: 'Serum',
        refLow: 60,
        refHigh: 99,
        unit: 'mg/dL',
        evidenceType: 'illustrative',
        notes: 'Yenidoğan ve süt çocuklarında alt sınır farklılaşır; eğitim amaçlı örnek aralıktır.',
      },
    ],
    decisionAndCriticalLimits: [
      {
        label: 'ADA Prediyabet (IFG) Karar Sınırı',
        valueText: '≥ 100 mg/dL (5.6 mmol/L)',
        thresholdType: 'decision',
        sourceNote: 'ADA Standards of Care 2025 tanısal karar limiti (istatistiksel referans değil).',
      },
      {
        label: 'ADA Diyabet Karar Sınırı (Doğrulanmış)',
        valueText: '≥ 126 mg/dL (7.0 mmol/L)',
        thresholdType: 'decision',
        sourceNote: 'İki farklı ölçümde veya tipik semptomla.',
      },
      {
        label: 'Örnek Kurumsal Kritik (Panik) Aralıklar',
        valueText: '< 45 mg/dL veya > 450 mg/dL (kurum politikasına bağlı)',
        thresholdType: 'critical',
        sourceNote: 'Kesin kritik eşikler her hastanenin klinik komitesi (CLSI GP47) tarafından onaylanır.',
      },
    ],
    methodComparison: {
      methodA: 'Heksokinaz (Referans Yöntem)',
      methodB: 'Glukoz Oksidaz / Glukoz Dehidrogenaz',
      impactSummary:
        'Kapiller tam kan glukometresi plazma değerinden ~%10–15 farklılık gösterebilir; florür/oksalat veya jel hızlı santrifüj edilmezse glikoliz sahte düşük glukoza yol açar.',
    },
    provenanceNote: 'ADA 2025 & örnek yetişkin laboratuvar referans aralıkları.',
  },
  {
    id: 'kreatinin',
    name: 'Kreatinin (Serum)',
    shortName: 'Kreatinin',
    conventionalUnit: 'mg/dL',
    siUnit: 'µmol/L',
    factorToSi: 88.4,
    scaleMin: 0.2,
    scaleMax: 3.0,
    partitions: [
      {
        id: 'adult-female',
        populationLabel: 'Yetişkin Kadın',
        specimen: 'Serum',
        refLow: 0.5,
        refHigh: 1.0,
        unit: 'mg/dL',
        evidenceType: 'illustrative',
        notes: 'Ortalama kas kütlesi daha düşük olduğu için üst sınır erkeklerden düşüktür.',
      },
      {
        id: 'adult-male',
        populationLabel: 'Yetişkin Erkek',
        specimen: 'Serum',
        refLow: 0.7,
        refHigh: 1.2,
        unit: 'mg/dL',
        evidenceType: 'illustrative',
        notes: 'Yüksek kas kütleli sporcularda üst sınıra yakın veya hafif üzeri değerler böbrek yetmezliği anlamına gelmeyebilir; eGFR ve Sistatin C ile değerlendirilir.',
      },
      {
        id: 'pediatric-illustrative',
        populationLabel: 'Çocuk (6–12 yaş örnek)',
        specimen: 'Serum',
        refLow: 0.3,
        refHigh: 0.7,
        unit: 'mg/dL',
        evidenceType: 'illustrative',
        notes: 'Yaş ve kas kütlesine bağlı olarak çok daha düşüktür; erişkin aralığı çocukta KULLANILAMAZ!',
      },
    ],
    decisionAndCriticalLimits: [
      {
        label: 'KDIGO eGFR Karar Sınırı',
        valueText: 'eGFR < 60 mL/dk/1.73m² (≥3 ay)',
        thresholdType: 'decision',
        sourceNote: 'Tek başına mutlak kreatinin değil yaş/cinsiyet düzeltmeli CKD-EPI 2021 esas alınır.',
      },
      {
        label: 'Örnek Kurumsal Kritik Değer / Delta Uyarısı',
        valueText: 'Örn. > 5.0 mg/dL veya ani Delta artış (kuruma göre)',
        thresholdType: 'critical',
        sourceNote: 'Akut böbrek hasarı açısından önceki bazalle karşılaştırılır.',
      },
    ],
    methodComparison: {
      methodA: 'IDMS İzlenebilir Enzimatik Yöntem',
      methodB: 'Kinetik Jaffe (Alkalen Pikrat)',
      impactSummary:
        'Klasik Jaffe yöntemi yüksek bilirubin, sefalosporin, ketonlar ve proteinlerden pozitif/negatif interferans alabilir; pediatrik ve düşük kreatinin düzeylerinde enzimatik yöntem üstündür.',
    },
    provenanceNote: 'KDIGO 2024 & IDMS standardize laboratuvar metodoloji notları.',
  },
  {
    id: 'tsh',
    name: 'TSH (Tiroid Uyarıcı Hormon)',
    shortName: 'TSH',
    conventionalUnit: 'mIU/L',
    siUnit: 'mIU/L (aynı SI)',
    factorToSi: 1.0,
    scaleMin: 0.0,
    scaleMax: 12.0,
    partitions: [
      {
        id: 'adult-all',
        populationLabel: 'Yetişkin (Erişkin, Gebe Olmayan)',
        specimen: 'Serum',
        refLow: 0.4,
        refHigh: 4.0,
        unit: 'mIU/L',
        evidenceType: 'illustrative',
        notes: 'Cihaz üreticisinin reaktif prospektüsüne göre alt sınır 0.27–0.55, üst sınır 4.0–4.7 mIU/L arası değişebilir.',
      },
      {
        id: 'elderly',
        populationLabel: 'İleri Yaş (≥70–80 yaş örnek fizyolojik kayma)',
        specimen: 'Serum',
        refLow: 0.5,
        refHigh: 5.5,
        unit: 'mIU/L',
        evidenceType: 'illustrative',
        notes: 'Sağlıklı yaşlanmayla TSH dağılımı hafif sağa kayar; hafif TSH yüksekliklerinde yaş faktörü gözetilir.',
      },
      {
        id: 'pregnancy-t1',
        populationLabel: 'Gebelik 1. Trimester (hCG Etkisi)',
        specimen: 'Serum',
        refLow: 0.1,
        refHigh: 2.5,
        unit: 'mIU/L',
        evidenceType: 'illustrative',
        notes: 'hCG’nin TSH reseptörünü uyarması nedeniyle 1. trimesterde alt ve üst sınır düşer; trimester-spesifik lokal aralıklar esas alınır.',
      },
    ],
    decisionAndCriticalLimits: [
      {
        label: 'Aşikar Tiroid Disfonksiyonu Değerlendirme Sınırı',
        valueText: 'sT4 ve sT3 ile birlikte yorumlanır (Örn. TSH > 10 mIU/L)',
        thresholdType: 'decision',
        sourceNote: 'Hafif yüksek TSH (4.5–10) sT4 normalse subklinik hipotiroidi çerçevesinde izlenir.',
      },
    ],
    methodComparison: {
      methodA: 'ECLIA / CMIA (3. Kuşak İmmünoassay)',
      methodB: 'Farklı Üretici İmmünoassay Kitleri',
      impactSummary:
        'Biyotin duyarlılığı, heterofil antikorlar ve antikor bağlama bölgeleri platforma göre değişir; tedavi takibinin aynı laboratuvarda sürdürülmesi önerilir.',
    },
    provenanceNote: 'Endokrin kılavuz ilkeleri & 3. kuşak TSH assay karşılaştırması.',
  },
  {
    id: 'ferritin',
    name: 'Ferritin',
    shortName: 'Ferritin',
    conventionalUnit: 'ng/mL',
    siUnit: 'µg/L (sayısal eşdeğer)',
    factorToSi: 1.0,
    scaleMin: 0,
    scaleMax: 450,
    partitions: [
      {
        id: 'adult-female',
        populationLabel: 'Yetişkin Kadın (Menopoz Öncesi)',
        specimen: 'Serum',
        refLow: 15,
        refHigh: 150,
        unit: 'ng/mL',
        evidenceType: 'illustrative',
        notes: 'Popülasyon laboratuvar alt sınırı bazen 12–15 ng/mL görünse de klinik demir eksikliği kararı genellikle daha yüksek (≤30 ng/mL) eşiklerle değerlendirilir.',
      },
      {
        id: 'adult-male',
        populationLabel: 'Yetişkin Erkek',
        specimen: 'Serum',
        refLow: 30,
        refHigh: 300,
        unit: 'ng/mL',
        evidenceType: 'illustrative',
        notes: 'Depo demiri cinsiyete ve yaşa göre farklı dağılım gösterir.',
      },
    ],
    decisionAndCriticalLimits: [
      {
        label: 'WHO 2020 Demir Eksikliği Karar Eşiği (Erişkin, Enflamasyon Yoksa)',
        valueText: '< 15 µg/L (WHO kesin) | < 30 ng/mL (sık kullanılan klinik tarama eşiği)',
        thresholdType: 'decision',
        sourceNote: 'Enflamasyon (yüksek CRP) varsa < 70–100 ng/mL bile demir eksikliğini dışlamaz.',
      },
    ],
    methodComparison: {
      methodA: 'CLIA / ECLIA Sandviç İmmünoassay',
      methodB: 'İmmünoturbidimetrik Yöntem',
      impactSummary:
        'WHO uluslararası referans materyali (NIBSC 94/572) ile izlenebilirlik sağlansa da çok yüksek değerlerde nadir kanca etkisi (hook effect) veya platform biası gözlenebilir.',
    },
    provenanceNote: 'WHO 2020 Serum Ferritin Kılavuzu & klinik karar ayrımı.',
  },
  {
    id: 'd-vitamini',
    name: '25(OH) D Vitamini',
    shortName: 'D Vitamini',
    conventionalUnit: 'ng/mL',
    siUnit: 'nmol/L',
    factorToSi: 2.496,
    scaleMin: 0,
    scaleMax: 130,
    partitions: [
      {
        id: 'adult-lab',
        populationLabel: 'Yetişkin Genel Laboratuvar Referansı (Örnek)',
        specimen: 'Serum',
        refLow: 20,
        refHigh: 80,
        unit: 'ng/mL',
        evidenceType: 'illustrative',
        notes: 'Evrensel tek bir "optimal" aralık yoktur. NAM (IOM) genel kemik sağlığı yeterliliğini ≥20 ng/mL kabul eder; Endocrine Society 2024 sağlıklı yetişkinlerde rutin taramayı önermez.',
      },
    ],
    decisionAndCriticalLimits: [
      {
        label: 'Şiddetli Eksiklik / Kemik Riski Eşiği',
        valueText: '< 12–20 ng/mL (30–50 nmol/L)',
        thresholdType: 'decision',
        sourceNote: 'Klinik risk faktörleri (osteoporoz, malabsorpsiyon, böbrek hastalığı) ile yorumlanır.',
      },
      {
        label: 'Hipervitaminoz D / Toksisite Şüphesi',
        valueText: '> 100–150 ng/mL (hiperkalsemi ile birlikte)',
        thresholdType: 'critical',
        sourceNote: 'Aşırı yüksek doz takviye kullanımında kalsiyum/PTH kontrol edilir.',
      },
    ],
    methodComparison: {
      methodA: 'LC-MS/MS (Referans Yöntem — D2 ve D3’ü ayrı görür)',
      methodB: 'Otomatize İmmünoassay (Toplam 25-OH-D)',
      impactSummary:
        'D2 (ergokalsiferol) kullanan hastalarda bazı immünoassayler D2’yi tam ölçemeyebilir; ayrıca C3-epimer ve bağlayıcı protein (VDBP) düzeyleri sonucu etkileyebilir.',
    },
    provenanceNote: 'Endocrine Society 2024 & NAM (IOM) referans/karar ayrımı.',
  },
  {
    id: 'kalsiyum',
    name: 'Total Kalsiyum (Serum)',
    shortName: 'Kalsiyum',
    conventionalUnit: 'mg/dL',
    siUnit: 'mmol/L',
    factorToSi: 0.25,
    scaleMin: 6.0,
    scaleMax: 14.5,
    partitions: [
      {
        id: 'adult-general',
        populationLabel: 'Yetişkin (Kadın & Erkek)',
        specimen: 'Serum',
        refLow: 8.6,
        refHigh: 10.2,
        unit: 'mg/dL',
        evidenceType: 'published',
        notes: 'Albümin < 4.0 g/dL olduğunda total kalsiyum yalancı düşük görünebilir; Payne formülü veya İyonize Kalsiyum gerekir.',
      },
    ],
    decisionAndCriticalLimits: [
      {
        label: 'Örnek Kurumsal Kritik Düşük / Yüksek Sınırlar',
        valueText: '< 6.5 mg/dL veya > 13.0 mg/dL (kurum politikasına göre)',
        thresholdType: 'critical',
        sourceNote: 'Klinik değerlendirmede albümin düzeltmesi ve iyonize kalsiyum önemlidir.',
      },
    ],
    methodComparison: {
      methodA: 'Arsenazo III / NM-BAPTA',
      methodB: 'o-Krezolftalein Komplekson (CPC)',
      impactSummary:
        'Gadolinyum bazlı MR kontrast maddeleri bazı kolorimetrik kalsiyum yöntemlerinde (özellikle o-CPC) sahte hipokalsemi üretebilir.',
    },
    provenanceNote: 'Payne düzeltmesi & analitik kontrast interferansı literatürü.',
  },
];
