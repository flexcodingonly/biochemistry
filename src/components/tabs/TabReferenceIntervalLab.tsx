import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeftRight,
  ArrowRight,
  Beaker,
  Info,
  SlidersHorizontal,
} from 'lucide-react';
import { convertRefUnit, REFERENCE_LAB_ANALYTES } from '../../data/referenceIntervalLabData';
import { ModuleGovernancePanel } from '../ModuleFrame';

interface Props {
  onOpenTest?: (testId: string) => void;
}

export const TabReferenceIntervalLab: React.FC<Props> = ({ onOpenTest }) => {
  const [selectedAnalyteId, setSelectedAnalyteId] = useState<string>('glukoz');
  const analyte =
    REFERENCE_LAB_ANALYTES.find((a) => a.id === selectedAnalyteId) || REFERENCE_LAB_ANALYTES[0];

  const [partitionIdx, setPartitionIdx] = useState<number>(0);
  const partition = analyte.partitions[partitionIdx] || analyte.partitions[0];

  const [localLowInput, setLocalLowInput] = useState<string>(String(partition.refLow));
  const [localHighInput, setLocalHighInput] = useState<string>(String(partition.refHigh));
  const [patientValueInput, setPatientValueInput] = useState<string>(
    String(Math.round(((partition.refLow + partition.refHigh) / 2) * 10) / 10)
  );
  const [convInput, setConvInput] = useState<string>(String(partition.refHigh));
  const [convDir, setConvDir] = useState<'to-si' | 'to-conv'>('to-si');

  const handleSelectAnalyte = (id: string) => {
    const next = REFERENCE_LAB_ANALYTES.find((a) => a.id === id) || REFERENCE_LAB_ANALYTES[0];
    const p0 = next.partitions[0];
    setSelectedAnalyteId(next.id);
    setPartitionIdx(0);
    setLocalLowInput(String(p0.refLow));
    setLocalHighInput(String(p0.refHigh));
    setPatientValueInput(String(Math.round(((p0.refLow + p0.refHigh) / 2) * 10) / 10));
    setConvInput(String(p0.refHigh));
  };

  const handleSelectPartition = (idx: number) => {
    const p = analyte.partitions[idx] || analyte.partitions[0];
    setPartitionIdx(idx);
    setLocalLowInput(String(p.refLow));
    setLocalHighInput(String(p.refHigh));
    setPatientValueInput(String(Math.round(((p.refLow + p.refHigh) / 2) * 10) / 10));
  };

  const lowNum = Number(localLowInput.replace(',', '.'));
  const highNum = Number(localHighInput.replace(',', '.'));
  const valNum = Number(patientValueInput.replace(',', '.'));
  const isRangeValid = Number.isFinite(lowNum) && Number.isFinite(highNum) && lowNum < highNum;
  const isValueValid = Number.isFinite(valNum);

  const barMetrics = useMemo(() => {
    const min = Math.min(analyte.scaleMin, isRangeValid ? lowNum * 0.8 : analyte.scaleMin);
    const max = Math.max(analyte.scaleMax, isRangeValid ? highNum * 1.2 : analyte.scaleMax);
    const span = Math.max(1e-6, max - min);
    const toPct = (v: number) => Math.min(100, Math.max(0, ((v - min) / span) * 100));
    return {
      lowPct: isRangeValid ? toPct(lowNum) : 25,
      highPct: isRangeValid ? toPct(highNum) : 75,
      valPct: isValueValid ? toPct(valNum) : 50,
    };
  }, [analyte.scaleMin, analyte.scaleMax, lowNum, highNum, valNum, isRangeValid, isValueValid]);

  const convertedUnitResult = useMemo(
    () => convertRefUnit(Number(convInput.replace(',', '.')), analyte.factorToSi, convDir),
    [convInput, analyte.factorToSi, convDir]
  );

  return (
    <div className="space-y-8">
      {/* Hero */}
      <section className="chem-hero text-white rounded-3xl p-6 sm:p-10 shadow-xl border border-cyan-500/20 relative overflow-hidden">
        <div className="relative z-10 max-w-3xl space-y-3.5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/15 text-cyan-200 border border-cyan-400/30 text-xs font-semibold">
            <Beaker className="w-3.5 h-3.5 text-cyan-300" />
            <span>Modül 07 · Referans Aralığı, Karar Limiti ve Yöntem Laboratuvarı</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Referans Aralığı mı, <span className="text-cyan-300">Klinik Karar Limiti mi?</span>
          </h1>
          <p className="text-slate-200 text-xs sm:text-sm sm:leading-relaxed">
            Laboratuvar raporundaki alt–üst sınırlar sağlıklı popülasyonun orta %95 dağılımıdır; tanı koyduran
            klinik karar limitleri (ADA, KDIGO vb.) ile kritik/panik eşikler farklı kavramlardır. Yaş,
            cinsiyet, gebelik ve ölçüm yöntemi sınırları nasıl kaydırır?
          </p>
        </div>
      </section>

      {/* Analyte Selector */}
      <div className="flex flex-wrap gap-2">
        {REFERENCE_LAB_ANALYTES.map((a) => (
          <button
            key={a.id}
            onClick={() => handleSelectAnalyte(a.id)}
            className={`px-4 py-2 rounded-2xl text-xs font-bold border transition-all ${
              a.id === analyte.id
                ? 'bg-slate-900 text-white border-cyan-500 shadow-sm'
                : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-700'
            }`}
          >
            {a.shortName} ({a.conventionalUnit})
          </button>
        ))}
      </div>

      {/* Main Workspace */}
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Left: Partition Selector, Local Interval Input & Visual Gauge */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-md space-y-6 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
            <div>
              <h2 className="text-xl font-extrabold text-slate-900">{analyte.name}</h2>
              <span className="text-[11px] text-slate-500">{analyte.provenanceNote}</span>
            </div>
            {onOpenTest && (
              <button
                onClick={() => onOpenTest(analyte.id)}
                className="px-3 py-1.5 rounded-xl bg-cyan-50 text-cyan-800 border border-cyan-200 font-bold inline-flex items-center gap-1 hover:bg-cyan-100"
              >
                Test Detayı
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Age/Sex/Pregnancy Partitions */}
          <div className="space-y-2">
            <span className="font-bold text-slate-700 block uppercase tracking-wider text-[11px]">
              Popülasyon / Yaş / Cinsiyet Alt Grubu:
            </span>
            <div className="flex flex-wrap gap-2">
              {analyte.partitions.map((p, idx) => (
                <button
                  key={p.id}
                  onClick={() => handleSelectPartition(idx)}
                  className={`px-3 py-2 rounded-xl border font-semibold text-left transition-colors ${
                    partitionIdx === idx
                      ? 'bg-cyan-50 border-cyan-400 text-cyan-950'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <div>{p.populationLabel}</div>
                  <div className="text-[10px] text-slate-500 font-mono">
                    {p.refLow}–{p.refHigh} {p.unit} · {p.specimen}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-3 flex-wrap">
            <div>
              <span className="font-bold text-slate-800 block">Seçili Alt Grup Notu:</span>
              <p className="text-slate-600 mt-0.5">{partition.notes}</p>
            </div>
            <span
              className={`px-2.5 py-1 rounded-full text-[10px] font-bold shrink-0 ${
                partition.evidenceType === 'published'
                  ? 'bg-emerald-100 text-emerald-900'
                  : 'bg-amber-100 text-amber-900'
              }`}
            >
              {partition.evidenceType === 'published'
                ? 'Yayınlanmış Kılavuz Sınırı'
                : 'Eğitim Amaçlı Örnek Aralık'}
            </span>
          </div>

          {/* Local Lab Override + Patient Value */}
          <div className="grid sm:grid-cols-3 gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-200">
            <label className="space-y-1">
              <span className="font-bold text-slate-700 block">Kendi Rapor Alt Sınırınız</span>
              <input
                type="number"
                step="any"
                value={localLowInput}
                onChange={(e) => setLocalLowInput(e.target.value)}
                className="w-full px-3 py-1.5 rounded-xl bg-white border border-slate-300 font-mono font-bold"
              />
            </label>
            <label className="space-y-1">
              <span className="font-bold text-slate-700 block">Kendi Rapor Üst Sınırınız</span>
              <input
                type="number"
                step="any"
                value={localHighInput}
                onChange={(e) => setLocalHighInput(e.target.value)}
                className="w-full px-3 py-1.5 rounded-xl bg-white border border-slate-300 font-mono font-bold"
              />
            </label>
            <label className="space-y-1">
              <span className="font-bold text-cyan-800 block">Sonucunuz ({partition.unit})</span>
              <input
                type="number"
                step="any"
                value={patientValueInput}
                onChange={(e) => setPatientValueInput(e.target.value)}
                className="w-full px-3 py-1.5 rounded-xl bg-white border border-cyan-400 font-mono font-bold text-slate-900"
              />
            </label>
          </div>

          {!isRangeValid && (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-900">
              Alt referans sınırı üst sınırdan küçük olmalıdır.
            </div>
          )}

          {/* Visual Comparison Bar */}
          {isRangeValid && isValueValid && (
            <div className="space-y-2 pt-3">
              <div className="flex justify-between font-bold text-[11px] text-slate-600">
                <span>Düşük Bölge (&lt;{lowNum})</span>
                <span className="text-emerald-700">
                  Yerel Referans (%95): {lowNum}–{highNum} {partition.unit}
                </span>
                <span>Yüksek Bölge (&gt;{highNum})</span>
              </div>

              <div className="relative pt-6 pb-2">
                <div className="h-4 rounded-full overflow-hidden flex bg-slate-200">
                  <div style={{ width: `${barMetrics.lowPct}%` }} className="bg-amber-400" />
                  <div
                    style={{ width: `${Math.max(2, barMetrics.highPct - barMetrics.lowPct)}%` }}
                    className="bg-emerald-500"
                  />
                  <div style={{ width: `${Math.max(0, 100 - barMetrics.highPct)}%` }} className="bg-rose-500" />
                </div>

                <div
                  style={{ left: `${barMetrics.valPct}%` }}
                  className="absolute top-0 -translate-x-1/2 flex flex-col items-center"
                >
                  <span className="px-2 py-0.5 rounded-md bg-slate-900 text-white font-mono text-[10px] font-bold">
                    {valNum}
                  </span>
                  <div className="w-0 h-0 border-l-4 border-l-transparent border-r-4 border-r-transparent border-t-4 border-t-slate-900" />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right: Decision Limits vs Critical Values + Method Comparator + Unit Converter */}
        <div className="lg:col-span-5 space-y-6 text-xs">
          {/* Decision vs Critical Limits */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-3">
            <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-cyan-700" />
              <span>Referans Aralığı vs Karar Limiti vs Kritik Değer</span>
            </h3>

            <div className="space-y-2.5">
              {analyte.decisionAndCriticalLimits.map((item, idx) => (
                <div
                  key={idx}
                  className={`p-3.5 rounded-2xl border ${
                    item.thresholdType === 'critical'
                      ? 'bg-rose-50 border-rose-200 text-rose-950'
                      : 'bg-indigo-50 border-indigo-200 text-indigo-950'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold">{item.label}</span>
                    <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-white/80">
                      {item.thresholdType === 'critical' ? 'Kritik Eşikler' : 'Karar Limiti'}
                    </span>
                  </div>
                  <div className="font-mono font-extrabold text-sm mt-1">{item.valueText}</div>
                  <p className="text-[11px] opacity-85 mt-1">{item.sourceNote}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Method / Analyzer Comparator */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-3">
            <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-600" />
              <span>Yöntem ve Analizör Karşılaştırması</span>
            </h3>
            <div className="grid grid-cols-2 gap-2 text-[11px]">
              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-slate-500 block">Yöntem A</span>
                <strong className="text-slate-900">{analyte.methodComparison.methodA}</strong>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-slate-500 block">Yöntem B</span>
                <strong className="text-slate-900">{analyte.methodComparison.methodB}</strong>
              </div>
            </div>
            <p className="text-slate-600 leading-relaxed">{analyte.methodComparison.impactSummary}</p>
          </div>

          {/* Unit Converter */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="font-extrabold text-slate-900 flex items-center gap-1.5">
                <ArrowLeftRight className="w-4 h-4 text-cyan-700" />
                Birim Çevirici ({analyte.conventionalUnit} ↔ {analyte.siUnit})
              </span>
              <button
                onClick={() => setConvDir((d) => (d === 'to-si' ? 'to-conv' : 'to-si'))}
                className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 font-bold text-[11px]"
              >
                Tersine Çevir
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3 items-center">
              <input
                type="number"
                step="any"
                min="0"
                value={convInput}
                onChange={(e) => setConvInput(e.target.value)}
                className="px-3 py-2 rounded-xl border border-slate-300 font-mono font-bold"
              />
              <div className="p-2.5 rounded-xl bg-cyan-50 border border-cyan-200 font-mono font-extrabold text-slate-900">
                {convertedUnitResult !== null ? convertedUnitResult : '—'}{' '}
                {convDir === 'to-si' ? analyte.siUnit : analyte.conventionalUnit}
              </div>
            </div>
            <p className="text-[11px] text-slate-500 flex items-center gap-1">
              <Info className="w-3.5 h-3.5 text-cyan-700 shrink-0" />
              <span>Faktör: 1 {analyte.conventionalUnit} = {analyte.factorToSi} {analyte.siUnit}</span>
            </p>
          </div>
        </div>
      </div>

      <ModuleGovernancePanel
        scientificBasis="CLSI EP28-A3c Klinik Laboratuvarlarda Referans Aralıklarının Tanımlanması, Doğrulanması ve Transferi rehberi ile uluslararası hastalık karar limitleri (ADA, KDIGO, WHO, Endocrine Society)."
        assumptions={[
          'Referans aralıkları sağlıklı referans bireylerin orta %95 dağılımını (2.5. – 97.5. persentil) temsil eder; hastalık sınırı değildir.',
          'Birim dönüşümleri uluslararası moleküler ağırlıklara dayalı sabit katsayılarla yapılır.',
        ]}
        limitations={[
          'Her laboratuvar kendi cihazı, reaktif lotu ve hizmet verdiği toplum için kendi referans aralığını doğrulamakla yükümlüdür; rapordaki basılı aralık daima esastır.',
          'Eğitim amaçlı örnek olarak işaretlenen aralıklar tanısal karar vermek için doğrudan kullanılmamalıdır.',
        ]}
        referenceIds={['clsi-ep28', 'eflm-bv', 'ada-2025', 'kdigo-ckd-2024', 'endocrine-vitd-2024']}
        reviewedAt="2026-12-16"
      />
    </div>
  );
};
