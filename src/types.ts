export type ActiveTab =
  | 'ana-sayfa'
  | 'tahlil-rehberi'
  | 'hazirlik-rehberi'
  | 'organ-tahlilleri'
  | 'panel-mantigi'
  | 'tumor-belirtecleri'
  | 'neden-degisti'
  | 'perde-arkasi'
  | 'ne-yapar'
  | 'interferans-atlasi'
  | 'hesaplayicilar'
  | 'ilac-duzeyi'
  | 'test-secimi'
  | 'referans-lab'
  | 'uzman-hub'
  | 'hakkimizda';

export interface LabTestInfo {
  id: string;
  name: string;
  shortName: string;
  category: 'rutin' | 'hormon' | 'vitamin' | 'kardiyo' | 'idrar' | 'tumor' | 'kangazi';
  categoryId:
    | 'karbonhidrat'
    | 'karaciger'
    | 'bobrek'
    | 'lipid'
    | 'kardiyak'
    | 'elektrolit'
    | 'hormon'
    | 'vitamin-demir'
    | 'enflamasyon'
    | 'tumor'
    | 'idrar';
  analyteType: string;
  fastingRequired?: boolean;
  femaleRange?: string;
  maleRange?: string;
  description: string;
  normalRange: string;
  unit: string;
  sampleType: 'Serum' | 'Plazma' | 'Tam Kan' | 'İdrar' | 'BOS' | 'Serum/Plazma' | string;
  tubeType: 'Kırmızı/Sarı (Jelli/Düz)' | 'Mor (EDTA)' | 'Açık Mavi (Sitrat)' | 'Yeşil (Heparin)' | 'Gri (Florür)' | 'Steril İdrar Kabı' | 'Kırmızı veya Yeşil (Heparin)' | string;
  preparation: string;
  whyRequested?: string;
  highMeaning: string;
  lowMeaning: string;
  whatCanAlter?: string[];
  whyRefVaries?: string;
  relatedTests?: string[];
  guidelineSources?: string[];
  clinicalSignificance: string;
  minVal?: number;
  maxVal?: number;
  refLow?: number;
  refHigh?: number;
}

export interface Molecule3DData {
  id: string;
  name: string;
  formula: string;
  category: string;
  description: string;
  clinicalRole: string;
  atoms: Array<{
    element: 'C' | 'H' | 'O' | 'N' | 'P' | 'Fe' | 'S';
    x: number;
    y: number;
    z: number;
  }>;
  bonds: Array<[number, number]>;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}
