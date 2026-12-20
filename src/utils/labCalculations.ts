// Pure, deterministic clinical biochemistry & statistical quality-control calculation utilities.
// All functions guard against NaN, Infinity, non-positive denominators, and invalid domains.

export interface QcStatistics {
  count: number;
  mean: number;
  sd: number;
  cvPercent: number;
  biasPercent: number | null;
  totalErrorPercent: number | null;
  sigmaMetric: number | null;
  teaExceeded: boolean | null;
}

export interface WestgardViolation {
  rule: '1-2s' | '1-3s' | '2-2s' | 'R-4s' | '4-1s' | '10x';
  severity: 'warning' | 'rejection';
  runIndex: number;
  levelLabel: string;
  description: string;
}

export interface WestgardEvaluation {
  status: 'in-control' | 'warning' | 'rejected';
  violations: WestgardViolation[];
}

export function isValidFinite(n: unknown): n is number {
  return typeof n === 'number' && Number.isFinite(n);
}

export function roundTo(value: number, decimals = 2): number {
  const factor = 10 ** decimals;
  return Math.round((value + Number.EPSILON) * factor) / factor;
}

export function calculateQcStats(
  values: number[],
  peerOrTargetMean?: number,
  teaPercent?: number
): QcStatistics | null {
  const clean = values.filter((v) => isValidFinite(v));
  if (clean.length === 0) return null;

  const count = clean.length;
  const mean = clean.reduce((acc, v) => acc + v, 0) / count;

  let sd = 0;
  if (count > 1) {
    const variance =
      clean.reduce((acc, v) => acc + (v - mean) ** 2, 0) / (count - 1);
    sd = Math.sqrt(variance);
  }

  const cvPercent = mean !== 0 ? (sd / Math.abs(mean)) * 100 : 0;

  let biasPercent: number | null = null;
  if (isValidFinite(peerOrTargetMean) && peerOrTargetMean !== 0) {
    biasPercent = ((mean - peerOrTargetMean) / Math.abs(peerOrTargetMean)) * 100;
  }

  // TE = |Bias%| + 1.65 * CV% (95% one-sided / Westgard clinical tolerance factor)
  const totalErrorPercent =
    biasPercent !== null ? Math.abs(biasPercent) + 1.65 * cvPercent : null;

  let sigmaMetric: number | null = null;
  let teaExceeded: boolean | null = null;

  if (isValidFinite(teaPercent) && teaPercent > 0 && cvPercent > 0) {
    const absBias = biasPercent !== null ? Math.abs(biasPercent) : 0;
    sigmaMetric = (teaPercent - absBias) / cvPercent;
    if (totalErrorPercent !== null) {
      teaExceeded = totalErrorPercent > teaPercent;
    } else {
      teaExceeded = 1.65 * cvPercent > teaPercent;
    }
  }

  return {
    count,
    mean: roundTo(mean, 3),
    sd: roundTo(sd, 3),
    cvPercent: roundTo(cvPercent, 2),
    biasPercent: biasPercent !== null ? roundTo(biasPercent, 2) : null,
    totalErrorPercent: totalErrorPercent !== null ? roundTo(totalErrorPercent, 2) : null,
    sigmaMetric: sigmaMetric !== null ? roundTo(sigmaMetric, 2) : null,
    teaExceeded,
  };
}

export interface QcLevelSeries {
  label: string;
  targetMean: number;
  targetSd: number;
  values: number[];
}

export interface WestgardRuleConfig {
  enable1_2sWarning: boolean;
  enable1_3s: boolean;
  enable2_2s: boolean;
  enableR_4s: boolean;
  enable4_1s: boolean;
  enable10x: boolean;
}

export const DEFAULT_WESTGARD_RULES: WestgardRuleConfig = {
  enable1_2sWarning: true,
  enable1_3s: true,
  enable2_2s: true,
  enableR_4s: true,
  enable4_1s: true,
  enable10x: true,
};

export function evaluateWestgardRules(
  levels: QcLevelSeries[],
  config: WestgardRuleConfig = DEFAULT_WESTGARD_RULES
): WestgardEvaluation {
  const activeLevels = levels.filter(
    (l) => isValidFinite(l.targetMean) && isValidFinite(l.targetSd) && l.targetSd > 0 && l.values.length > 0
  );
  if (activeLevels.length === 0) {
    return { status: 'in-control', violations: [] };
  }

  const zMatrix = activeLevels.map((lvl) => ({
    label: lvl.label,
    zScores: lvl.values.map((v) =>
      isValidFinite(v) ? (v - lvl.targetMean) / lvl.targetSd : NaN
    ),
  }));

  const violations: WestgardViolation[] = [];
  const maxRuns = Math.max(...zMatrix.map((m) => m.zScores.length));

  // Within-level rules across consecutive runs
  for (const series of zMatrix) {
    const z = series.zScores;
    for (let i = 0; i < z.length; i++) {
      const curr = z[i];
      if (!isValidFinite(curr)) continue;

      if (config.enable1_3s && Math.abs(curr) > 3) {
        violations.push({
          rule: '1-3s',
          severity: 'rejection',
          runIndex: i + 1,
          levelLabel: series.label,
          description: `${series.label} Çalışma #${i + 1}: Z=${roundTo(curr, 2)} (±3 SD sınırı aşıldı — rastgele hata şüphesi).`,
        });
      } else if (config.enable1_2sWarning && Math.abs(curr) > 2) {
        violations.push({
          rule: '1-2s',
          severity: 'warning',
          runIndex: i + 1,
          levelLabel: series.label,
          description: `${series.label} Çalışma #${i + 1}: Z=${roundTo(curr, 2)} (±2 SD uyarı kuralı tetiklendi; ek kurallar kontrol edilmelidir).`,
        });
      }

      if (config.enable2_2s && i >= 1 && isValidFinite(z[i - 1])) {
        if ((curr > 2 && z[i - 1] > 2) || (curr < -2 && z[i - 1] < -2)) {
          violations.push({
            rule: '2-2s',
            severity: 'rejection',
            runIndex: i + 1,
            levelLabel: series.label,
            description: `${series.label} Çalışma #${i}–#${i + 1}: Ardışık 2 ölçüm aynı yönde ±2 SD dışında (sistematik kayma).`,
          });
        }
      }

      if (config.enableR_4s && i >= 1 && isValidFinite(z[i - 1])) {
        const diff = Math.abs(curr - z[i - 1]);
        if (diff >= 4 && ((curr > 2 && z[i - 1] < -2) || (curr < -2 && z[i - 1] > 2))) {
          violations.push({
            rule: 'R-4s',
            severity: 'rejection',
            runIndex: i + 1,
            levelLabel: series.label,
            description: `${series.label} Çalışma #${i}–#${i + 1}: Ardışık kontroller arası yayılım ≥ 4 SD (rastgele hata/kesinlik kaybı).`,
          });
        }
      }

      if (config.enable4_1s && i >= 3) {
        const w = z.slice(i - 3, i + 1);
        if (w.every(isValidFinite) && (w.every((v) => v > 1) || w.every((v) => v < -1))) {
          violations.push({
            rule: '4-1s',
            severity: 'rejection',
            runIndex: i + 1,
            levelLabel: series.label,
            description: `${series.label} Çalışma #${i - 2}–#${i + 1}: Ardışık 4 ölçüm aynı yönde ±1 SD dışında.`,
          });
        }
      }

      if (config.enable10x && i >= 9) {
        const w = z.slice(i - 9, i + 1);
        if (w.every(isValidFinite) && (w.every((v) => v > 0) || w.every((v) => v < 0))) {
          violations.push({
            rule: '10x',
            severity: 'rejection',
            runIndex: i + 1,
            levelLabel: series.label,
            description: `${series.label} Çalışma #${i - 8}–#${i + 1}: Ardışık 10 ölçüm ortalamanın aynı tarafında (sistematik drift).`,
          });
        }
      }
    }
  }

  // Across-level rules (within the same run when >= 2 QC levels exist)
  if (zMatrix.length >= 2) {
    for (let r = 0; r < maxRuns; r++) {
      const runPairs = zMatrix
        .map((m) => ({ label: m.label, z: m.zScores[r] }))
        .filter((p) => isValidFinite(p.z));
      if (runPairs.length < 2) continue;

      if (config.enable2_2s) {
        const pos = runPairs.filter((p) => p.z > 2);
        const neg = runPairs.filter((p) => p.z < -2);
        if (pos.length >= 2 || neg.length >= 2) {
          violations.push({
            rule: '2-2s',
            severity: 'rejection',
            runIndex: r + 1,
            levelLabel: 'Seviyeler Arası',
            description: `Çalışma #${r + 1}: Aynı çalışmada farklı kontrol seviyeleri aynı yönde ±2 SD dışına çıktı.`,
          });
        }
      }

      if (config.enableR_4s) {
        const zs = runPairs.map((p) => p.z);
        const spread = Math.max(...zs) - Math.min(...zs);
        const hasUpper = zs.some((v) => v > 2);
        const hasLower = zs.some((v) => v < -2);
        if (spread >= 4 && hasUpper && hasLower) {
          violations.push({
            rule: 'R-4s',
            severity: 'rejection',
            runIndex: r + 1,
            levelLabel: 'Seviyeler Arası',
            description: `Çalışma #${r + 1}: Aynı çalışmada iki kontrol seviyesi zıt yönde ve toplam fark ≥ 4 SD.`,
          });
        }
      }
    }
  }

  const hasRejection = violations.some((v) => v.severity === 'rejection');
  const hasWarning = violations.some((v) => v.severity === 'warning');

  return {
    status: hasRejection ? 'rejected' : hasWarning ? 'warning' : 'in-control',
    violations,
  };
}

export function calculateExpandedUncertainty(
  uAnalyticalPercent: number,
  uBiasOrCalPercent = 0,
  coverageFactorK = 2
): number | null {
  if (!isValidFinite(uAnalyticalPercent) || uAnalyticalPercent < 0) return null;
  if (!isValidFinite(uBiasOrCalPercent) || uBiasOrCalPercent < 0) return null;
  if (!isValidFinite(coverageFactorK) || coverageFactorK <= 0) return null;

  const uCombined = Math.sqrt(uAnalyticalPercent ** 2 + uBiasOrCalPercent ** 2);
  return roundTo(coverageFactorK * uCombined, 2);
}

export function parseQcCsv(csvText: string): number[] {
  return csvText
    .split(/[\n,;]+/)
    .map((token) => token.trim())
    .filter(Boolean)
    .map((token) => Number(token.replace(',', '.')))
    .filter((n) => isValidFinite(n));
}

export function exportQcCsv(levels: QcLevelSeries[]): string {
  const maxLen = Math.max(0, ...levels.map((l) => l.values.length));
  const header = ['Run', ...levels.map((l) => l.label)].join(',');
  const rows: string[] = [header];
  for (let i = 0; i < maxLen; i++) {
    const cells = [
      String(i + 1),
      ...levels.map((l) => (isValidFinite(l.values[i]) ? String(l.values[i]) : '')),
    ];
    rows.push(cells.join(','));
  }
  return rows.join('\n');
}

// ---------------- RCV / Serial Change Explorer ----------------
export interface RcvCalculationResult {
  absoluteChange: number;
  percentChange: number;
  symmetricRcvPercent: number;
  logNormalUpperPercent: number;
  logNormalLowerPercent: number;
  exceedsSymmetricRcv: boolean;
  exceedsLogNormalRcv: boolean;
}

export function confidenceToZTwoSided(confidence: 90 | 95 | 99): number {
  if (confidence === 90) return 1.645;
  if (confidence === 99) return 2.576;
  return 1.96;
}

export function calculateRcvAnalysis(params: {
  previousValue: number;
  currentValue: number;
  cvaPercent: number;
  cviPercent: number;
  confidence?: 90 | 95 | 99;
}): RcvCalculationResult | null {
  const { previousValue, currentValue, cvaPercent, cviPercent, confidence = 95 } = params;
  if (
    !isValidFinite(previousValue) ||
    !isValidFinite(currentValue) ||
    previousValue <= 0 ||
    currentValue <= 0 ||
    !isValidFinite(cvaPercent) ||
    !isValidFinite(cviPercent) ||
    cvaPercent < 0 ||
    cviPercent < 0
  ) {
    return null;
  }

  const z = confidenceToZTwoSided(confidence);
  const absoluteChange = roundTo(currentValue - previousValue, 3);
  const percentChange = ((currentValue - previousValue) / previousValue) * 100;

  // Classical symmetrical RCV = sqrt(2) * Z * sqrt(CVa^2 + CVi^2)
  const symmetricRcvPercent = Math.SQRT2 * z * Math.sqrt(cvaPercent ** 2 + cviPercent ** 2);

  // Asymmetric log-normal RCV (Fraser / EFLM)
  const cvaFrac = cvaPercent / 100;
  const cviFrac = cviPercent / 100;
  const sigmaLog = Math.sqrt(Math.log(1 + cvaFrac ** 2) + Math.log(1 + cviFrac ** 2));
  const exponent = z * Math.SQRT2 * sigmaLog;
  const logNormalUpperPercent = (Math.exp(exponent) - 1) * 100;
  const logNormalLowerPercent = (Math.exp(-exponent) - 1) * 100;

  return {
    absoluteChange,
    percentChange: roundTo(percentChange, 2),
    symmetricRcvPercent: roundTo(symmetricRcvPercent, 2),
    logNormalUpperPercent: roundTo(logNormalUpperPercent, 2),
    logNormalLowerPercent: roundTo(logNormalLowerPercent, 2),
    exceedsSymmetricRcv: Math.abs(percentChange) > symmetricRcvPercent,
    exceedsLogNormalRcv:
      percentChange > logNormalUpperPercent || percentChange < logNormalLowerPercent,
  };
}

// ---------------- Clinical Calculators ----------------

// 1. Payne Albumin-Corrected Calcium (supports mg/dL + g/dL OR mmol/L + g/L)
export function calculateCorrectedCalcium(
  measuredCa: number,
  albumin: number,
  unit: 'mg/dL' | 'mmol/L' = 'mg/dL'
): { corrected: number; delta: number; unit: string } | null {
  if (!isValidFinite(measuredCa) || !isValidFinite(albumin) || measuredCa <= 0 || albumin <= 0) {
    return null;
  }
  if (unit === 'mg/dL') {
    // albumin in g/dL; standard reference albumin = 4.0 g/dL
    const corrected = measuredCa + 0.8 * (4.0 - albumin);
    return {
      corrected: roundTo(corrected, 2),
      delta: roundTo(corrected - measuredCa, 2),
      unit: 'mg/dL',
    };
  }
  // SI units: Ca in mmol/L, albumin in g/L (standard 40 g/L)
  const corrected = measuredCa + 0.02 * (40 - albumin);
  return {
    corrected: roundTo(corrected, 2),
    delta: roundTo(corrected - measuredCa, 2),
    unit: 'mmol/L',
  };
}

// 2. Anion Gap & Figge Albumin-Corrected Anion Gap
export function calculateAnionGap(params: {
  sodium: number;
  chloride: number;
  bicarbonate: number;
  potassium?: number;
  albuminGdl?: number;
}): {
  anionGap: number;
  anionGapWithK: number | null;
  albuminCorrectedGap: number | null;
} | null {
  const { sodium, chloride, bicarbonate, potassium, albuminGdl } = params;
  if (
    !isValidFinite(sodium) ||
    !isValidFinite(chloride) ||
    !isValidFinite(bicarbonate) ||
    sodium <= 0 ||
    chloride <= 0 ||
    bicarbonate <= 0
  ) {
    return null;
  }

  const anionGap = sodium - (chloride + bicarbonate);
  const anionGapWithK =
    isValidFinite(potassium) && potassium > 0
      ? sodium + potassium - (chloride + bicarbonate)
      : null;

  // Figge et al. (1998): AG_corr = AG + 2.5 * (4.4 - Albumin[g/dL])
  const albuminCorrectedGap =
    isValidFinite(albuminGdl) && albuminGdl > 0
      ? anionGap + 2.5 * (4.4 - albuminGdl)
      : null;

  return {
    anionGap: roundTo(anionGap, 2),
    anionGapWithK: anionGapWithK !== null ? roundTo(anionGapWithK, 2) : null,
    albuminCorrectedGap: albuminCorrectedGap !== null ? roundTo(albuminCorrectedGap, 2) : null,
  };
}

// 3. Calculated Serum Osmolality (mOsm/kg)
export function calculateSerumOsmolality(params: {
  sodiumMmol: number;
  glucose: number;
  nitrogenInput: number;
  nitrogenType: 'BUN' | 'Urea';
  unit: 'conventional' | 'SI';
  measuredOsmolality?: number;
}): { calculatedOsmolality: number; osmolarGap: number | null } | null {
  const { sodiumMmol, glucose, nitrogenInput, nitrogenType, unit, measuredOsmolality } = params;
  if (
    !isValidFinite(sodiumMmol) ||
    !isValidFinite(glucose) ||
    !isValidFinite(nitrogenInput) ||
    sodiumMmol <= 0 ||
    glucose < 0 ||
    nitrogenInput < 0
  ) {
    return null;
  }

  let calculated: number;
  if (unit === 'conventional') {
    // glucose mg/dL, BUN mg/dL (Urea mg/dL / 2.14 = BUN mg/dL)
    const bunMgDl = nitrogenType === 'BUN' ? nitrogenInput : nitrogenInput / 2.14;
    calculated = 2 * sodiumMmol + glucose / 18 + bunMgDl / 2.8;
  } else {
    // SI: mmol/L
    const ureaMmol = nitrogenType === 'Urea' ? nitrogenInput : nitrogenInput * 0.357;
    calculated = 2 * sodiumMmol + glucose + ureaMmol;
  }

  const osmolarGap =
    isValidFinite(measuredOsmolality) && measuredOsmolality > 0
      ? roundTo(measuredOsmolality - calculated, 1)
      : null;

  return {
    calculatedOsmolality: roundTo(calculated, 1),
    osmolarGap,
  };
}

// 4. 2021 CKD-EPI Creatinine Equation (Race-Free, Adults >= 18y)
export function calculateEgfrCkdEpi2021(params: {
  creatinineMgDl: number;
  age: number;
  sex: 'female' | 'male';
}): number | null {
  const { creatinineMgDl, age, sex } = params;
  if (
    !isValidFinite(creatinineMgDl) ||
    !isValidFinite(age) ||
    creatinineMgDl <= 0 ||
    age < 18 ||
    age > 120
  ) {
    return null;
  }

  const kappa = sex === 'female' ? 0.7 : 0.9;
  const alpha = sex === 'female' ? -0.241 : -0.302;
  const sexMultiplier = sex === 'female' ? 1.012 : 1.0;

  const ratio = creatinineMgDl / kappa;
  const egfr =
    142 *
    Math.min(ratio, 1) ** alpha *
    Math.max(ratio, 1) ** -1.2 *
    0.9938 ** age *
    sexMultiplier;

  return roundTo(egfr, 1);
}

// 5. 2021 CKD-EPI Creatinine–Cystatin C Combined Equation (Race-Free, Adults >= 18y)
export function calculateEgfrCrCys2021(params: {
  creatinineMgDl: number;
  cystatinCMgL: number;
  age: number;
  sex: 'female' | 'male';
}): number | null {
  const { creatinineMgDl, cystatinCMgL, age, sex } = params;
  if (
    !isValidFinite(creatinineMgDl) ||
    !isValidFinite(cystatinCMgL) ||
    !isValidFinite(age) ||
    creatinineMgDl <= 0 ||
    cystatinCMgL <= 0 ||
    age < 18 ||
    age > 120
  ) {
    return null;
  }

  const kappa = sex === 'female' ? 0.7 : 0.9;
  const alpha = sex === 'female' ? -0.219 : -0.144;
  const sexMultiplier = sex === 'female' ? 0.963 : 1.0;

  const crRatio = creatinineMgDl / kappa;
  const cysRatio = cystatinCMgL / 0.8;

  const egfr =
    135 *
    Math.min(crRatio, 1) ** alpha *
    Math.max(crRatio, 1) ** -0.544 *
    Math.min(cysRatio, 1) ** -0.323 *
    Math.max(cysRatio, 1) ** -0.778 *
    0.9961 ** age *
    sexMultiplier;

  return roundTo(egfr, 1);
}

// 6. Transferrin Saturation (TSAT %)
export function calculateTsat(ironUgDl: number, tibcUgDl: number): number | null {
  if (!isValidFinite(ironUgDl) || !isValidFinite(tibcUgDl) || ironUgDl < 0 || tibcUgDl <= 0) {
    return null;
  }
  return roundTo((ironUgDl / tibcUgDl) * 100, 1);
}

// 7. Non-HDL Cholesterol (mg/dL or mmol/L)
export function calculateNonHdl(totalChol: number, hdlChol: number): number | null {
  if (
    !isValidFinite(totalChol) ||
    !isValidFinite(hdlChol) ||
    totalChol <= 0 ||
    hdlChol < 0 ||
    hdlChol > totalChol
  ) {
    return null;
  }
  return roundTo(totalChol - hdlChol, 1);
}

// 8. HOMA-IR (shared single source of truth used by TabMetabolismDiabetes and TabClinicalCalculators)
export function calculateHomaIr(fastingGlucoseMgDl: number, fastingInsulinMicroIuMl: number): number | null {
  if (
    !isValidFinite(fastingGlucoseMgDl) ||
    !isValidFinite(fastingInsulinMicroIuMl) ||
    fastingGlucoseMgDl <= 0 ||
    fastingInsulinMicroIuMl <= 0
  ) {
    return null;
  }
  return roundTo((fastingGlucoseMgDl * fastingInsulinMicroIuMl) / 405, 2);
}
