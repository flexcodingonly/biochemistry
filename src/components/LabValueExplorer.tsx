import React, { useState } from 'react';
import { LAB_TESTS } from '../data/biochemistryData';
import { LabTestInfo } from '../types';
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  Clock,
  HelpCircle,
  Stethoscope,
  TestTube2,
  TrendingDown,
  TrendingUp,
} from 'lucide-react';

export const LabValueExplorer: React.FC = () => {
  const [selectedTestId, setSelectedTestId] = useState<string>('glukoz');
  const selectedTest: LabTestInfo =
    LAB_TESTS.find((t) => t.id === selectedTestId) || LAB_TESTS[0];

  const defaultVal =
    selectedTest.refLow !== undefined && selectedTest.refHigh !== undefined
      ? Math.round(((selectedTest.refLow + selectedTest.refHigh) / 2) * 10) / 10
      : 85;

  const [currentVal, setCurrentVal] = useState<number>(defaultVal);

  const handleTestChange = (testId: string) => {
    setSelectedTestId(testId);
    const t = LAB_TESTS.find((x) => x.id === testId) || LAB_TESTS[0];
    if (t.refLow !== undefined && t.refHigh !== undefined) {
      setCurrentVal(Math.round(((t.refLow + t.refHigh) / 2) * 10) / 10);
    }
  };

  const min = selectedTest.minVal ?? 0;
  const max = selectedTest.maxVal ?? 200;
  const refLow = selectedTest.refLow ?? min;
  const refHigh = selectedTest.refHigh ?? max;

  // Determine status
  let status: 'low' | 'normal' | 'high' = 'normal';
  if (currentVal < refLow) status = 'low';
  else if (currentVal > refHigh) status = 'high';

  // Percentage for needle/position
  const percent = Math.min(Math.max(((currentVal - min) / (max - min)) * 100, 0), 100);
  const lowPercent = ((refLow - min) / (max - min)) * 100;
  const highPercent = ((refHigh - min) / (max - min)) * 100;

  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden">
      {/* Header */}
      <div className="p-6 bg-gradient-to-r from-slate-900 via-slate-800 to-cyan-950 text-white">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-cyan-400 text-xs font-semibold uppercase tracking-wider">
              <Activity className="w-4 h-4 animate-pulse" />
              <span>İnteraktif Laboratuvar Sonucu & Referans Aralığı Rehberi</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold mt-1">
              Tahlil Değerinizi Anlamlandırın
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl">
              Aşağıdaki tahlillerden birini seçerek veya tahlil kağıdınızdaki değeri girerek, sonucun biyokimyasal referans aralığı içerisindeki konumunu ve klinik anlamını inceleyebilirsiniz.
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-md px-3.5 py-2 rounded-2xl border border-white/20 text-xs">
            <span className="text-slate-300">Örnek Türü: </span>
            <span className="font-semibold text-cyan-300">{selectedTest.sampleType}</span>
          </div>
        </div>

        {/* Quick Test Selector Pills + Full Catalog Select */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-5">
          <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
            {LAB_TESTS.filter((t) =>
              ['glukoz', 'hba1c', 'alt', 'kreatinin', 'egfr', 'ldl', 'troponin', 'tsh', 'd-vitamini', 'ferritin'].includes(t.id)
            ).map((t) => (
              <button
                key={t.id}
                onClick={() => handleTestChange(t.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                  selectedTestId === t.id
                    ? 'bg-cyan-500 text-slate-950 font-bold shadow-lg shadow-cyan-500/30'
                    : 'bg-white/10 hover:bg-white/20 text-slate-200'
                }`}
              >
                {t.shortName}
              </button>
            ))}
          </div>

          <select
            value={selectedTestId}
            onChange={(e) => handleTestChange(e.target.value)}
            className="px-3 py-1.5 rounded-xl bg-slate-900 border border-white/20 text-xs text-white font-semibold focus:outline-none focus:border-cyan-400"
            aria-label="Tüm Tahlillerden Seç"
          >
            {LAB_TESTS.map((t) => (
              <option key={t.id} value={t.id}>
                {t.shortName} — {t.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="p-6 sm:p-8 space-y-8">
        {/* Active Test Overview */}
        <div className="grid md:grid-cols-3 gap-6 items-center">
          <div className="md:col-span-1 space-y-2">
            <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">
              Seçili Test
            </span>
            <h4 className="text-xl font-bold text-slate-900">{selectedTest.name}</h4>
            <p className="text-xs text-slate-600 leading-relaxed">{selectedTest.description}</p>
            <div className="pt-2 flex items-center gap-2 text-xs text-slate-500">
              <Clock className="w-3.5 h-3.5 text-cyan-600" />
              <span>Normal Aralık: <strong className="text-slate-800 font-mono">{selectedTest.normalRange}</strong></span>
            </div>
          </div>

          {/* Interactive Value Slider */}
          <div className="md:col-span-2 bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between">
              <label htmlFor="test-slider" className="text-xs font-semibold text-slate-700">
                Değer Girişi (Simülasyon veya Kendi Sonucunuz):
              </label>
              <div className="flex items-center gap-1.5 bg-white px-3 py-1 rounded-xl border border-slate-300 shadow-inner">
                <input
                  id="test-slider"
                  type="number"
                  step={selectedTest.unit === '%' || selectedTest.unit === 'mg/dL' ? '0.1' : '1'}
                  value={currentVal}
                  onChange={(e) => setCurrentVal(parseFloat(e.target.value) || 0)}
                  className="w-20 text-right font-mono font-bold text-lg text-slate-900 outline-none"
                />
                <span className="text-xs text-slate-500 font-semibold">{selectedTest.unit}</span>
              </div>
            </div>

            {/* Slider */}
            <input
              type="range"
              min={min}
              max={max}
              step={(max - min) / 200}
              value={currentVal}
              onChange={(e) => setCurrentVal(parseFloat(e.target.value))}
              className="w-full accent-cyan-600 cursor-pointer h-2 bg-slate-200 rounded-lg appearance-none"
            />

            {/* Calibrated Medical Range Gauge Bar */}
            <div className="relative pt-6">
              <div className="h-4 rounded-full flex overflow-hidden shadow-inner text-[10px] font-bold text-white leading-4 text-center">
                {/* Low zone */}
                <div
                  style={{ width: `${lowPercent}%` }}
                  className="bg-amber-400 flex items-center justify-center"
                  title="Düşük Bölge"
                >
                  {lowPercent > 18 && 'DÜŞÜK'}
                </div>
                {/* Normal reference zone */}
                <div
                  style={{ width: `${highPercent - lowPercent}%` }}
                  className="bg-emerald-500 flex items-center justify-center"
                  title="Normal Referans Aralığı"
                >
                  NORMAL (REFERANS)
                </div>
                {/* High zone */}
                <div
                  style={{ width: `${100 - highPercent}%` }}
                  className="bg-rose-500 flex items-center justify-center"
                  title="Yüksek Bölge"
                >
                  {100 - highPercent > 18 && 'YÜKSEK'}
                </div>
              </div>

              {/* Position Marker */}
              <div
                className="absolute top-0 transform -translate-x-1/2 flex flex-col items-center transition-all duration-150"
                style={{ left: `${percent}%` }}
              >
                <div
                  className={`px-2 py-0.5 rounded-md text-[11px] font-bold text-white shadow-md ${
                    status === 'normal'
                      ? 'bg-emerald-600'
                      : status === 'high'
                      ? 'bg-rose-600'
                      : 'bg-amber-600'
                  }`}
                >
                  {currentVal} {selectedTest.unit}
                </div>
                <div
                  className={`w-0 h-0 border-l-[5px] border-l-transparent border-r-[5px] border-r-transparent border-t-[6px] ${
                    status === 'normal'
                      ? 'border-t-emerald-600'
                      : status === 'high'
                      ? 'border-t-rose-600'
                      : 'border-t-amber-600'
                  }`}
                />
              </div>

              {/* Threshold Labels */}
              <div className="flex justify-between text-[11px] text-slate-500 mt-2 font-mono">
                <span>Min: {min}</span>
                <span className="text-emerald-700 font-semibold">
                  Alt Sınır: {refLow} {selectedTest.unit}
                </span>
                <span className="text-emerald-700 font-semibold">
                  Üst Sınır: {refHigh} {selectedTest.unit}
                </span>
                <span>Maks: {max}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Dynamic Status Result Card */}
        <div
          className={`p-5 rounded-2xl border transition-all ${
            status === 'normal'
              ? 'bg-emerald-50/70 border-emerald-200 text-emerald-950'
              : status === 'high'
              ? 'bg-rose-50/70 border-rose-200 text-rose-950'
              : 'bg-amber-50/70 border-amber-200 text-amber-950'
          }`}
        >
          <div className="flex items-start gap-4">
            <div className="mt-1">
              {status === 'normal' && (
                <CheckCircle2 className="w-7 h-7 text-emerald-600" />
              )}
              {status === 'high' && <TrendingUp className="w-7 h-7 text-rose-600" />}
              {status === 'low' && <TrendingDown className="w-7 h-7 text-amber-600" />}
            </div>

            <div className="space-y-1 flex-1">
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold tracking-tight">
                  {status === 'normal' && 'Referans Aralık İçinde (Normal)'}
                  {status === 'high' && 'Referans Değerin Üzerinde (Yüksek)'}
                  {status === 'low' && 'Referans Değerin Altında (Düşük)'}
                </span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-white/80 font-mono font-medium">
                  {currentVal} {selectedTest.unit}
                </span>
              </div>

              <p className="text-xs sm:text-sm leading-relaxed">
                {status === 'normal' && (
                  <span>
                    Bu değer, sağlıklı bireylerin %95’ini kapsayan referans aralığı içerisindedir.{' '}
                    {selectedTest.clinicalSignificance}
                  </span>
                )}
                {status === 'high' && selectedTest.highMeaning}
                {status === 'low' && selectedTest.lowMeaning}
              </p>
            </div>
          </div>
        </div>

        {/* Preparation & Tube Details */}
        <div className="grid sm:grid-cols-2 gap-4 text-xs">
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-1.5">
            <div className="flex items-center gap-2 font-semibold text-slate-700">
              <Clock className="w-4 h-4 text-cyan-600" />
              <span>Nasıl Hazırlanmalı? (Hasta Hazırlığı)</span>
            </div>
            <p className="text-slate-600 leading-relaxed">{selectedTest.preparation}</p>
          </div>

          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-1.5">
            <div className="flex items-center gap-2 font-semibold text-slate-700">
              <TestTube2 className="w-4 h-4 text-cyan-600" />
              <span>Numune & Kan Tüpü Türü</span>
            </div>
            <p className="text-slate-600 leading-relaxed">
              Örnek: <strong>{selectedTest.sampleType}</strong> | Kan Tüpü:{' '}
              <strong className="text-slate-800">{selectedTest.tubeType}</strong>
            </p>
          </div>
        </div>

        {/* Essential Clinical Note by Dr. Behçet Kemal Sönmez */}
        <div className="p-4 bg-cyan-50/60 rounded-2xl border border-cyan-200 text-xs text-cyan-950 flex items-start gap-3">
          <Stethoscope className="w-5 h-5 text-cyan-700 shrink-0 mt-0.5" />
          <div className="space-y-0.5">
            <strong className="font-semibold text-cyan-900 block">
              Dr. Behçet Kemal Sönmez'den Tıbbi Hatırlatma:
            </strong>
            <p className="text-cyan-800 leading-relaxed">
              Laboratuvar test sonuçları tek başına bir teşhis veya tedavi kararı oluşturamaz. Bireysel biyolojik değişkenlik, kullanılan ilaçlar, yaş, cinsiyet ve klinik muayene bulguları birlikte hekiminiz tarafından yorumlanmalıdır.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
