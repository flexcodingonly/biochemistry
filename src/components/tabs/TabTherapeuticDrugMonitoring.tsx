import React, { useMemo, useState } from 'react';
import {
  AlertOctagon,
  AlertTriangle,
  ArrowLeftRight,
  Clock,
  FlaskConical,
  Pill,
  ShieldAlert,
  TestTube2,
} from 'lucide-react';
import { convertTdmUnit, TDM_DRUGS, TdmDrugSpec } from '../../data/tdmData';
import { ModuleGovernancePanel } from '../ModuleFrame';

export const TabTherapeuticDrugMonitoring: React.FC = () => {
  const [selectedDrugId, setSelectedDrugId] = useState<TdmDrugSpec['id']>('lithium');
  const [formulation, setFormulation] = useState<'IR' | 'ER'>('IR');
  const [hoursSinceDose, setHoursSinceDose] = useState<number>(12);
  const [convInput, setConvInput] = useState<string>('1.0');
  const [convDir, setConvDir] = useState<'to-si' | 'to-conv'>('to-si');

  const drug = TDM_DRUGS.find((d) => d.id === selectedDrugId) || TDM_DRUGS[0];

  const handleSelectDrug = (d: TdmDrugSpec) => {
    setSelectedDrugId(d.id);
    setFormulation('IR');
    setHoursSinceDose(d.doseIntervalHours);
    setConvInput(
      d.id === 'lithium' ? '0.8' : d.id === 'valproate' ? '75' : d.id === 'digoxin' ? '0.9' : '7.5'
    );
  };

  const doseInterval =
    formulation === 'ER' && drug.supportsErToggle && drug.id !== 'valproate' ? 24 : drug.doseIntervalHours;
  const troughStart =
    formulation === 'ER' && drug.supportsErToggle && drug.id !== 'valproate'
      ? Math.max(11, doseInterval - 1.5)
      : drug.troughWindowStartHour;
  const troughEnd = doseInterval;

  const isSamplingValid =
    drug.id === 'digoxin'
      ? hoursSinceDose >= 6
      : hoursSinceDose >= troughStart - 0.5 && hoursSinceDose <= troughEnd + 1;

  const convertedValue = useMemo(() => {
    const n = Number(convInput.replace(',', '.'));
    return convertTdmUnit(n, drug.conversionFactorToSi, convDir);
  }, [convInput, drug.conversionFactorToSi, convDir]);

  return (
    <div className="space-y-8">
      {/* Hero */}
      <section className="chem-hero text-white rounded-3xl p-6 sm:p-10 shadow-xl border border-cyan-500/20 relative overflow-hidden">
        <div className="relative z-10 max-w-3xl space-y-3.5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/15 text-cyan-200 border border-cyan-400/30 text-xs font-semibold">
            <Pill className="w-3.5 h-3.5 text-cyan-300" />
            <span>Modül 05 · Terapötik İlaç Düzeyi İzlemi (TDM)</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Terapötik İlaç Düzeyi <span className="text-cyan-300">Örnekleme ve Yorumlama Rehberi</span>
          </h1>
          <p className="text-slate-200 text-xs sm:text-sm sm:leading-relaxed">
            Dar terapötik aralığa sahip ilaçlarda yanlış zamanda (dağılım fazında) veya yanlış tüpte alınan
            numuneler hatalı yüksek veya düşük sonuç üretir. Aşağıdaki araç doğru zamanlama ve pre-analitik
            kuralları göstermek içindir.
          </p>
        </div>
      </section>

      {/* Non-Dosing Safety Guardrail Banner */}
      <div className="p-4 sm:p-5 rounded-2xl bg-rose-50 border border-rose-200 flex items-start gap-3 text-xs text-rose-950">
        <ShieldAlert className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
        <div>
          <strong className="block text-rose-900">Klinik Güvenlik Sınırı — Doz Önerisi Sunulmaz</strong>
          <p className="leading-relaxed">
            Bu modül hastalar veya sağlık profesyonelleri için kesinlikle ilaç doz artışı/azaltımı hesaplamaz
            veya önermez. İlaç doz değişiklikleri yalnızca klinik yanıt, böbrek/karaciğer fonksiyonları ve eşlik
            eden tedavileri değerlendiren hekiminiz tarafından yapılır.
          </p>
        </div>
      </div>

      {/* Drug Selector Tabs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {TDM_DRUGS.map((d) => {
          const isSelected = d.id === drug.id;
          return (
            <button
              key={d.id}
              onClick={() => handleSelectDrug(d)}
              className={`p-4 rounded-2xl text-left border transition-all ${
                isSelected
                  ? 'bg-slate-900 text-white border-cyan-500 shadow-md'
                  : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-800'
              }`}
            >
              <span className="font-extrabold text-sm block">{d.name}</span>
              <span className={`text-[11px] block mt-0.5 ${isSelected ? 'text-cyan-300' : 'text-slate-500'}`}>
                {d.genericClass}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Drug Studio */}
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Left: Timing SVG Timeline & Unit Converter */}
        <div className="lg:col-span-6 space-y-6">
          <div className="bg-slate-950 text-white rounded-3xl p-6 border border-slate-800 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2 text-cyan-300 text-xs font-bold">
                <Clock className="w-4 h-4" />
                <span>Doz-Örnekleme Zaman Penceresi Simülatörü</span>
              </div>
              {drug.supportsErToggle && (
                <div className="inline-flex rounded-xl bg-slate-900 p-0.5 text-[11px] border border-slate-700">
                  <button
                    onClick={() => {
                      setFormulation('IR');
                      setHoursSinceDose(drug.doseIntervalHours);
                    }}
                    className={`px-2.5 py-1 rounded-lg font-bold ${
                      formulation === 'IR' ? 'bg-cyan-600 text-white' : 'text-slate-400'
                    }`}
                  >
                    Standart (IR)
                  </button>
                  <button
                    onClick={() => {
                      setFormulation('ER');
                      setHoursSinceDose(drug.id === 'tacrolimus' ? 24 : 12);
                    }}
                    className={`px-2.5 py-1 rounded-lg font-bold ${
                      formulation === 'ER' ? 'bg-cyan-600 text-white' : 'text-slate-400'
                    }`}
                  >
                    Uzatılmış (ER)
                  </button>
                </div>
              )}
            </div>

            {/* SVG Timeline Curve */}
            <svg viewBox="0 0 460 150" className="w-full h-40" role="img" aria-label="İlaç Farmakokinetik Örnekleme Zaman Grafiği">
              {/* Distribution warning zone */}
              <rect
                x={20}
                y={15}
                width={(Math.min(6, doseInterval) / doseInterval) * 410}
                height={105}
                fill="#f43f5e"
                opacity={0.12}
              />
              {/* Valid trough window */}
              <rect
                x={20 + (troughStart / doseInterval) * 410}
                y={15}
                width={Math.max(18, ((troughEnd - troughStart) / doseInterval) * 410)}
                height={105}
                fill="#10b981"
                opacity={0.2}
              />

              {/* Schematic PK Curve */}
              <path
                d="M 20 112 Q 70 22, 140 58 T 430 102"
                fill="none"
                stroke="#22d3ee"
                strokeWidth={2.5}
              />

              {/* Selected sampling hour vertical line */}
              {(() => {
                const ratio = Math.min(1, Math.max(0, hoursSinceDose / doseInterval));
                const sx = 20 + ratio * 410;
                return (
                  <g>
                    <line
                      x1={sx}
                      y1={12}
                      x2={sx}
                      y2={122}
                      stroke={isSamplingValid ? '#34d399' : '#fb7185'}
                      strokeWidth={2.5}
                      strokeDasharray="4 3"
                    />
                    <circle
                      cx={sx}
                      cy={12}
                      r={5}
                      fill={isSamplingValid ? '#10b981' : '#f43f5e'}
                    />
                  </g>
                );
              })()}

              <text x={24} y={28} fill="#fda4af" fontSize="9">
                Emilim / Dağılım Fazı (Yanıltıcı Pik)
              </text>
              <text x={295} y={28} fill="#6ee7b7" fontSize="9">
                Uygun Vadi (C0)
              </text>
              <text x={20} y={138} fill="#94a3b8" fontSize="10" fontFamily="monospace">
                0 sa (Doz)
              </text>
              <text x={385} y={138} fill="#94a3b8" fontSize="10" fontFamily="monospace">
                {doseInterval} sa
              </text>
            </svg>

            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <label htmlFor="tdm-hour-slider" className="text-slate-300 font-semibold">
                  Son dozdan sonra kan alma saati:
                </label>
                <span className="font-mono font-bold text-cyan-300">{hoursSinceDose} saat</span>
              </div>
              <input
                id="tdm-hour-slider"
                type="range"
                min={0.5}
                max={doseInterval}
                step={0.5}
                value={Math.min(hoursSinceDose, doseInterval)}
                onChange={(e) => setHoursSinceDose(Number(e.target.value))}
                className="w-full accent-cyan-400 cursor-pointer"
              />
              <div
                className={`p-3 rounded-xl border text-xs ${
                  isSamplingValid
                    ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-200'
                    : 'bg-rose-500/15 border-rose-500/40 text-rose-200'
                }`}
              >
                {isSamplingValid
                  ? `Saat ${hoursSinceDose}: Uygun örnekleme penceresi (${drug.samplingWindowHoursLabel}).`
                  : `Saat ${hoursSinceDose}: DİKKAT — Dağılım/pik fazı veya uygun olmayan zamanlama! ${drug.distributionNote}`}
              </div>
            </div>
          </div>

          {/* Bidirectional Unit Converter */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4 text-xs">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 font-extrabold text-slate-900">
                <ArrowLeftRight className="w-4 h-4 text-cyan-700" />
                <span>Doğrulanmış Birim Dönüştürücü ({drug.name})</span>
              </div>
              <button
                onClick={() => setConvDir((d) => (d === 'to-si' ? 'to-conv' : 'to-si'))}
                className="px-3 py-1 rounded-xl bg-slate-100 hover:bg-slate-200 font-bold text-slate-700"
              >
                Yönü Değiştir
              </button>
            </div>

            <div className="grid sm:grid-cols-2 gap-3 items-center">
              <label className="space-y-1">
                <span className="font-bold text-slate-600 block">
                  Giriş ({convDir === 'to-si' ? drug.conventionalUnit : drug.siUnit})
                </span>
                <input
                  type="number"
                  step="any"
                  min="0"
                  value={convInput}
                  onChange={(e) => setConvInput(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono font-bold text-slate-900"
                />
              </label>

              <div className="p-3 rounded-xl bg-cyan-50 border border-cyan-200">
                <span className="text-[10px] font-bold uppercase text-cyan-800 block">
                  Karşılık ({convDir === 'to-si' ? drug.siUnit : drug.conventionalUnit})
                </span>
                <span className="text-xl font-extrabold font-mono text-slate-900">
                  {convertedValue !== null ? convertedValue : '—'}{' '}
                  {convDir === 'to-si' ? drug.siUnit : drug.conventionalUnit}
                </span>
              </div>
            </div>
            <p className="text-[11px] text-slate-500 font-mono">
              Dönüşüm katsayısı: 1 {drug.conventionalUnit} = {drug.conversionFactorToSi} {drug.siUnit}
            </p>
          </div>
        </div>

        {/* Right: Specimen, Matrix, Interferences & Toxicity Caveats */}
        <div className="lg:col-span-6 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-md space-y-5 text-xs">
          <div className="border-b border-slate-100 pb-4 space-y-1">
            <h2 className="text-xl font-extrabold text-slate-900">{drug.name} — Analitik Rehber</h2>
            <p className="text-slate-600">{drug.therapeuticRangeNote}</p>
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
              <span className="font-bold text-slate-700 flex items-center gap-1.5">
                <FlaskConical className="w-3.5 h-3.5 text-cyan-700" />
                Gerekli Numune Türü
              </span>
              <p className="text-slate-900 font-semibold">{drug.specimen}</p>
            </div>
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
              <span className="font-bold text-slate-700 flex items-center gap-1.5">
                <TestTube2 className="w-3.5 h-3.5 text-cyan-700" />
                Tüp &amp; Pre-Analitik Kural
              </span>
              <p className="text-slate-900 font-semibold">{drug.tubeType}</p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-cyan-50/70 border border-cyan-200 space-y-1">
            <strong className="text-cyan-900 block">Formülasyon ve Örnekleme Notu (IR vs ER):</strong>
            <p className="text-slate-700 leading-relaxed">{drug.irVsErNote}</p>
          </div>

          <div className="space-y-2">
            <h3 className="font-extrabold text-slate-900 flex items-center gap-1.5 text-sm">
              <AlertTriangle className="w-4 h-4 text-amber-600" />
              Etkileşimler, Bağlanma &amp; Assay Farklılıkları
            </h3>
            <ul className="list-disc pl-5 space-y-1.5 text-slate-600 leading-relaxed">
              {drug.interferencesAndModifiers.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="space-y-2">
            <h3 className="font-extrabold text-slate-900 flex items-center gap-1.5 text-sm">
              <AlertOctagon className="w-4 h-4 text-rose-600" />
              Klinik Toksisite ve Eşlik Eden Laboratuvar Kontrolleri
            </h3>
            <ul className="list-disc pl-5 space-y-1.5 text-slate-600 leading-relaxed">
              {drug.toxicitySigns.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-900 text-slate-100 text-[11px] leading-relaxed">
            <strong>Klinik Kural:</strong> {drug.clinicalGuardrail}
          </div>
        </div>
      </div>

      <ModuleGovernancePanel
        scientificBasis="IATDMCT terapötik ilaç izlemi (TDM) uzlaşı raporları: vadi (C0) zamanlaması, doku dağılım fazları, protein/eritrosit bağlanması ve immünoassay–LC-MS/MS yöntem farklılıkları."
        assumptions={[
          'Örnekleme zamanı eğrisi, kararlı durum (steady-state) koşullarında düzenli oral doz alan yetişkin hasta farmakokinetiğini şematik olarak gösterir.',
          'SI birim dönüşümleri standart moleküler ağırlıklar üzerinden doğrusal faktörle hesaplanır.',
        ]}
        limitations={[
          'Hiçbir şekilde başlangıç veya idame ilaç dozu hesaplamaz; doz bireyselleştirmesi klinik muayene, eGFR/karaciğer fonksiyonu ve eş zamanlı ilaçlara bağlıdır.',
          'Organ nakli (takrolimus) hedefleri merkezin immünsüpresyon protokolüne göre değişiklik gösterir.',
        ]}
        referenceIds={['iatdmct-tdm', 'kdigo-ckd-2024', 'iso-15189']}
        reviewedAt="2026-12-16"
      />
    </div>
  );
};
