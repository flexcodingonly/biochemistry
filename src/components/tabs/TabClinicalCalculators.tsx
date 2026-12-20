import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Calculator,
  Check,
  Copy,
  FlaskConical,
  Info,
  RotateCcw,
} from 'lucide-react';
import {
  calculateAnionGap,
  calculateCorrectedCalcium,
  calculateEgfrCkdEpi2021,
  calculateEgfrCrCys2021,
  calculateHomaIr,
  calculateNonHdl,
  calculateSerumOsmolality,
  calculateTsat,
} from '../../utils/labCalculations';
import { ModuleGovernancePanel } from '../ModuleFrame';

type CalcId =
  | 'corrected-ca'
  | 'anion-gap'
  | 'osmolality'
  | 'egfr-cr'
  | 'egfr-cr-cys'
  | 'tsat'
  | 'non-hdl'
  | 'homa-ir';

const CALC_MENU: Array<{ id: CalcId; short: string; title: string; badge: string }> = [
  { id: 'corrected-ca', short: 'Düzeltilmiş Ca', title: 'Albümin Düzeltilmiş Kalsiyum (Payne)', badge: 'Elektrolit' },
  { id: 'anion-gap', short: 'Anyon Açığı', title: 'Anyon Açığı ve Figge Albümin Düzeltmesi', badge: 'Asit–Baz' },
  { id: 'osmolality', short: 'Serum Osmolalitesi', title: 'Hesaplanmış Osmolalite & Osmolar Gap', badge: 'Acil / Toksikoloji' },
  { id: 'egfr-cr', short: '2021 CKD-EPI (Cr)', title: '2021 CKD-EPI Kreatinin eGFR (Irktan Bağımsız)', badge: 'Nefroloji' },
  { id: 'egfr-cr-cys', short: '2021 CKD-EPI (Cr+Cys)', title: '2021 CKD-EPI Kreatinin + Sistatin C Kombine', badge: 'KDIGO 2024' },
  { id: 'tsat', short: 'Transferrin Sat. %', title: 'Transferrin Satürasyonu (TSAT)', badge: 'Demir Metabolizması' },
  { id: 'non-hdl', short: 'Non-HDL Kolesterol', title: 'Non-HDL Kolesterol', badge: 'Kardiyovasküler' },
  { id: 'homa-ir', short: 'HOMA-IR', title: 'HOMA-IR (Paylaşılan İnsülin Direnci Modeli)', badge: 'Metabolizma' },
];

export const TabClinicalCalculators: React.FC = () => {
  const [activeCalc, setActiveCalc] = useState<CalcId>('corrected-ca');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // 1. Corrected Ca state
  const [caUnit, setCaUnit] = useState<'mg/dL' | 'mmol/L'>('mg/dL');
  const [caVal, setCaVal] = useState('8.1');
  const [albForCa, setAlbForCa] = useState('2.8');

  // 2. Anion Gap state
  const [naVal, setNaVal] = useState('138');
  const [clVal, setClVal] = useState('101');
  const [hco3Val, setHco3Val] = useState('18');
  const [kVal, setKVal] = useState('');
  const [albForAg, setAlbForAg] = useState('3.0');

  // 3. Osmolality state
  const [osmUnit, setOsmUnit] = useState<'conventional' | 'SI'>('conventional');
  const [osmNa, setOsmNa] = useState('140');
  const [osmGluc, setOsmGluc] = useState('110');
  const [osmNType, setOsmNType] = useState<'BUN' | 'Urea'>('BUN');
  const [osmNVal, setOsmNVal] = useState('18');
  const [measuredOsm, setMeasuredOsm] = useState('');

  // 4 & 5. CKD-EPI state
  const [egfrCr, setEgfrCr] = useState('1.1');
  const [egfrCys, setEgfrCys] = useState('0.95');
  const [egfrAge, setEgfrAge] = useState('45');
  const [egfrSex, setEgfrSex] = useState<'female' | 'male'>('female');

  // 6. TSAT state
  const [ironVal, setIronVal] = useState('45');
  const [tibcVal, setTibcVal] = useState('360');

  // 7. Non-HDL state
  const [tcVal, setTcVal] = useState('215');
  const [hdlVal, setHdlVal] = useState('48');

  // 8. HOMA-IR state (reuses shared calculateHomaIr)
  const [homaGluc, setHomaGluc] = useState('96');
  const [homaIns, setHomaIns] = useState('11.5');

  const correctedCaRes = useMemo(
    () => calculateCorrectedCalcium(Number(caVal), Number(albForCa), caUnit),
    [caVal, albForCa, caUnit]
  );

  const anionGapRes = useMemo(
    () =>
      calculateAnionGap({
        sodium: Number(naVal),
        chloride: Number(clVal),
        bicarbonate: Number(hco3Val),
        potassium: kVal.trim() !== '' ? Number(kVal) : undefined,
        albuminGdl: albForAg.trim() !== '' ? Number(albForAg) : undefined,
      }),
    [naVal, clVal, hco3Val, kVal, albForAg]
  );

  const osmolalityRes = useMemo(
    () =>
      calculateSerumOsmolality({
        sodiumMmol: Number(osmNa),
        glucose: Number(osmGluc),
        nitrogenInput: Number(osmNVal),
        nitrogenType: osmNType,
        unit: osmUnit,
        measuredOsmolality: measuredOsm.trim() !== '' ? Number(measuredOsm) : undefined,
      }),
    [osmNa, osmGluc, osmNVal, osmNType, osmUnit, measuredOsm]
  );

  const egfrCrRes = useMemo(
    () =>
      calculateEgfrCkdEpi2021({
        creatinineMgDl: Number(egfrCr),
        age: Number(egfrAge),
        sex: egfrSex,
      }),
    [egfrCr, egfrAge, egfrSex]
  );

  const egfrCrCysRes = useMemo(
    () =>
      calculateEgfrCrCys2021({
        creatinineMgDl: Number(egfrCr),
        cystatinCMgL: Number(egfrCys),
        age: Number(egfrAge),
        sex: egfrSex,
      }),
    [egfrCr, egfrCys, egfrAge, egfrSex]
  );

  const tsatRes = useMemo(() => calculateTsat(Number(ironVal), Number(tibcVal)), [ironVal, tibcVal]);
  const nonHdlRes = useMemo(() => calculateNonHdl(Number(tcVal), Number(hdlVal)), [tcVal, hdlVal]);
  const homaRes = useMemo(() => calculateHomaIr(Number(homaGluc), Number(homaIns)), [homaGluc, homaIns]);

  const copySummary = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Clipboard blocked in restricted browser contexts
    }
  };

  const resetActive = () => {
    if (activeCalc === 'corrected-ca') {
      setCaUnit('mg/dL');
      setCaVal('8.1');
      setAlbForCa('2.8');
    } else if (activeCalc === 'anion-gap') {
      setNaVal('138');
      setClVal('101');
      setHco3Val('18');
      setKVal('');
      setAlbForAg('3.0');
    } else if (activeCalc === 'osmolality') {
      setOsmUnit('conventional');
      setOsmNa('140');
      setOsmGluc('110');
      setOsmNType('BUN');
      setOsmNVal('18');
      setMeasuredOsm('');
    } else if (activeCalc === 'egfr-cr' || activeCalc === 'egfr-cr-cys') {
      setEgfrCr('1.1');
      setEgfrCys('0.95');
      setEgfrAge('45');
      setEgfrSex('female');
    } else if (activeCalc === 'tsat') {
      setIronVal('45');
      setTibcVal('360');
    } else if (activeCalc === 'non-hdl') {
      setTcVal('215');
      setHdlVal('48');
    } else if (activeCalc === 'homa-ir') {
      setHomaGluc('96');
      setHomaIns('11.5');
    }
  };

  const currentInfo = CALC_MENU.find((c) => c.id === activeCalc) || CALC_MENU[0];

  return (
    <div className="space-y-8">
      {/* Hero */}
      <section className="chem-hero text-white rounded-3xl p-6 sm:p-10 shadow-xl border border-cyan-500/20 relative overflow-hidden">
        <div className="relative z-10 max-w-3xl space-y-3.5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/15 text-cyan-200 border border-cyan-400/30 text-xs font-semibold">
            <Calculator className="w-3.5 h-3.5 text-cyan-300" />
            <span>Modül 04 · Klinik Biyokimya Hesaplayıcıları</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Klinik Biyokimya <span className="text-cyan-300">Hesaplama Araçları</span>
          </h1>
          <p className="text-slate-200 text-xs sm:text-sm sm:leading-relaxed">
            Tamamı tarayıcınızda deterministik olarak çalışan, birim doğrulamalı ve formül
            açıklamalı klinik hesaplayıcılar. Girilen hiçbir değer sunucuya iletilmez veya kaydedilmez.
          </p>
        </div>
      </section>

      {/* Selector Grid + Workspace */}
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Left Menu */}
        <div className="lg:col-span-4 bg-white rounded-3xl p-4 border border-slate-200 shadow-xs space-y-1.5">
          <div className="px-2 pb-2 border-b border-slate-100">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Hesaplayıcı Seçin ({CALC_MENU.length})
            </span>
          </div>
          {CALC_MENU.map((item) => {
            const selected = item.id === activeCalc;
            return (
              <button
                key={item.id}
                onClick={() => setActiveCalc(item.id)}
                className={`w-full p-3 rounded-2xl text-left border transition-all flex items-center justify-between gap-2 ${
                  selected
                    ? 'bg-cyan-50 border-cyan-400 text-slate-900 shadow-xs'
                    : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700'
                }`}
              >
                <div className="min-w-0">
                  <span className="text-xs font-extrabold block truncate">{item.short}</span>
                  <span className="text-[10px] text-slate-500 block">{item.badge}</span>
                </div>
                <span className={selected ? 'text-cyan-700 font-bold' : 'text-slate-300'}>→</span>
              </button>
            );
          })}
        </div>

        {/* Right Calculator Panel */}
        <div className="lg:col-span-8 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-md space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-md bg-cyan-50 text-cyan-800 border border-cyan-200">
                {currentInfo.badge}
              </span>
              <h2 className="text-xl font-extrabold text-slate-900 mt-1">{currentInfo.title}</h2>
            </div>

            <button
              onClick={resetActive}
              className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold inline-flex items-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Sıfırla
            </button>
          </div>

          {/* 1. CORRECTED CALCIUM */}
          {activeCalc === 'corrected-ca' && (
            <div className="space-y-5 text-xs">
              <div className="flex items-center gap-2">
                <span className="font-bold text-slate-700">Birim Sistemi:</span>
                {(['mg/dL', 'mmol/L'] as const).map((u) => (
                  <button
                    key={u}
                    onClick={() => {
                      setCaUnit(u);
                      if (u === 'mg/dL') {
                        setCaVal('8.1');
                        setAlbForCa('2.8');
                      } else {
                        setCaVal('2.02');
                        setAlbForCa('28');
                      }
                    }}
                    className={`px-3 py-1 rounded-xl font-bold border ${
                      caUnit === u ? 'bg-slate-900 text-white border-slate-900' : 'bg-slate-50 text-slate-700 border-slate-200'
                    }`}
                  >
                    {u === 'mg/dL' ? 'Konvansiyonel (mg/dL & g/dL)' : 'SI (mmol/L & g/L)'}
                  </button>
                ))}
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <label className="space-y-1">
                  <span className="font-bold text-slate-700 block">Ölçülen Total Kalsiyum ({caUnit})</span>
                  <input
                    type="number"
                    step="0.01"
                    value={caVal}
                    onChange={(e) => setCaVal(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono font-bold text-slate-900"
                  />
                </label>
                <label className="space-y-1">
                  <span className="font-bold text-slate-700 block">
                    Serum Albümin ({caUnit === 'mg/dL' ? 'g/dL' : 'g/L'})
                  </span>
                  <input
                    type="number"
                    step="0.1"
                    value={albForCa}
                    onChange={(e) => setAlbForCa(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono font-bold text-slate-900"
                  />
                </label>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 font-mono text-[11px] text-slate-700">
                Formül:{' '}
                {caUnit === 'mg/dL'
                  ? 'Düzeltilmiş Ca = Ölçülen Ca + 0.8 × (4.0 − Albümin[g/dL])'
                  : 'Düzeltilmiş Ca = Ölçülen Ca + 0.02 × (40 − Albümin[g/L])'}
              </div>

              {correctedCaRes && (
                <div className="p-5 rounded-2xl bg-cyan-50 border border-cyan-200 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="text-[11px] font-bold uppercase text-cyan-800 block">
                        Albümin Düzeltilmiş Kalsiyum
                      </span>
                      <span className="text-3xl font-extrabold font-mono text-slate-900">
                        {correctedCaRes.corrected} {correctedCaRes.unit}
                      </span>
                      <span className="text-xs text-slate-600 ml-2 font-mono">
                        (Fark: {correctedCaRes.delta >= 0 ? '+' : ''}
                        {correctedCaRes.delta})
                      </span>
                    </div>
                    <button
                      onClick={() =>
                        copySummary(
                          'ca',
                          `Düzeltilmiş Kalsiyum (Payne): ${correctedCaRes.corrected} ${correctedCaRes.unit}`
                        )
                      }
                      className="px-3 py-1.5 rounded-xl bg-white border border-cyan-300 text-cyan-900 font-bold inline-flex items-center gap-1.5"
                    >
                      {copiedId === 'ca' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      Kopyala
                    </button>
                  </div>
                  <p className="text-amber-900 bg-amber-50 border border-amber-200 p-3 rounded-xl flex items-start gap-2">
                    <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <span>
                      <strong>Önemli Klinik Sınırlama:</strong> Asit–baz bozukluklarında (alkaloz/asidoz),
                      yoğun bakım hastalarında, ağır hipertrigliseridemide veya renal osteodistrofide Payne
                      formülü yanıltıcı olabilir; doğrudan <strong>İyonize Kalsiyum</strong> ölçülmelidir.
                    </span>
                  </p>
                </div>
              )}
            </div>
          )}

          {/* 2. ANION GAP */}
          {activeCalc === 'anion-gap' && (
            <div className="space-y-5 text-xs">
              <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3">
                <label className="space-y-1">
                  <span className="font-bold text-slate-700 block">Sodyum (Na+, mmol/L)</span>
                  <input type="number" step="0.1" value={naVal} onChange={(e) => setNaVal(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono font-bold" />
                </label>
                <label className="space-y-1">
                  <span className="font-bold text-slate-700 block">Klor (Cl−, mmol/L)</span>
                  <input type="number" step="0.1" value={clVal} onChange={(e) => setClVal(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono font-bold" />
                </label>
                <label className="space-y-1">
                  <span className="font-bold text-slate-700 block">Bikarbonat (HCO3−, mmol/L)</span>
                  <input type="number" step="0.1" value={hco3Val} onChange={(e) => setHco3Val(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono font-bold" />
                </label>
                <label className="space-y-1">
                  <span className="font-bold text-slate-700 block">Potasyum (Opsiyonel, mmol/L)</span>
                  <input type="number" step="0.1" placeholder="Opsiyonel" value={kVal} onChange={(e) => setKVal(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono" />
                </label>
                <label className="space-y-1">
                  <span className="font-bold text-slate-700 block">Albümin (Figge için, g/dL)</span>
                  <input type="number" step="0.1" placeholder="Örn: 4.0" value={albForAg} onChange={(e) => setAlbForAg(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono" />
                </label>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 font-mono text-[11px] text-slate-700 space-y-1">
                <div>Anyon Açığı (K+ hariç) = Na+ − (Cl− + HCO3−)</div>
                <div>Figge Düzeltmeli Anyon Açığı = AG + 2.5 × (4.4 − Albümin[g/dL])</div>
              </div>

              {anionGapRes && (
                <div className="p-5 rounded-2xl bg-cyan-50 border border-cyan-200 space-y-3">
                  <div className="grid sm:grid-cols-3 gap-3">
                    <div className="bg-white p-3 rounded-xl border border-cyan-200">
                      <span className="text-[10px] font-bold uppercase text-slate-500 block">Standart Anyon Açığı</span>
                      <span className="text-2xl font-extrabold font-mono text-slate-900">{anionGapRes.anionGap} mEq/L</span>
                    </div>
                    <div className="bg-white p-3 rounded-xl border border-cyan-200">
                      <span className="text-[10px] font-bold uppercase text-slate-500 block">Albümin Düzeltmeli (Figge)</span>
                      <span className="text-2xl font-extrabold font-mono text-cyan-800">
                        {anionGapRes.albuminCorrectedGap !== null ? `${anionGapRes.albuminCorrectedGap} mEq/L` : '—'}
                      </span>
                    </div>
                    <div className="bg-white p-3 rounded-xl border border-cyan-200">
                      <span className="text-[10px] font-bold uppercase text-slate-500 block">K+ Dahil Anyon Açığı</span>
                      <span className="text-2xl font-extrabold font-mono text-slate-900">
                        {anionGapRes.anionGapWithK !== null ? `${anionGapRes.anionGapWithK} mEq/L` : 'Girilmedi'}
                      </span>
                    </div>
                  </div>
                  <p className="text-slate-700 leading-relaxed">
                    <strong>Klinik Yorum:</strong> K+ hariç referans genellikle ~8–12 mEq/L civarındadır (ISE yöntemine bağlıdır).
                    Albümin önemli bir ölçülemeyen anyon olduğu için her 1 g/dL albümin düşüşü anyon açığını ~2.5 mEq/L gizler; hipoalbüminemide Figge düzeltmesi olmadan yüksek anyon açıklı metabolik asidoz gözden kaçabilir.
                  </p>
                </div>
              )}
            </div>
          )}

          {/* 3. SERUM OSMOLALITY */}
          {activeCalc === 'osmolality' && (
            <div className="space-y-5 text-xs">
              <div className="flex flex-wrap items-center gap-3">
                <div className="inline-flex rounded-xl bg-slate-100 p-0.5">
                  {(['conventional', 'SI'] as const).map((u) => (
                    <button
                      key={u}
                      onClick={() => {
                        setOsmUnit(u);
                        if (u === 'conventional') {
                          setOsmNa('140');
                          setOsmGluc('110');
                          setOsmNVal('18');
                        } else {
                          setOsmNa('140');
                          setOsmGluc('6.1');
                          setOsmNVal('6.4');
                        }
                      }}
                      className={`px-3 py-1 rounded-lg font-bold ${
                        osmUnit === u ? 'bg-slate-900 text-white' : 'text-slate-600'
                      }`}
                    >
                      {u === 'conventional' ? 'Konvansiyonel (mg/dL)' : 'SI (mmol/L)'}
                    </button>
                  ))}
                </div>

                <div className="inline-flex rounded-xl bg-slate-100 p-0.5">
                  {(['BUN', 'Urea'] as const).map((nt) => (
                    <button
                      key={nt}
                      onClick={() => setOsmNType(nt)}
                      className={`px-3 py-1 rounded-lg font-bold ${
                        osmNType === nt ? 'bg-cyan-700 text-white' : 'text-slate-600'
                      }`}
                    >
                      {nt === 'BUN' ? 'BUN Girişi' : 'Üre Girişi'}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-3">
                <label className="space-y-1">
                  <span className="font-bold text-slate-700 block">Sodyum (mmol/L)</span>
                  <input type="number" step="0.1" value={osmNa} onChange={(e) => setOsmNa(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono font-bold" />
                </label>
                <label className="space-y-1">
                  <span className="font-bold text-slate-700 block">
                    Glukoz ({osmUnit === 'conventional' ? 'mg/dL' : 'mmol/L'})
                  </span>
                  <input type="number" step="0.1" value={osmGluc} onChange={(e) => setOsmGluc(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono font-bold" />
                </label>
                <label className="space-y-1">
                  <span className="font-bold text-slate-700 block">
                    {osmNType} ({osmUnit === 'conventional' ? 'mg/dL' : 'mmol/L'})
                  </span>
                  <input type="number" step="0.1" value={osmNVal} onChange={(e) => setOsmNVal(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono font-bold" />
                </label>
                <label className="space-y-1">
                  <span className="font-bold text-slate-700 block">Ölçülen Osmolalite (Opsiyonel)</span>
                  <input type="number" step="0.1" placeholder="mOsm/kg" value={measuredOsm} onChange={(e) => setMeasuredOsm(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono" />
                </label>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 font-mono text-[11px] text-slate-700">
                {osmUnit === 'conventional'
                  ? 'Formül: 2×Na + Glukoz/18 + BUN/2.8 (Üre seçiliyse BUN = Üre / 2.14)'
                  : 'Formül: 2×Na + Glukoz[mmol/L] + Üre[mmol/L] (BUN seçiliyse Üre = BUN × 0.357)'}
              </div>

              {osmolalityRes && (
                <div className="p-5 rounded-2xl bg-cyan-50 border border-cyan-200 grid sm:grid-cols-2 gap-4">
                  <div className="bg-white p-4 rounded-xl border border-cyan-200">
                    <span className="text-[10px] font-bold uppercase text-slate-500 block">Hesaplanmış Osmolalite</span>
                    <span className="text-3xl font-extrabold font-mono text-slate-900">
                      {osmolalityRes.calculatedOsmolality} mOsm/kg
                    </span>
                    <span className="text-[11px] text-slate-500 block mt-1">Örnek yetişkin referansı: ~275–295 mOsm/kg</span>
                  </div>
                  <div className="bg-white p-4 rounded-xl border border-cyan-200">
                    <span className="text-[10px] font-bold uppercase text-slate-500 block">Osmolar Gap (Ölçülen − Hesaplanan)</span>
                    <span className="text-3xl font-extrabold font-mono text-cyan-800">
                      {osmolalityRes.osmolarGap !== null ? `${osmolalityRes.osmolarGap} mOsm/kg` : 'Ölçülen girilmedi'}
                    </span>
                    <span className="text-[11px] text-slate-500 block mt-1">
                      Gap &gt;10–15 mOsm/kg etanol, metanol, etilen glikol veya mannitol varlığını düşündürebilir.
                    </span>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* 4 & 5. CKD-EPI 2021 Cr & Cr-Cys */}
          {(activeCalc === 'egfr-cr' || activeCalc === 'egfr-cr-cys') && (
            <div className="space-y-5 text-xs">
              <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-3">
                <label className="space-y-1">
                  <span className="font-bold text-slate-700 block">Kreatinin (mg/dL)</span>
                  <input type="number" step="0.01" value={egfrCr} onChange={(e) => setEgfrCr(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono font-bold" />
                </label>
                {activeCalc === 'egfr-cr-cys' && (
                  <label className="space-y-1">
                    <span className="font-bold text-slate-700 block">Sistatin C (mg/L)</span>
                    <input type="number" step="0.01" value={egfrCys} onChange={(e) => setEgfrCys(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono font-bold" />
                  </label>
                )}
                <label className="space-y-1">
                  <span className="font-bold text-slate-700 block">Yaş (≥ 18 yıl)</span>
                  <input type="number" min="18" max="120" value={egfrAge} onChange={(e) => setEgfrAge(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono font-bold" />
                </label>
                <label className="space-y-1">
                  <span className="font-bold text-slate-700 block">Cinsiyet</span>
                  <select value={egfrSex} onChange={(e) => setEgfrSex(e.target.value as 'female' | 'male')} className="w-full px-3 py-2 rounded-xl border border-slate-300 font-semibold">
                    <option value="female">Kadın</option>
                    <option value="male">Erkek</option>
                  </select>
                </label>
              </div>

              {Number(egfrAge) < 18 && (
                <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-900">
                  2021 CKD-EPI denklemi yalnızca 18 yaş ve üzeri erişkinler için geçerlidir; pediatrik yaş grubunda Bedside Schwartz veya CKiD-U25 gibi pediatrik denklemler kullanılmalıdır.
                </div>
              )}

              {(activeCalc === 'egfr-cr' ? egfrCrRes : egfrCrCysRes) !== null && (
                <div className="p-5 rounded-2xl bg-cyan-50 border border-cyan-200 space-y-2">
                  <span className="text-[11px] font-bold uppercase text-cyan-800 block">
                    {activeCalc === 'egfr-cr'
                      ? '2021 CKD-EPI Kreatinin eGFR (Irktan Bağımsız)'
                      : '2021 CKD-EPI Kreatinin + Sistatin C Kombine eGFR'}
                  </span>
                  <div className="text-3xl font-extrabold font-mono text-slate-900">
                    {activeCalc === 'egfr-cr' ? egfrCrRes : egfrCrCysRes} mL/dk/1.73m²
                  </div>
                  <p className="text-slate-700 leading-relaxed">
                    <strong>Sınırlamalar (KDIGO 2024):</strong> Akut böbrek hasarında (kreatinin hızlı değişirken), gebelikte, aşırı kas kütlesi veya sarkopenide yalnızca kreatinin bazlı eGFR yanılabilir; KDIGO 2024 şüphede kombine eGFRCr-Cys önermektedir.
                  </p>
                </div>
              )}
            </div>
          )}

          {/* 6. TSAT */}
          {activeCalc === 'tsat' && (
            <div className="space-y-5 text-xs">
              <div className="grid sm:grid-cols-2 gap-4">
                <label className="space-y-1">
                  <span className="font-bold text-slate-700 block">Serum Demiri (µg/dL)</span>
                  <input type="number" step="1" value={ironVal} onChange={(e) => setIronVal(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono font-bold" />
                </label>
                <label className="space-y-1">
                  <span className="font-bold text-slate-700 block">Total Demir Bağlama Kapasitesi — TDBK (µg/dL)</span>
                  <input type="number" step="1" value={tibcVal} onChange={(e) => setTibcVal(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono font-bold" />
                </label>
              </div>
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 font-mono text-[11px]">
                Formül: TSAT (%) = (Serum Demiri / TDBK) × 100
              </div>
              {tsatRes !== null && (
                <div className="p-5 rounded-2xl bg-cyan-50 border border-cyan-200 space-y-2">
                  <div className="text-3xl font-extrabold font-mono text-slate-900">%{tsatRes}</div>
                  <p className="text-slate-700">
                    Tipik yetişkin aralığı %20–50; &lt;%16–20 demir eksikliği veya fonksiyonel demir açığını, sürekli &gt;%45–50 ise kalıtsal hemokromatoz veya aşırı demir yükünü düşündürebilir. Son 24 saatte demir hapı alımı serum demirini yapay yükselterek TSAT’ı bozar.
                  </p>
                </div>
              )}
            </div>
          )}

          {/* 7. NON-HDL */}
          {activeCalc === 'non-hdl' && (
            <div className="space-y-5 text-xs">
              <div className="grid sm:grid-cols-2 gap-4">
                <label className="space-y-1">
                  <span className="font-bold text-slate-700 block">Total Kolesterol (mg/dL veya mmol/L)</span>
                  <input type="number" step="0.1" value={tcVal} onChange={(e) => setTcVal(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono font-bold" />
                </label>
                <label className="space-y-1">
                  <span className="font-bold text-slate-700 block">HDL-Kolesterol (Total ile aynı birimde)</span>
                  <input type="number" step="0.1" value={hdlVal} onChange={(e) => setHdlVal(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono font-bold" />
                </label>
              </div>
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 font-mono text-[11px]">
                Formül: Non-HDL Kolesterol = Total Kolesterol − HDL-Kolesterol
              </div>
              {nonHdlRes !== null ? (
                <div className="p-5 rounded-2xl bg-cyan-50 border border-cyan-200 space-y-2">
                  <div className="text-3xl font-extrabold font-mono text-slate-900">{nonHdlRes}</div>
                  <p className="text-slate-700">
                    Tüm aterojenik ApoB içeren partikülleri (LDL, VLDL, IDL, kalıntı ve Lp(a)) özetler ve açlık gerektirmez; özellikle yüksek trigliseridli bireylerde hesaplanan LDL-K’ya göre kardiyovasküler riski daha tutarlı yansıtır.
                  </p>
                </div>
              ) : (
                <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-900">
                  HDL-Kolesterol Total Kolesterolden büyük olamaz; lütfen tutarlı pozitif değerler giriniz.
                </div>
              )}
            </div>
          )}

          {/* 8. HOMA-IR */}
          {activeCalc === 'homa-ir' && (
            <div className="space-y-5 text-xs">
              <div className="grid sm:grid-cols-2 gap-4">
                <label className="space-y-1">
                  <span className="font-bold text-slate-700 block">Açlık Glukozu (mg/dL)</span>
                  <input type="number" step="0.1" value={homaGluc} onChange={(e) => setHomaGluc(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono font-bold" />
                </label>
                <label className="space-y-1">
                  <span className="font-bold text-slate-700 block">Açlık İnsülini (µIU/mL)</span>
                  <input type="number" step="0.1" value={homaIns} onChange={(e) => setHomaIns(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono font-bold" />
                </label>
              </div>
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 font-mono text-[11px]">
                Formül: HOMA-IR = (Açlık Glukozu[mg/dL] × Açlık İnsülini[µIU/mL]) / 405
              </div>
              {homaRes !== null && (
                <div className="p-5 rounded-2xl bg-cyan-50 border border-cyan-200 space-y-2">
                  <div className="text-3xl font-extrabold font-mono text-slate-900">{homaRes}</div>
                  <p className="text-slate-700 leading-relaxed">
                    <strong>Önemli Metodolojik Uyarı:</strong> HOMA-IR için tüm dünyada geçerli tek bir
                    tanısal cutoff (ör. kesin 2.5 veya 3.0) yoktur; insülin kitleri arası
                    standardizasyon farkı, popülasyon dağılımı ve ekzojen insülin kullanımı yorumu
                    değiştirir. Diyabet tanısı HOMA-IR ile değil Açlık Glukozu, OGTT ve HbA1c ile konur.
                  </p>
                </div>
              )}
            </div>
          )}

          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-[11px] text-slate-600 flex items-start gap-2">
            <Info className="w-4 h-4 text-cyan-700 shrink-0 mt-0.5" />
            <span>
              Bu hesaplayıcılar yalnızca eğitim ve klinik biyokimya karar destek bilgilendirmesi amaçlıdır;
              bireysel tanı veya doz değişikliği için sorumlu hekimin klinik değerlendirmesi esastır.
            </span>
          </div>
        </div>
      </div>

      <ModuleGovernancePanel
        scientificBasis="Payne albümin düzeltmesi, Figge albümin düzeltmeli anyon açığı, serum osmolalite denklemi, 2021 ırktan bağımsız CKD-EPI denklemleri (KDIGO 2024), TSAT, Non-HDL kolesterol ve HOMA-IR denklemleri."
        assumptions={[
          'CKD-EPI 2021 denklemleri IDMS-izlenebilir kreatinin ve IFCC-standardize sistatin C varsayımıyla ≥18 yaş yetişkin kararlı renal fonksiyon için geliştirilmiştir.',
          'Tüm girdilerin aynı hastaya ait eşzamanlı örnekler olduğu ve belirtilen birim sisteminde girildiği varsayılır.',
        ]}
        limitations={[
          'Akut böbrek hasarında, gebelikte veya ekstrem vücut kompozisyonlarında statik eGFR hesaplamaları güvenilir değildir.',
          'İnsülin analizlerinin uluslararası standardizasyon eksikliği nedeniyle HOMA-IR laboratuvar kitine bağlıdır ve tek başına hastalık tanısı koydurmaz.',
        ]}
        referenceIds={['kdigo-ckd-2024', 'ckd-epi-2021', 'payne-ca', 'figge-ag', 'eflm-eas-lipids', 'who-ferritin-2020', 'ada-2025']}
        reviewedAt="2026-12-16"
      />
    </div>
  );
};
