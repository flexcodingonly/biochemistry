export interface TdmDrugSpec {
  id: 'lithium' | 'valproate' | 'digoxin' | 'tacrolimus';
  name: string;
  genericClass: string;
  specimen: string;
  tubeType: string;
  conventionalUnit: string;
  siUnit: string;
  conversionFactorToSi: number; // SI = conventional * conversionFactorToSi
  therapeuticRangeNote: string;
  samplingWindowHoursLabel: string;
  troughWindowStartHour: number;
  troughWindowEndHour: number;
  doseIntervalHours: number;
  distributionPeakHour: number;
  distributionNote: string;
  supportsErToggle: boolean;
  irVsErNote: string;
  interferencesAndModifiers: string[];
  toxicitySigns: string[];
  clinicalGuardrail: string;
}

export function convertTdmUnit(
  value: number,
  factorToSi: number,
  direction: 'to-si' | 'to-conv'
): number | null {
  if (!Number.isFinite(value) || value < 0 || !Number.isFinite(factorToSi) || factorToSi <= 0) {
    return null;
  }
  const raw = direction === 'to-si' ? value * factorToSi : value / factorToSi;
  return Math.round((raw + Number.EPSILON) * 100) / 100;
}

export const TDM_DRUGS: TdmDrugSpec[] = [
  {
    id: 'lithium',
    name: 'Lityum (Li+)',
    genericClass: 'Duygudurum Dengeleyici',
    specimen: 'Serum (Jelli veya düz biyokimya tüpü)',
    tubeType: 'Kırmızı/Sarı Kapak (Lityum-heparin tüp KESİNLİKLE kullanılmaz!)',
    conventionalUnit: 'mEq/L',
    siUnit: 'mmol/L',
    conversionFactorToSi: 1.0,
    therapeuticRangeNote:
      'Örnek eğitim aralığı: İdame tedavide genellikle 0.6–1.0 mmol/L (veya 0.6–0.8 mmol/L ileri yaş); akut manide hekim gözetiminde 0.8–1.2 mmol/L. >1.5 mmol/L toksisite riski belirgin artar.',
    samplingWindowHoursLabel: 'Son akşam dozundan ~12 saat sonra (sabah dozu öncesi vadi/trough)',
    troughWindowStartHour: 11,
    troughWindowEndHour: 13,
    doseIntervalHours: 12,
    distributionPeakHour: 2.5,
    distributionNote:
      'Oral alımdan sonraki ilk 4–6 saatte plazma düzeyi absorpsiyon/dağılım nedeniyle geçici yükselir; bu sürede alınan kan doz ayarında yanıltıcıdır.',
    supportsErToggle: true,
    irVsErNote:
      'Standart salımda (IR) pik ~1–2 saat, uzatılmış salımda (ER) pik ~4–6 saatte oluşur; günde tek akşam dozu alanlarda vadi (C0) alımı yine son dozdan ~12 saat sonrası (sabah) standardize edilir.',
    interferencesAndModifiers: [
      'KRİTİK PRE-ANALİTİK HATA: Lityum-heparinli (yeşil) tüp kullanılırsa antikoagülandaki lityum iyonu ölçümü yapay olarak tavana fırlatır.',
      'Tiazid diüretikler, NSAID ağrı kesiciler (ibuprofen, diklofenak vb.), ACEi/ARB ilaçları ve dehidrasyon lityum klirensini düşürerek toksisiteye yol açabilir.',
      'Düşük sodyumlu diyet veya terleme lityumun böbrekten geri emilimini artırır.',
    ],
    toxicitySigns: [
      'Kaba tremor, ataksi, konuşma bozukluğu, konfüzyon, bulantı-ishal.',
      'Uzun süreli izlemde böbrek fonksiyonu (eGFR/Kreatinin) ve tiroid (TSH) ile kalsiyum/PTH düzenli izlenmelidir.',
    ],
    clinicalGuardrail:
      'Bu araç yalnızca doğru örnekleme zamanı ve pre-analitik kuralları açıklar; lityum dozu asla tek başına serum düzeyine bakılarak hastanın kendisi tarafından değiştirilmemelidir.',
  },
  {
    id: 'valproate',
    name: 'Valproik Asit (Valproat)',
    genericClass: 'Antiepileptik / Duygudurum Düzenleyici',
    specimen: 'Serum veya Plazma',
    tubeType: 'Kırmızı/Sarı Jelli Tüp (soğuk zincir gerekmez, santrifüj sonrası stabil)',
    conventionalUnit: 'µg/mL',
    siUnit: 'µmol/L',
    conversionFactorToSi: 6.934,
    therapeuticRangeNote:
      'Örnek toplam (total) serum referansı: 50–100 µg/mL (347–693 µmol/L). Ancak hipoalbüminemi veya böbrek yetmezliğinde serbest valproat ölçümü esastır.',
    samplingWindowHoursLabel: 'Bir sonraki dozdan hemen önce (Sabah doz öncesi vadi / C0)',
    troughWindowStartHour: 11,
    troughWindowEndHour: 12.5,
    doseIntervalHours: 12,
    distributionPeakHour: 3,
    distributionNote:
      'Total valproat albümine %90 oranında bağlanır ve yüksek konsantrasyonlarda bağlanma bölgesi doygunluğa ulaşır (non-lineer farmakokinetik).',
    supportsErToggle: true,
    irVsErNote:
      'Enterik kaplı veya uzatılmış salımlı (ER/Chrono) formlarda pik plazma zamanı 4–14 saate kayabilir ve gün içi dalgalanma azalır; ancak yine de vadi örneği bir sonraki dozdan hemen önce alınmalıdır.',
    interferencesAndModifiers: [
      'Hipoalbüminemi, ileri yaş, gebelik, üremi veya aspirin/fenitoin kullanımı: Albümin bağlanması azaldığından TOTAL valproat normal veya düşük görünse bile SERBEST (unbound) aktif ilaç toksik sınıra çıkabilir.',
      'Yüksek serbest yağ asitleri (lipemi/açlık değişimi) valproatı albüminden yerinden oynatabilir.',
      'Karbapenem grubu antibiyotikler (meropenem, ertapenem) serum valproat düzeyini hızla kritik oranda düşürebilir.',
    ],
    toxicitySigns: [
      'Somnolans, sedasyon, trombositopeni, hepatotoksisite ve hiperamonyemik ensefalopati (bilinç bulanıklığı varsa amonyak + AST/ALT değerlendirilmelidir).',
    ],
    clinicalGuardrail:
      'Klinik kontrol nöbet/semptom yanıtına göre yapılır; sadece total düzey düşük diye albümin kontrol edilmeden doz artırımı yapılmaz.',
  },
  {
    id: 'digoxin',
    name: 'Digoksin',
    genericClass: 'Kardiyak Glikozid',
    specimen: 'Serum (Tercihen Jelsiz Düz Tüp veya Onaylı Jelli Tüp)',
    tubeType: 'Kırmızı Kapak (Bazı jel seperatörlerin adsorpsiyonu üretici prospektüsünden kontrol edilir)',
    conventionalUnit: 'ng/mL',
    siUnit: 'nmol/L',
    conversionFactorToSi: 1.281,
    therapeuticRangeNote:
      'Örnek eğitim penceresi: Kalp yetmezliğinde genellikle 0.5–0.9 ng/mL, atriyal fibrilasyonda 0.8–1.2 ng/mL hedeflenir; >2.0 ng/mL toksisite olasılığı belirgin yükselir.',
    samplingWindowHoursLabel: 'KRİTİK: Son dozdan EN AZ 6–8 saat (tercihen 8–24 saat / doz öncesi)',
    troughWindowStartHour: 8,
    troughWindowEndHour: 24,
    doseIntervalHours: 24,
    distributionPeakHour: 2,
    distributionNote:
      'Digoksin kandan miyokard dokusuna yavaş dağılır (dağılım fazı ~6 saat). İlk 6 saat içinde alınan kanda serum düzeyi dokudan çok yüksek olduğu için YALANCI TOKSİK sonuç verir.',
    supportsErToggle: false,
    irVsErNote:
      'Günde tek doz standart oral kullanımda ilaç alındıktan 1–2 saat sonra serum pik yapar ancak kalp kası konsantrasyonu henüz dengeye gelmemiştir. Kararlı durum (steady-state) böbrek fonksiyonuna göre 5–7 gün (Böbrek yetmezliğinde 2–3 hafta) sürer.',
    interferencesAndModifiers: [
      'Hipokalemi (düşük K+), hipomagnezemi ve hiperkalsemi: Serum digoksin düzeyi normal aralıkta (ör. 1.1 ng/mL) bile olsa toksisite belirtileri ve aritmi gelişebilir!',
      'Böbrek yetmezliği (düşük eGFR) yarılanma ömrünü belirgin uzatır.',
      'Endojen digoksin-benzeri immünoreaktif faktörler (DLIS — yenidoğan, ileri karaciğer/böbrek yetmezliği, gebelik) ve bazı bitkisel takviyeler immünoassaylerde pozitif interferans yapabilir.',
    ],
    toxicitySigns: [
      'Bulantı-kusma, iştahsızlık, sarı-yeşil görme bozukluğu (ksantopsi), bradikardi, AV blok ve ventriküler aritmiler.',
    ],
    clinicalGuardrail:
      'Dozdan 6 saatten erken alınan digoksin sonucu klinik olarak yorumlanmamalıdır. Serum K+, Mg2+ ve Kreatinin/eGFR mutlaka birlikte istenmelidir.',
  },
  {
    id: 'tacrolimus',
    name: 'Takrolimus (FK506)',
    genericClass: 'Kalsinörin İnhibitörü İmmünsüpresif',
    specimen: 'TAM KAN (EDTA) — Serum veya plazmada çalışılmaz!',
    tubeType: 'Mor Kapaklı K2-EDTA Tam Kan Tüpü',
    conventionalUnit: 'ng/mL',
    siUnit: 'nmol/L',
    conversionFactorToSi: 1.244,
    therapeuticRangeNote:
      'Hedef C0 vadi aralığı organ nakli tipine, immünolojik riske ve nakil sonrası geçen aya göre nakil merkezi protokolünce belirlenir (tipik eğitim örneği ~4–12 ng/mL; erken dönem daha yüksek).',
    samplingWindowHoursLabel: 'Tam vadi (C0): 12 saatlik sabah dozundan hemen önce (ER formda 24. saat)',
    troughWindowStartHour: 11.5,
    troughWindowEndHour: 12,
    doseIntervalHours: 12,
    distributionPeakHour: 2,
    distributionNote:
      'Takrolimus kanda %80–90 oranında alyuvarlara (eritrosit içi FKBP12) bağlanır ve bağlanma sıcaklığa duyarlıdır. Bu yüzden yalnızca tam kanda çalışılır.',
    supportsErToggle: true,
    irVsErNote:
      'Günde 2× (Prograf gibi IR) formlarda sabah dozundan hemen önce (~12. saat) C0 alınır; günde 1× uzatılmış salımlı formlarda (Advagraf / LCPT) yine sabah bir sonraki dozdan hemen önce (~24. saat) vadi alınır.',
    interferencesAndModifiers: [
      'Düşük hematokrit (anemi) ve hipoalbüminemi: Eritrositlere bağlanan toplam takrolimus düşer, aktif serbest fraksiyon ise aynı kalabilir; nakil merkezleri anemide tam kan C0 hedeflerini buna göre yorumlar.',
      'CYP3A4/3A5 ve P-gp etkileşimleri: Greyfurt/pomelo suyu, azol antifungaller, makrolidler (klaritromisin) düzeyi tehlikeli yükseltir; rifampisin, karbamazepin, St. John’s Wort hızla düşürür.',
      'Ölçüm yöntemi farkı: İmmünoassayler bazı inaktif metabolitlerle çapraz reaksiyon verip LC-MS/MS yöntemine göre hafif yüksek ölçebilir.',
    ],
    toxicitySigns: [
      'Nefrotoksisite (kreatinin artışı), tremor, hipertansiyon, hiperglisemi, hiperkalemi ve hipomagnezemi.',
    ],
    clinicalGuardrail:
      'Takrolimus düzeyi mutlaka aynı zamanlama (tam C0), aynı örnekleme tüpü (EDTA tam kan) ve mümkünse aynı analitik yöntemle (LC-MS/MS veya aynı immünoassay) nakil ekibi tarafından izlenmelidir.',
  },
];
