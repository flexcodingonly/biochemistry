import assert from 'node:assert/strict';
import test from 'node:test';
import {
  calculateAnionGap,
  calculateCorrectedCalcium,
  calculateEgfrCkdEpi2021,
  calculateEgfrCrCys2021,
  calculateExpandedUncertainty,
  calculateHomaIr,
  calculateNonHdl,
  calculateQcStats,
  calculateRcvAnalysis,
  calculateSerumOsmolality,
  calculateTsat,
  evaluateWestgardRules,
  exportQcCsv,
  parseQcCsv,
} from '../src/utils/labCalculations';
import { LAB_REFERENCE_CATALOG } from '../src/data/labReferenceData';
import { INTERFERENCE_RECORDS } from '../src/data/interferenceData';
import { CLINICAL_PATHWAYS } from '../src/data/testSelectionData';
import { convertTdmUnit, TDM_DRUGS } from '../src/data/tdmData';
import { convertRefUnit, REFERENCE_LAB_ANALYTES } from '../src/data/referenceIntervalLabData';
import { buildTabUrl, getTestSearchKeywords, resolveRouteFromLocation } from '../src/utils/seo';

test('86-test laboratory catalog remains intact with unique IDs', () => {
  assert.equal(LAB_REFERENCE_CATALOG.length, 86);
  const uniqueIds = new Set(LAB_REFERENCE_CATALOG.map((t) => t.id));
  assert.equal(uniqueIds.size, 86);
});

test('Corrected Calcium (Payne) handles conventional and SI units plus invalid inputs', () => {
  const res = calculateCorrectedCalcium(7.6, 2.5, 'mg/dL');
  assert.ok(res);
  assert.equal(res.corrected, 8.8);
  assert.equal(res.delta, 1.2);

  const resSi = calculateCorrectedCalcium(1.9, 25, 'mmol/L');
  assert.ok(resSi);
  assert.equal(resSi.corrected, 2.2);

  assert.equal(calculateCorrectedCalcium(NaN, 4.0, 'mg/dL'), null);
  assert.equal(calculateCorrectedCalcium(9.0, 0, 'mg/dL'), null);
});

test('Anion Gap and Figge Albumin Correction guard invalid bounds', () => {
  const res = calculateAnionGap({
    sodium: 140,
    chloride: 102,
    bicarbonate: 24,
    potassium: 4.2,
    albuminGdl: 2.4,
  });
  assert.ok(res);
  assert.equal(res.anionGap, 14);
  assert.equal(res.anionGapWithK, 18.2);
  // 14 + 2.5 * (4.4 - 2.4) = 19
  assert.equal(res.albuminCorrectedGap, 19);

  assert.equal(
    calculateAnionGap({ sodium: 0, chloride: 100, bicarbonate: 24 }),
    null
  );
});

test('Serum Osmolality handles BUN vs Urea and SI units', () => {
  const conv = calculateSerumOsmolality({
    sodiumMmol: 140,
    glucose: 90,
    nitrogenInput: 14,
    nitrogenType: 'BUN',
    unit: 'conventional',
    measuredOsmolality: 295,
  });
  assert.ok(conv);
  // 2*140 + 90/18 + 14/2.8 = 280 + 5 + 5 = 290
  assert.equal(conv.calculatedOsmolality, 290);
  assert.equal(conv.osmolarGap, 5);

  const si = calculateSerumOsmolality({
    sodiumMmol: 140,
    glucose: 5,
    nitrogenInput: 5,
    nitrogenType: 'Urea',
    unit: 'SI',
  });
  assert.ok(si);
  assert.equal(si.calculatedOsmolality, 290);
});

test('2021 CKD-EPI Creatinine and Combined Cr-CysC match published formula values', () => {
  const egfrFemale = calculateEgfrCkdEpi2021({
    creatinineMgDl: 0.9,
    age: 50,
    sex: 'female',
  });
  assert.ok(egfrFemale !== null && egfrFemale > 75 && egfrFemale < 80);

  const egfrCombined = calculateEgfrCrCys2021({
    creatinineMgDl: 1.0,
    cystatinCMgL: 1.0,
    age: 60,
    sex: 'male',
  });
  assert.ok(egfrCombined !== null && egfrCombined > 75 && egfrCombined < 88);

  // Pediatric / invalid age excluded from adult CKD-EPI
  assert.equal(
    calculateEgfrCkdEpi2021({ creatinineMgDl: 0.8, age: 12, sex: 'female' }),
    null
  );
});

test('TSAT, Non-HDL, and HOMA-IR calculations and boundary guards', () => {
  assert.equal(calculateTsat(60, 300), 20);
  assert.equal(calculateTsat(60, 0), null);

  assert.equal(calculateNonHdl(210, 50), 160);
  assert.equal(calculateNonHdl(150, 180), null);

  assert.equal(calculateHomaIr(90, 9), 2);
  assert.equal(calculateHomaIr(0, 10), null);
});

test('Westgard multirules distinguish warning vs rejection across single and multi-level runs', () => {
  const warningOnly = evaluateWestgardRules([
    { label: 'Seviye 1', targetMean: 100, targetSd: 3, values: [100, 107] },
  ]);
  assert.equal(warningOnly.status, 'warning');
  assert.equal(warningOnly.violations[0].rule, '1-2s');

  const reject1_3s = evaluateWestgardRules([
    { label: 'Seviye 1', targetMean: 100, targetSd: 3, values: [100, 110] },
  ]);
  assert.equal(reject1_3s.status, 'rejected');
  assert.ok(reject1_3s.violations.some((v) => v.rule === '1-3s'));

  const reject2_2s = evaluateWestgardRules([
    { label: 'Seviye 1', targetMean: 100, targetSd: 3, values: [107, 107.5] },
  ]);
  assert.equal(reject2_2s.status, 'rejected');
  assert.ok(reject2_2s.violations.some((v) => v.rule === '2-2s'));

  const rejectR_4sAcross = evaluateWestgardRules([
    { label: 'Seviye 1', targetMean: 100, targetSd: 3, values: [107] },
    { label: 'Seviye 2', targetMean: 200, targetSd: 5, values: [189] },
  ]);
  assert.equal(rejectR_4sAcross.status, 'rejected');
  assert.ok(rejectR_4sAcross.violations.some((v) => v.rule === 'R-4s'));

  const reject10x = evaluateWestgardRules([
    {
      label: 'Seviye 1',
      targetMean: 100,
      targetSd: 3,
      values: [101, 102, 101.5, 102.2, 101.1, 100.8, 101.9, 102.4, 101.3, 102.1],
    },
  ]);
  assert.equal(reject10x.status, 'rejected');
  assert.ok(reject10x.violations.some((v) => v.rule === '10x'));
});

test('QC stats, Sigma metric, Measurement Uncertainty, and CSV round-trip', () => {
  const stats = calculateQcStats([100, 102, 98, 101, 99], 100, 10);
  assert.ok(stats);
  assert.equal(stats.mean, 100);
  assert.ok(stats.sigmaMetric !== null && stats.sigmaMetric > 6);

  const mu = calculateExpandedUncertainty(2.0, 1.5, 2);
  assert.equal(mu, 5.0);

  const csv = exportQcCsv([{ label: 'L1', targetMean: 100, targetSd: 2, values: [100, 101.5] }]);
  const parsed = parseQcCsv('100, 101.5\n99.2');
  assert.ok(csv.includes('L1'));
  assert.deepEqual(parsed, [100, 101.5, 99.2]);
});

test('RCV symmetric and log-normal calculations behave consistently', () => {
  const rcv = calculateRcvAnalysis({
    previousValue: 0.9,
    currentValue: 1.25,
    cvaPercent: 2.5,
    cviPercent: 4.5,
    confidence: 95,
  });
  assert.ok(rcv);
  // % change = +38.89%, RCV ~ 14.27%
  assert.equal(rcv.exceedsSymmetricRcv, true);
  assert.equal(rcv.exceedsLogNormalRcv, true);

  assert.equal(
    calculateRcvAnalysis({
      previousValue: 0,
      currentValue: 1.0,
      cvaPercent: 2,
      cviPercent: 5,
    }),
    null
  );
});

test('TDM and Reference Lab unit conversions validate domains and directions', () => {
  // Valproate: 1 ug/mL = 6.934 umol/L
  assert.equal(convertTdmUnit(100, 6.934, 'to-si'), 693.4);
  assert.equal(convertTdmUnit(693.4, 6.934, 'to-conv'), 100);
  assert.equal(convertTdmUnit(-5, 6.934, 'to-si'), null);

  // Glucose: 100 mg/dL * 0.0555 = 5.55 mmol/L
  assert.equal(convertRefUnit(100, 0.0555, 'to-si'), 5.55);
  assert.equal(convertRefUnit(5.55, 0.0555, 'to-conv'), 100);
  assert.equal(convertRefUnit(NaN, 0.0555, 'to-si'), null);

  assert.equal(TDM_DRUGS.length, 4);
  assert.ok(REFERENCE_LAB_ANALYTES.length >= 6);
});

test('Module datasets (17 interferences, 10 pathways) and dual clean/legacy routing work safely', () => {
  assert.equal(INTERFERENCE_RECORDS.length, 17);
  assert.equal(CLINICAL_PATHWAYS.length, 10);

  const validIds = new Set(LAB_REFERENCE_CATALOG.map((t) => t.id));
  assert.equal(buildTabUrl('tahlil-rehberi', 'ldl'), '/tahlil/ldl/');
  assert.equal(buildTabUrl('hesaplayicilar'), '/bolum/hesaplayicilar/');
  assert.equal(buildTabUrl('uzman-hub'), '/bolum/uzman-hub/');

  const legacy = resolveRouteFromLocation('/', '?sekme=tahlil-rehberi&test=ldl', validIds);
  assert.equal(legacy.isUnknownRoute, false);
  assert.equal(legacy.routeMode, 'legacy');
  assert.equal(legacy.testId, 'ldl');

  const clean = resolveRouteFromLocation('/bolum/interferans-atlasi/', '', validIds);
  assert.equal(clean.isUnknownRoute, false);
  assert.equal(clean.tab, 'interferans-atlasi');

  const specialist = resolveRouteFromLocation('/bolum/uzman-hub/', '', validIds);
  assert.equal(specialist.isUnknownRoute, false);
  assert.equal(specialist.tab, 'uzman-hub');

  const invalid = resolveRouteFromLocation('/olmayan-rota', '', validIds);
  assert.equal(invalid.isUnknownRoute, true);

  const invalidQuery = resolveRouteFromLocation('/', '?sekme=gecersiz-sekme', validIds);
  assert.equal(invalidQuery.isUnknownRoute, true);

  const ldl = LAB_REFERENCE_CATALOG.find((t) => t.id === 'ldl');
  assert.ok(ldl);
  const ldlKeywords = getTestSearchKeywords(ldl);
  assert.ok(ldlKeywords.some((k) => k.toLowerCase().includes('kaç olmalı')));
  assert.ok(ldlKeywords.some((k) => k.toLowerCase().includes('e-nabız')));
  assert.ok(ldlKeywords.length >= 18);
});
