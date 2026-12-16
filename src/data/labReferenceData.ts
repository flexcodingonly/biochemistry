import { LabTestInfo } from '../types';
import { TESTS_METABOLIC_ORGAN } from './testsMetabolicOrgan';
import { TESTS_ELECTROLYTE_ENDOCRINE } from './testsElectrolyteEndocrine';
import { TESTS_SPECIALTY_PANELS } from './testsSpecialtyPanels';

export interface AnalyteCategoryInfo {
  id: string;
  name: string;
  iconName: string;
  description: string;
  badgeColor: string;
}

export const ANALYTE_CATEGORIES: AnalyteCategoryInfo[] = [
  {
    id: 'all',
    name: 'Tüm Analitler',
    iconName: 'Layers',
    description: 'Tüm klinik biyokimya ve laboratuvar parametreleri',
    badgeColor: 'bg-slate-100 text-slate-800 border-slate-200',
  },
  {
    id: 'karbonhidrat',
    name: 'Karbonhidrat & Glisemik',
    iconName: 'Activity',
    description: 'Açlık/tokluk glukoz, HbA1c, insülin, HOMA-IR, C-peptid ve fruktozamin',
    badgeColor: 'bg-amber-50 text-amber-800 border-amber-200',
  },
  {
    id: 'karaciger',
    name: 'Karaciğer, Safra & Pankreas',
    iconName: 'Shield',
    description: 'ALT, AST, GGT, ALP, bilirubin fraksiyonları ve amilaz/lipaz enzimleri',
    badgeColor: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  },
  {
    id: 'bobrek',
    name: 'Böbrek & Azot Metabolizması',
    iconName: 'Droplet',
    description: 'Kreatinin, eGFR, Sistatin C, üre, ürik asit ve amonyak parametreleri',
    badgeColor: 'bg-cyan-50 text-cyan-800 border-cyan-200',
  },
  {
    id: 'lipid',
    name: 'Lipid Profili & Ateroskleroz',
    iconName: 'Heart',
    description: 'LDL, HDL, VLDL, Non-HDL, trigliserid, Lp(a) ve kolesterol paneli',
    badgeColor: 'bg-rose-50 text-rose-800 border-rose-200',
  },
  {
    id: 'kardiyak',
    name: 'Kardiyak & Kas Hasarı',
    iconName: 'Activity',
    description: 'hs-Troponin, NT-proBNP, CK, CK-MB, LDH, miyoglobin ve homosistein',
    badgeColor: 'bg-red-50 text-red-800 border-red-200',
  },
  {
    id: 'elektrolit',
    name: 'Elektrolitler, Mineraller & Kan Gazı',
    iconName: 'Zap',
    description: 'Sodyum, potasyum, klor, kalsiyum, fosfor, magnezyum, bikarbonat, laktat ve AKG',
    badgeColor: 'bg-blue-50 text-blue-800 border-blue-200',
  },
  {
    id: 'hormon',
    name: 'Hormonlar & Endokrinoloji',
    iconName: 'Dna',
    description: 'Tiroid paneli, PTH, kortizol, ACTH, prolaktin, üreme hormonları ve Beta-hCG',
    badgeColor: 'bg-purple-50 text-purple-800 border-purple-200',
  },
  {
    id: 'vitamin-demir',
    name: 'Vitaminler, Demir & Eser Elementler',
    iconName: 'Pill',
    description: 'D vitamini, B12, folat, ferritin, demir, TDBK, TSAT ve çinko',
    badgeColor: 'bg-teal-50 text-teal-800 border-teal-200',
  },
  {
    id: 'enflamasyon',
    name: 'Proteinler & Enflamasyon',
    iconName: 'Flame',
    description: 'CRP, hs-CRP, prokalsitonin, total protein, albümin, globülin ve RF/ASO',
    badgeColor: 'bg-orange-50 text-orange-800 border-orange-200',
  },
  {
    id: 'tumor',
    name: 'Tümör Belirteçleri',
    iconName: 'Target',
    description: 'PSA, CEA, CA 19-9, CA-125, CA 15-3 ve AFP (onkolojik biyokimya)',
    badgeColor: 'bg-pink-50 text-pink-800 border-pink-200',
  },
  {
    id: 'idrar',
    name: 'İdrar & Dışkı Biyokimyası',
    iconName: 'TestTube',
    description: 'Mikroalbüminüri, dansite, idrar kimyası, 24 saatlik protein ve gaitada gizli kan',
    badgeColor: 'bg-indigo-50 text-indigo-800 border-indigo-200',
  },
];

export const LAB_REFERENCE_CATALOG: LabTestInfo[] = [
  ...TESTS_METABOLIC_ORGAN,
  ...TESTS_ELECTROLYTE_ENDOCRINE,
  ...TESTS_SPECIALTY_PANELS,
];
