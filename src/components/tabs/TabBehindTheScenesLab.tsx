import React, { useMemo, useState } from 'react';
import {
  AlertOctagon,
  AlertTriangle,
  Award,
  CheckCircle2,
  Download,
  FlaskConical,
  Info,
  PhoneCall,
  Plus,
  RotateCcw,
  ShieldCheck,
  Sliders,
  TrendingUp,
  Upload,
} from 'lucide-react';
import {
  calculateExpandedUncertainty,
  calculateQcStats,
  DEFAULT_WESTGARD_RULES,
  evaluateWestgardRules,
  exportQcCsv,
  parseQcCsv,
  QcLevelSeries,
  WestgardRuleConfig,
} from '../../utils/labCalculations';
import { ModuleGovernancePanel } from '../ModuleFrame';

interface QcPresetScenario {
  id: string;
  label: string;
  shortLabel: string;
  analyteName: string;
  unit: string;
  peerMeanL1: number;
  sdL1: number;
  peerMeanL2: number;
  sdL2: number;
  peerMeanL3: number;
  sdL3: number;
  l1Values: number[];
  l2Values: number[];
  l3Values: number[];
  cause: string;
  action: string;
}

const QC_PRESETS: QcPresetScenario[] = [
  {
    id: 'normal',
    label: 'Normal Dağılım (Süreç Kontrol Altında)',
    shortLabel: 'Normal Kontrol',
    analyteName: 'Glukoz / Enzimatik Heksokinaz',
    unit: 'mg/dL',
    peerMeanL1: 85.0,
    sdL1: 2.2,
    peerMeanL2: 140.0,
    sdL2: 3.5,
    peerMeanL3: 260.0,
    sdL3: 6.0,
    l1Values: [85.4, 83.9, 86.2, 84.5, 85.8, 83.6, 85.1, 84.2, 86.0, 84.9, 85.3, 84.4],
    l2Values: [140.7, 138.6, 142.8, 139.3, 141.8, 137.9, 140.4, 139.0, 141.4, 140.0, 138.3, 141.1],
    l3Values: [261.2, 257.4, 263.5, 258.1, 262.0, 256.8, 260.4, 258.9, 261.8, 259.6, 257.9, 261.0],
    cause: 'Optik okuma, reaktif lotu ve pipetleme hacimleri istatistiksel sınırlar içinde dağılmaktadır.',
    action: 'Westgard kuralları ihlal edilmedi; hasta numuneleri tıbbi değerlendirmeye uygundur.',
  },
  {
    id: 'rule-1-3s',
    label: '1:3s İhlali (Ani Rastgele Hata)',
    shortLabel: '1:3s Rastgele',
    analyteName: 'Serum Kreatinin (Enzimatik)',
    unit: 'mg/dL',
    peerMeanL1: 1.0,
    sdL1: 0.03,
    peerMeanL2: 3.2,
    sdL2: 0.08,
    peerMeanL3: 6.5,
    sdL3: 0.16,
    l1Values: [1.01, 0.99, 1.02, 0.98, 1.01, 1.11, 0.99, 1.0, 1.02, 0.99, 1.01, 1.0],
    l2Values: [3.22, 3.17, 3.24, 3.16, 3.21, 3.22, 3.18, 3.23, 3.19, 3.21, 3.2, 3.19],
    l3Values: [6.52, 6.45, 6.58, 6.44, 6.51, 6.49, 6.48, 6.55, 6.5, 6.47, 6.53, 6.49],
    cause: 'Prob ucunda hava kabarcığı, küvette mikro-pıhtı/kir veya reaktif enjeksiyonunda anlık sıçrama.',
    action: 'Çalışma durdurulur; taze IQC materyali ile tekrar edilir. Hata yinelenmezse numune serisi doğrulanır.',
  },
  {
    id: 'rule-2-2s',
    label: '2:2s İhlali (Sistematik Hata)',
    shortLabel: '2:2s Sistematik',
    analyteName: 'Total Kolesterol',
    unit: 'mg/dL',
    peerMeanL1: 150.0,
    sdL1: 4.0,
    peerMeanL2: 240.0,
    sdL2: 6.0,
    peerMeanL3: 320.0,
    sdL3: 8.0,
    l1Values: [151, 152, 149, 154, 156, 159.5, 159.8, 157, 155, 153, 151, 150],
    l2Values: [241, 243, 239, 245, 248, 253.5, 254.2, 249, 247, 244, 242, 241],
    l3Values: [321, 323, 319, 326, 328, 330.0, 332.0, 327, 325, 323, 321, 320],
    cause: 'Kalibratör stabilite kaybı, yeni reaktif lotunda faktör uyuşmazlığı veya fotometre lamba zayıflaması.',
    action: 'Yeni kalibratör ile kalibrasyon yenilenir; son kabul edilebilir QC sonrası çalışılan hasta örnekleri tekrarlanır.',
  },
  {
    id: 'rule-r-4s',
    label: 'R:4s İhlali (Seviyeler Arası Yayılım)',
    shortLabel: 'R:4s Yayılım',
    analyteName: 'Potasyum (ISE)',
    unit: 'mmol/L',
    peerMeanL1: 3.2,
    sdL1: 0.06,
    peerMeanL2: 5.0,
    sdL2: 0.08,
    peerMeanL3: 6.6,
    sdL3: 0.1,
    l1Values: [3.21, 3.18, 3.23, 3.19, 3.22, 3.35, 3.2, 3.19, 3.21, 3.18, 3.2, 3.21],
    l2Values: [5.01, 4.97, 5.04, 4.98, 5.02, 4.81, 4.99, 5.03, 4.98, 5.01, 5.0, 5.02],
    l3Values: [6.62, 6.56, 6.64, 6.58, 6.61, 6.59, 6.57, 6.63, 6.6, 6.58, 6.61, 6.59],
    cause: 'İki ayrı kontrol seviyesinin aynı çalışmada zıt uçlara (+2.5 SD ve -2.38 SD) savrulması; mekanik veya ISE elektrot instabilitesi.',
    action: 'Çalışma reddedilir; elektrot yıkama/şartlandırma ve kesinlik (precision) doğrulaması yapılır.',
  },
  {
    id: 'rule-10-x',
    label: '10:x İhlali (Uzun Süreli Sistematik Drift)',
    shortLabel: '10:x Drift',
    analyteName: 'ALT (IFCC Piridoksal Fosfatlı)',
    unit: 'U/L',
    peerMeanL1: 35.0,
    sdL1: 1.5,
    peerMeanL2: 110.0,
    sdL2: 4.0,
    peerMeanL3: 220.0,
    sdL3: 7.5,
    l1Values: [36.1, 36.4, 36.0, 36.7, 35.9, 36.5, 36.2, 36.8, 36.0, 36.6, 36.3, 36.9],
    l2Values: [112.5, 113.0, 111.8, 113.6, 112.0, 113.2, 112.4, 114.1, 112.2, 113.5, 112.8, 114.0],
    l3Values: [223.0, 224.5, 222.0, 225.0, 221.5, 224.0, 223.2, 225.8, 222.6, 224.9, 223.5, 225.4],
    cause: 'Reaktif buharlaşması, soğutucu dolap sıcaklık kayması veya kademeli kalibrasyon sapması.',
    action: 'Taze reaktif şişesi yüklenir ve yeniden kalibrasyon yapılır; önceki hasta eğilimleri gözden geçirilir.',
  },
];

interface TeaSourceOption {
  id: string;
  label: string;
  teaByPreset: Record<string, number>;
  sourceNote: string;
}

const TEA_SOURCES: TeaSourceOption[] = [
  {
    id: 'clia-2024',
    label: 'CLIA 2024 (Örnek Kabul Limitleri)',
    teaByPreset: {
      normal: 8,
      'rule-1-3s': 10,
      'rule-2-2s': 10,
      'rule-r-4s': 6,
      'rule-10-x': 15,
    },
    sourceNote: 'CLIA 2024 proficiency testing acceptance limits (eğitim amaçlı seçili analit değerleri).',
  },
  {
    id: 'eflm-desirable',
    label: 'EFLM BV (Desirable TEa)',
    teaByPreset: {
      normal: 6.5,
      'rule-1-3s': 7.5,
      'rule-2-2s': 9.0,
      'rule-r-4s': 5.6,
      'rule-10-x': 12.0,
    },
    sourceNote: 'EFLM Biological Variation veritabanı arzu edilen analitik kalite spesifikasyonları.',
  },
  {
    id: 'rilibak',
    label: 'RiliBÄK (Alman Kalite Rehberi)',
    teaByPreset: {
      normal: 11,
      'rule-1-3s': 11.5,
      'rule-2-2s': 7,
      'rule-r-4s': 8,
      'rule-10-x': 13.5,
    },
    sourceNote: 'RiliBÄK laboratuvar tıbbı dış kalite değerlendirme izin verilen sapma aralıkları.',
  },
];

export const TabBehindTheScenesLab: React.FC = () => {
  const [selectedPresetId, setSelectedPresetId] = useState<string>('normal');
  const currentPreset = QC_PRESETS.find((p) => p.id === selectedPresetId) || QC_PRESETS[0];

  const [levelCount, setLevelCount] = useState<1 | 2 | 3>(2);
  const [activeChartLevel, setActiveChartLevel] = useState<0 | 1 | 2>(0);
  const [selectedRunIdx, setSelectedRunIdx] = useState<number | null>(null);

  // Editable targets and run series per level
  const [means, setMeans] = useState<[number, number, number]>([
    currentPreset.peerMeanL1,
    currentPreset.peerMeanL2,
    currentPreset.peerMeanL3,
  ]);
  const [sds, setSds] = useState<[number, number, number]>([
    currentPreset.sdL1,
    currentPreset.sdL2,
    currentPreset.sdL3,
  ]);
  const [series, setSeries] = useState<[number[], number[], number[]]>([
    currentPreset.l1Values,
    currentPreset.l2Values,
    currentPreset.l3Values,
  ]);

  const [ruleConfig, setRuleConfig] = useState<WestgardRuleConfig>(DEFAULT_WESTGARD_RULES);
  const [teaSourceId, setTeaSourceId] = useState<string>('clia-2024');
  const [customTeaPercent, setCustomTeaPercent] = useState<string>('');

  // Manual run input + CSV import state
  const [newRunInput, setNewRunInput] = useState<string>('');
  const [csvImportOpen, setCsvImportOpen] = useState(false);
  const [csvText, setCsvText] = useState('');
  const [csvMessage, setCsvMessage] = useState<string | null>(null);

  // Measurement Uncertainty educational inputs
  const [uBiasCalPercent, setUBiasCalPercent] = useState<number>(1.2);
  const [coverageFactor, setCoverageFactor] = useState<number>(2);

  const loadPreset = (presetId: string) => {
    const p = QC_PRESETS.find((item) => item.id === presetId) || QC_PRESETS[0];
    setSelectedPresetId(p.id);
    setMeans([p.peerMeanL1, p.peerMeanL2, p.peerMeanL3]);
    setSds([p.sdL1, p.sdL2, p.sdL3]);
    setSeries([[...p.l1Values], [...p.l2Values], [...p.l3Values]]);
    setSelectedRunIdx(null);
    setCsvMessage(null);
    setCustomTeaPercent('');
  };

  const teaSource = TEA_SOURCES.find((s) => s.id === teaSourceId) || TEA_SOURCES[0];
  const activeTeaPercent =
    customTeaPercent.trim() !== '' && Number.isFinite(Number(customTeaPercent)) && Number(customTeaPercent) > 0
      ? Number(customTeaPercent)
      : teaSource.teaByPreset[selectedPresetId] ?? 10;

  const activeLevelSeries: QcLevelSeries[] = useMemo(() => {
    const labels = ['Seviye 1 (Düşük/Normal)', 'Seviye 2 (Karar Düzeyi)', 'Seviye 3 (Yüksek)'];
    return ([0, 1, 2] as const).slice(0, levelCount).map((idx) => ({
      label: labels[idx],
      targetMean: means[idx],
      targetSd: sds[idx] > 0 ? sds[idx] : 1,
      values: series[idx],
    }));
  }, [levelCount, means, sds, series]);

  const westgardEval = useMemo(
    () => evaluateWestgardRules(activeLevelSeries, ruleConfig),
    [activeLevelSeries, ruleConfig]
  );

  const levelStats = useMemo(
    () =>
      activeLevelSeries.map((lvl) =>
        calculateQcStats(lvl.values, lvl.targetMean, activeTeaPercent)
      ),
    [activeLevelSeries, activeTeaPercent]
  );

  const focusedIdx = activeChartLevel < levelCount ? activeChartLevel : 0;
  const focusedLevel = activeLevelSeries[focusedIdx] || activeLevelSeries[0];
  const focusedStats = levelStats[focusedIdx] || levelStats[0];

  const expandedUncertainty = useMemo(() => {
    if (!focusedStats) return null;
    return calculateExpandedUncertainty(focusedStats.cvPercent, uBiasCalPercent, coverageFactor);
  }, [focusedStats, uBiasCalPercent, coverageFactor]);

  const handleAddRun = () => {
    const parsed = Number(newRunInput.replace(',', '.'));
    if (!Number.isFinite(parsed)) return;
    setSeries((prev) => {
      const next: [number[], number[], number[]] = [[...prev[0]], [...prev[1]], [...prev[2]]];
      next[focusedIdx] = [...next[focusedIdx], parsed];
      return next;
    });
    setNewRunInput('');
  };

  const handleImportCsv = () => {
    const parsed = parseQcCsv(csvText);
    if (parsed.length < 3) {
      setCsvMessage('Lütfen en az 3 geçerli sayısal kontrol değeri giriniz (virgül, noktalı virgül veya satır sonu ile ayrılmış).');
      return;
    }
    setSeries((prev) => {
      const next: [number[], number[], number[]] = [[...prev[0]], [...prev[1]], [...prev[2]]];
      next[focusedIdx] = parsed;
      return next;
    });
    setCsvMessage(`${focusedLevel.label} için ${parsed.length} adet veri yüklendi.`);
  };

  const handleExportCsv = () => {
    const csvContent = exportQcCsv(activeLevelSeries);
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `sonmezbiyokimya-qc-${selectedPresetId}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleResetActiveLevel = () => {
    loadPreset(selectedPresetId);
  };

  const zValues = focusedLevel.values.map((v) =>
    focusedLevel.targetSd > 0 ? (v - focusedLevel.targetMean) / focusedLevel.targetSd : 0
  );

  const levelViolations = westgardEval.violations.filter(
    (v) => v.levelLabel === focusedLevel.label || v.levelLabel === 'Seviyeler Arası'
  );

  return (
    <div className="space-y-8">
      {/* Hero Header */}
      <section className="chem-hero text-white rounded-3xl p-6 sm:p-10 shadow-xl border border-cyan-500/20 relative overflow-hidden">
        <div className="relative z-10 max-w-3xl space-y-3.5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/15 text-cyan-200 border border-cyan-400/30 text-xs font-semibold">
            <FlaskConical className="w-3.5 h-3.5 text-cyan-300" />
            <span>Modül 02 · İstatistiksel Kalite Kontrol (IQC) ve Metodoloji Stüdyosu</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Laboratuvarın Perde Arkası: <span className="text-cyan-300">Sonuç Nasıl Doğrulanır?</span>
          </h1>

          <p className="text-slate-200 text-xs sm:text-sm sm:leading-relaxed">
            Klinik biyokimya laboratuvarlarında cihaz performansı çok seviyeli iç kalite kontrol (IQC),
            Westgard çoklu kuralları, izin verilen toplam hata (TEa) ve Sigma metriği ile izlenir.
            Aşağıdaki stüdyoda kendi hedef Mean/SD değerlerinizi veya CSV kontrol verilerinizi test edebilirsiniz.
          </p>

          <div className="pt-1 flex flex-wrap items-center gap-4 text-xs text-slate-300">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>ISO 15189 &amp; CLSI C24 Çerçevesi</span>
            </span>
            <span className="flex items-center gap-1.5">
              <Award className="w-4 h-4 text-cyan-400" />
              <span>Westgard · Sigma Metriği · Ölçüm Belirsizliği (MU)</span>
            </span>
          </div>
        </div>
      </section>

      {/* SECTION 1: MULTI-LEVEL QC STUDIO */}
      <section className="bg-white rounded-3xl p-5 sm:p-8 border border-slate-200 shadow-md space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-md bg-cyan-50 text-cyan-800 border border-cyan-200">
                QC Stüdyosu
              </span>
              <span className="text-xs font-semibold text-slate-500">
                {currentPreset.analyteName} ({currentPreset.unit})
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mt-1">
              Çok Seviyeli Levey–Jennings &amp; Westgard Analizörü
            </h2>
          </div>

          {/* Preset Scenarios */}
          <div className="flex flex-wrap gap-1.5">
            {QC_PRESETS.map((preset) => {
              const isSelected = preset.id === selectedPresetId;
              return (
                <button
                  key={preset.id}
                  onClick={() => loadPreset(preset.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    isSelected
                      ? preset.id === 'normal'
                        ? 'bg-emerald-600 text-white shadow-xs'
                        : 'bg-rose-600 text-white shadow-xs'
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                  }`}
                >
                  {preset.shortLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Control Configuration Bar: Levels + Focused Level + Rule Switches */}
        <div className="grid lg:grid-cols-12 gap-4">
          {/* Level Selector & Target Mean/SD */}
          <div className="lg:col-span-5 bg-slate-50 rounded-2xl p-4 border border-slate-200 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-slate-700">IQC Kontrol Seviye Sayısı</span>
              <div className="inline-flex rounded-xl bg-white border border-slate-200 p-0.5">
                {([1, 2, 3] as const).map((cnt) => (
                  <button
                    key={cnt}
                    onClick={() => {
                      setLevelCount(cnt);
                      if (activeChartLevel >= cnt) setActiveChartLevel(0);
                    }}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-colors ${
                      levelCount === cnt
                        ? 'bg-slate-900 text-white'
                        : 'text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    {cnt} Seviye
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {activeLevelSeries.map((lvl, idx) => (
                <button
                  key={lvl.label}
                  onClick={() => {
                    setActiveChartLevel(idx as 0 | 1 | 2);
                    setSelectedRunIdx(null);
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                    focusedIdx === idx
                      ? 'bg-cyan-700 text-white border-cyan-700'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-cyan-300'
                  }`}
                >
                  {lvl.label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs pt-1">
              <label className="space-y-1">
                <span className="font-semibold text-slate-600 block">
                  Hedef Mean ({currentPreset.unit})
                </span>
                <input
                  type="number"
                  step="any"
                  value={means[focusedIdx]}
                  onChange={(e) => {
                    const v = Number(e.target.value);
                    if (!Number.isFinite(v)) return;
                    setMeans((prev) => {
                      const next = [...prev] as [number, number, number];
                      next[focusedIdx] = v;
                      return next;
                    });
                  }}
                  className="w-full px-3 py-1.5 rounded-xl bg-white border border-slate-300 font-mono font-bold text-slate-900"
                />
              </label>

              <label className="space-y-1">
                <span className="font-semibold text-slate-600 block">
                  Hedef SD ({currentPreset.unit})
                </span>
                <input
                  type="number"
                  step="any"
                  min="0.001"
                  value={sds[focusedIdx]}
                  onChange={(e) => {
                    const v = Number(e.target.value);
                    if (!Number.isFinite(v) || v <= 0) return;
                    setSds((prev) => {
                      const next = [...prev] as [number, number, number];
                      next[focusedIdx] = v;
                      return next;
                    });
                  }}
                  className="w-full px-3 py-1.5 rounded-xl bg-white border border-slate-300 font-mono font-bold text-slate-900"
                />
              </label>
            </div>
          </div>

          {/* Westgard Rule Switches */}
          <div className="lg:col-span-7 bg-slate-50 rounded-2xl p-4 border border-slate-200 space-y-3">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700">
                <Sliders className="w-3.5 h-3.5 text-cyan-700" />
                <span>Westgard Kural Anahtarları (Uyarı vs Ret Ayrımı)</span>
              </div>
              <span className="text-[11px] text-slate-500">
                1:2s yalnızca uyarıdır; diğer kurallar çalışma reddi tetikler.
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
              {(
                [
                  { key: 'enable1_2sWarning', label: '1:2s (Uyarı)', type: 'warning' },
                  { key: 'enable1_3s', label: '1:3s (Ret)', type: 'rejection' },
                  { key: 'enable2_2s', label: '2:2s (Ret)', type: 'rejection' },
                  { key: 'enableR_4s', label: 'R:4s (Ret)', type: 'rejection' },
                  { key: 'enable4_1s', label: '4:1s (Ret)', type: 'rejection' },
                  { key: 'enable10x', label: '10:x (Ret)', type: 'rejection' },
                ] as const
              ).map((item) => {
                const checked = ruleConfig[item.key];
                return (
                  <label
                    key={item.key}
                    className={`flex items-center gap-2 p-2 rounded-xl border cursor-pointer transition-colors ${
                      checked
                        ? item.type === 'warning'
                          ? 'bg-amber-50 border-amber-300 text-amber-900'
                          : 'bg-cyan-50 border-cyan-300 text-cyan-950'
                        : 'bg-white border-slate-200 text-slate-500'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={(e) =>
                        setRuleConfig((prev) => ({ ...prev, [item.key]: e.target.checked }))
                      }
                      className="accent-cyan-700"
                    />
                    <span className="font-mono font-bold text-[11px]">{item.label}</span>
                  </label>
                );
              })}
            </div>
          </div>
        </div>

        {/* Interactive Levey-Jennings Chart */}
        <div className="bg-slate-950 p-4 sm:p-6 rounded-2xl border border-slate-800 space-y-4 text-white">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs border-b border-slate-800 pb-3">
            <span className="font-mono text-cyan-300 font-bold">
              Levey–Jennings · {focusedLevel.label} · Mean={focusedLevel.targetMean} · SD={focusedLevel.targetSd} {currentPreset.unit}
            </span>
            <span
              className={`px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider ${
                westgardEval.status === 'in-control'
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                  : westgardEval.status === 'warning'
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                  : 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
              }`}
            >
              {westgardEval.status === 'in-control'
                ? 'Kontrol Altında (Kabul)'
                : westgardEval.status === 'warning'
                ? 'Uyarı (1:2s İnceleme)'
                : 'Çalışma Reddi (İhlal)'}
            </span>
          </div>

          <div className="w-full overflow-x-auto">
            <svg
              viewBox="0 0 720 260"
              className="w-full min-w-[520px] h-64 select-none"
              role="img"
              aria-label="İnteraktif Levey-Jennings Kalite Kontrol Grafiği"
            >
              {/* SD Reference Bands */}
              {[
                { sd: 3, label: '+3 SD', color: '#fb7185', dash: '4 4' },
                { sd: 2, label: '+2 SD', color: '#fbbf24', dash: '4 4' },
                { sd: 1, label: '+1 SD', color: '#475569', dash: '2 4' },
                { sd: 0, label: 'Mean', color: '#22d3ee', dash: '' },
                { sd: -1, label: '-1 SD', color: '#475569', dash: '2 4' },
                { sd: -2, label: '-2 SD', color: '#fbbf24', dash: '4 4' },
                { sd: -3, label: '-3 SD', color: '#fb7185', dash: '4 4' },
              ].map((line) => {
                const y = 130 - line.sd * 32;
                const valAtLine = (
                  focusedLevel.targetMean +
                  line.sd * focusedLevel.targetSd
                ).toFixed(2);
                return (
                  <g key={line.sd}>
                    <line
                      x1={56}
                      y1={y}
                      x2={650}
                      y2={y}
                      stroke={line.color}
                      strokeWidth={line.sd === 0 ? 1.8 : 1}
                      strokeDasharray={line.dash}
                      opacity={line.sd === 0 ? 0.9 : 0.65}
                    />
                    <text
                      x={4}
                      y={y + 3}
                      fill={line.color}
                      fontSize="10"
                      fontFamily="monospace"
                    >
                      {line.label}
                    </text>
                    <text
                      x={656}
                      y={y + 3}
                      fill={line.color}
                      fontSize="10"
                      fontFamily="monospace"
                    >
                      {valAtLine}
                    </text>
                  </g>
                );
              })}

              {/* Connecting Polyline */}
              {zValues.length > 1 && (
                <polyline
                  fill="none"
                  stroke={
                    westgardEval.status === 'rejected'
                      ? '#fb7185'
                      : westgardEval.status === 'warning'
                      ? '#fbbf24'
                      : '#22d3ee'
                  }
                  strokeWidth="2.4"
                  points={zValues
                    .map((z, idx) => {
                      const x = 70 + (idx / Math.max(1, zValues.length - 1)) * 560;
                      const clampedZ = Math.max(-3.6, Math.min(3.6, z));
                      const y = 130 - clampedZ * 32;
                      return `${x},${y}`;
                    })
                    .join(' ')}
                />
              )}

              {/* Data Points */}
              {zValues.map((z, idx) => {
                const x =
                  zValues.length === 1
                    ? 350
                    : 70 + (idx / Math.max(1, zValues.length - 1)) * 560;
                const clampedZ = Math.max(-3.6, Math.min(3.6, z));
                const y = 130 - clampedZ * 32;
                const absZ = Math.abs(z);
                const pointColor =
                  absZ > 3 ? '#f43f5e' : absZ > 2 ? '#f59e0b' : '#06b6d4';
                const isSelected = selectedRunIdx === idx;
                return (
                  <g
                    key={idx}
                    className="cursor-pointer"
                    onClick={() => setSelectedRunIdx(idx)}
                  >
                    <circle
                      cx={x}
                      cy={y}
                      r={isSelected ? 7.5 : absZ > 2 ? 5.5 : 4}
                      fill={pointColor}
                      stroke="#ffffff"
                      strokeWidth={isSelected ? 2.5 : 1.5}
                    />
                    <text
                      x={x}
                      y={248}
                      textAnchor="middle"
                      fill="#94a3b8"
                      fontSize="9"
                      fontFamily="monospace"
                    >
                      #{idx + 1}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Selected point inspector */}
          {selectedRunIdx !== null && zValues[selectedRunIdx] !== undefined && (
            <div className="p-3 rounded-xl bg-slate-900 border border-cyan-500/30 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span>
                Seçili Nokta: <strong className="text-cyan-300">Çalışma #{selectedRunIdx + 1}</strong> · Değer:{' '}
                <strong className="font-mono">
                  {focusedLevel.values[selectedRunIdx]} {currentPreset.unit}
                </strong>{' '}
                · Z-Skoru:{' '}
                <strong className="font-mono">
                  {zValues[selectedRunIdx] >= 0 ? '+' : ''}
                  {zValues[selectedRunIdx].toFixed(2)} SD
                </strong>
              </span>
              <button
                onClick={() => {
                  if (focusedLevel.values.length <= 3) return;
                  setSeries((prev) => {
                    const next: [number[], number[], number[]] = [
                      [...prev[0]],
                      [...prev[1]],
                      [...prev[2]],
                    ];
                    next[focusedIdx] = next[focusedIdx].filter((_, i) => i !== selectedRunIdx);
                    return next;
                  });
                  setSelectedRunIdx(null);
                }}
                disabled={focusedLevel.values.length <= 3}
                className="px-2.5 py-1 rounded-lg bg-rose-500/20 text-rose-300 hover:bg-rose-500/30 disabled:opacity-40 text-[11px] font-semibold"
              >
                Bu Noktayı Sil
              </button>
            </div>
          )}

          {/* Data Controls: Add Run, CSV Import/Export, Reset */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex items-center gap-2">
              <input
                type="number"
                step="any"
                placeholder={`Yeni ${focusedLevel.label.split(' ')[0]} değeri`}
                value={newRunInput}
                onChange={(e) => setNewRunInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAddRun()}
                className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white font-mono w-44"
              />
              <button
                onClick={handleAddRun}
                className="px-3 py-1.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold inline-flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" />
                Ekle
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => setCsvImportOpen((o) => !o)}
                className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold inline-flex items-center gap-1.5"
              >
                <Upload className="w-3.5 h-3.5 text-cyan-400" />
                CSV İçe Aktar
              </button>
              <button
                onClick={handleExportCsv}
                className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold inline-flex items-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5 text-emerald-400" />
                CSV Dışa Aktar
              </button>
              <button
                onClick={handleResetActiveLevel}
                className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold inline-flex items-center gap-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Sıfırla
              </button>
            </div>
          </div>

          {csvImportOpen && (
            <div className="p-4 rounded-xl bg-slate-900 border border-slate-700 space-y-2 text-xs">
              <label htmlFor="qc-csv-textarea" className="font-bold text-slate-200 block">
                {focusedLevel.label} için kontrol değerlerini yapıştırın (virgül veya satır sonu ile):
              </label>
              <textarea
                id="qc-csv-textarea"
                rows={3}
                value={csvText}
                onChange={(e) => setCsvText(e.target.value)}
                placeholder="Örn: 84.5, 85.1, 86.2, 83.9, 85.4"
                className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white font-mono text-xs"
              />
              <div className="flex items-center justify-between gap-2">
                <span className="text-slate-400">{csvMessage || 'Mevcut seriyle değiştirilecektir.'}</span>
                <button
                  onClick={handleImportCsv}
                  className="px-3.5 py-1.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold"
                >
                  Veriyi Yükle
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Metrics Summary: Mean, SD, CV%, Bias%, Total Error, Sigma & Measurement Uncertainty */}
        <div className="grid lg:grid-cols-12 gap-4">
          {/* Calculated QC Metrics + Sigma */}
          <div className="lg:col-span-8 bg-slate-50 rounded-2xl p-5 border border-slate-200 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-extrabold text-slate-900">
                  Hesaplanan Performans Göstergeleri ({focusedLevel.label})
                </h3>
                <p className="text-[11px] text-slate-500">{teaSource.sourceNote}</p>
              </div>

              <div className="flex items-center gap-2">
                <select
                  value={teaSourceId}
                  onChange={(e) => {
                    setTeaSourceId(e.target.value);
                    setCustomTeaPercent('');
                  }}
                  aria-label="TEa Kaynağı Seçin"
                  className="px-2.5 py-1.5 rounded-xl bg-white border border-slate-300 text-xs font-semibold text-slate-800"
                >
                  {TEA_SOURCES.map((src) => (
                    <option key={src.id} value={src.id}>
                      {src.label}
                    </option>
                  ))}
                </select>

                <input
                  type="number"
                  step="0.1"
                  min="0.1"
                  placeholder={`TEa % (${activeTeaPercent})`}
                  value={customTeaPercent}
                  onChange={(e) => setCustomTeaPercent(e.target.value)}
                  className="w-24 px-2.5 py-1.5 rounded-xl bg-white border border-slate-300 text-xs font-mono text-slate-900"
                  aria-label="Özel TEa Yüzdesi"
                />
              </div>
            </div>

            {focusedStats && (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2.5 text-center">
                <div className="bg-white p-3 rounded-xl border border-slate-200">
                  <span className="text-[10px] text-slate-500 font-bold uppercase block">Gözlenen Mean</span>
                  <span className="text-sm font-extrabold font-mono text-slate-900">{focusedStats.mean}</span>
                </div>
                <div className="bg-white p-3 rounded-xl border border-slate-200">
                  <span className="text-[10px] text-slate-500 font-bold uppercase block">Gözlenen SD</span>
                  <span className="text-sm font-extrabold font-mono text-slate-900">{focusedStats.sd}</span>
                </div>
                <div className="bg-white p-3 rounded-xl border border-slate-200">
                  <span className="text-[10px] text-slate-500 font-bold uppercase block">CV (%)</span>
                  <span className="text-sm font-extrabold font-mono text-cyan-800">{focusedStats.cvPercent}%</span>
                </div>
                <div className="bg-white p-3 rounded-xl border border-slate-200">
                  <span className="text-[10px] text-slate-500 font-bold uppercase block">Bias (%)</span>
                  <span className="text-sm font-extrabold font-mono text-slate-900">
                    {focusedStats.biasPercent !== null ? `${focusedStats.biasPercent}%` : '—'}
                  </span>
                </div>
                <div className="bg-white p-3 rounded-xl border border-slate-200">
                  <span className="text-[10px] text-slate-500 font-bold uppercase block">Toplam Hata (TE)</span>
                  <span
                    className={`text-sm font-extrabold font-mono ${
                      focusedStats.teaExceeded ? 'text-rose-600' : 'text-emerald-700'
                    }`}
                  >
                    {focusedStats.totalErrorPercent !== null ? `${focusedStats.totalErrorPercent}%` : '—'}
                  </span>
                </div>
                <div className="bg-white p-3 rounded-xl border border-slate-200">
                  <span className="text-[10px] text-slate-500 font-bold uppercase block">Sigma Metriği</span>
                  <span
                    className={`text-sm font-extrabold font-mono ${
                      (focusedStats.sigmaMetric ?? 0) >= 6
                        ? 'text-emerald-700'
                        : (focusedStats.sigmaMetric ?? 0) >= 3
                        ? 'text-amber-700'
                        : 'text-rose-600'
                    }`}
                  >
                    {focusedStats.sigmaMetric !== null ? `${focusedStats.sigmaMetric} σ` : '—'}
                  </span>
                </div>
              </div>
            )}

            <div className="p-3.5 rounded-xl bg-white border border-slate-200 text-xs space-y-1">
              <div className="font-bold text-slate-900">
                Aktif Senaryo Değerlendirmesi ({westgardEval.violations.length} kural bulgusu):
              </div>
              {levelViolations.length === 0 ? (
                <p className="text-emerald-800 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{currentPreset.action}</span>
                </p>
              ) : (
                <ul className="space-y-1 text-slate-700">
                  {levelViolations.slice(0, 5).map((v, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      {v.severity === 'rejection' ? (
                        <AlertOctagon className="w-3.5 h-3.5 text-rose-600 shrink-0 mt-0.5" />
                      ) : (
                        <AlertTriangle className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                      )}
                      <span>{v.description}</span>
                    </li>
                  ))}
                </ul>
              )}
              <p className="text-[11px] text-slate-500 pt-1">
                <strong>Olası Kaynak:</strong> {currentPreset.cause}
              </p>
            </div>
          </div>

          {/* Measurement Uncertainty (MU) Educational Panel */}
          <div className="lg:col-span-4 bg-cyan-950 text-white rounded-2xl p-5 border border-cyan-800/70 space-y-3">
            <div className="flex items-center gap-2 text-cyan-300 text-xs font-bold uppercase tracking-wider">
              <Info className="w-4 h-4" />
              <span>Ölçüm Belirsizliği (MU — Eğitim Amaçlı)</span>
            </div>

            <p className="text-[11px] text-slate-300 leading-relaxed">
              ISO 15189 gereği her kantitatif ölçümün etrafında bir güven aralığı bulunur:
              <span className="font-mono text-cyan-200 block mt-1">
                U = k × √(u(IQC)² + u(kalibrasyon/bias)²)
              </span>
            </p>

            <div className="grid grid-cols-2 gap-2.5 text-xs">
              <label className="space-y-1">
                <span className="text-[11px] text-slate-300 block">u(Kal./Bias) %</span>
                <input
                  type="number"
                  step="0.1"
                  min="0"
                  value={uBiasCalPercent}
                  onChange={(e) => {
                    const n = Number(e.target.value);
                    if (Number.isFinite(n) && n >= 0) setUBiasCalPercent(n);
                  }}
                  className="w-full px-2.5 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-white font-mono"
                />
              </label>

              <label className="space-y-1">
                <span className="text-[11px] text-slate-300 block">Kapsama (k)</span>
                <select
                  value={coverageFactor}
                  onChange={(e) => setCoverageFactor(Number(e.target.value))}
                  className="w-full px-2.5 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-white font-mono"
                >
                  <option value={2}>k = 2 (~%95)</option>
                  <option value={2.58}>k = 2.58 (~%99)</option>
                </select>
              </label>
            </div>

            <div className="p-3 rounded-xl bg-white/10 border border-white/15 flex items-center justify-between">
              <span className="text-xs text-slate-200">Genişletilmiş Belirsizlik (±U):</span>
              <span className="text-lg font-extrabold font-mono text-cyan-300">
                {expandedUncertainty !== null ? `±${expandedUncertainty}%` : '—'}
              </span>
            </div>
            <p className="text-[10px] text-slate-400">
              Not: Bu hesaplama yalnızca IQC kesinliği ile girilen kalibrasyon bileşenini birleştiren eğitim simülasyonudur; gerçek laboratuvar MU bütçesi lot değişimleri ve CRM sertifika belirsizliğini de içerir.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 2: DELTA CHECK & CRITICAL VALUES & IQC/EQA & HIL */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Delta Check */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-3">
          <div className="flex items-center gap-2 text-cyan-800 font-bold text-base">
            <div className="w-8 h-8 rounded-xl bg-cyan-100 flex items-center justify-center">
              <TrendingUp className="w-4 h-4 text-cyan-700" />
            </div>
            <span>Delta Check: Hastanın Kendiyle Kıyaslanması</span>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            Bir hastanın önceki kreatinini <strong>0.8 mg/dL</strong> iken kısa süre sonra{' '}
            <strong>4.2 mg/dL</strong> çıkarsa laboratuvar bilgi sistemi (LİS) otomatik Delta Check
            uyarısı üretir. Uzman hekim örnek karışıklığı, dilüsyon, hemoliz veya akut klinik değişim
            olasılıklarını incelemeden sonucu onaylamaz.
          </p>
          <div className="p-3 bg-cyan-50 rounded-xl text-[11px] text-cyan-900 border border-cyan-100">
            <strong>Klinik Önemi:</strong> Hatalı numune eşleştirmelerini ve ani pre-analitik sapmaları
            yüksek oranda saptamaya yardımcı olan otomatik güvenlik bariyeridir; kesin doğrulama numune
            tekrarı ve klinik iletişimle sağlanır.
          </div>
        </div>

        {/* Kritik (Panik) Değer Bildirimi */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-3">
          <div className="flex items-center gap-2 text-rose-800 font-bold text-base">
            <div className="w-8 h-8 rounded-xl bg-rose-100 flex items-center justify-center">
              <PhoneCall className="w-4 h-4 text-rose-700" />
            </div>
            <span>Kritik (Panik) Değer Bildirimi</span>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            Hastanın yaşamını kısa sürede tehdit edebilecek sonuçlarda (ör. ciddi hiperkalemi, ağır
            hipoglisemi veya belirgin troponin artışı) sonuç analitik olarak doğrulandıktan sonra
            hastanın hekimine veya bakım ekibine doğrudan telefon ya da doğrulanmış klinik uyarı kanalıyla
            bildirim yapılır ve <strong>geri okuma (read-back)</strong> kaydı tutulur.
          </p>
          <div className="p-3 bg-rose-50 rounded-xl text-[11px] text-rose-900 border border-rose-100">
            <strong>Standartlar &amp; Yerel Politika:</strong> Kritik değer eşikleri ve bildirim süreleri
            ISO 15189 ve CLSI GP47 ilkeleri doğrultusunda her hastanenin kendi klinik komitesi tarafından
            onaylanmış kurumsal prosedürlerle belirlenir.
          </div>
        </div>

        {/* İç ve Dış Kalite Kontrol (IQC vs EQA) */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-3">
          <div className="flex items-center gap-2 text-indigo-800 font-bold text-base">
            <div className="w-8 h-8 rounded-xl bg-indigo-100 flex items-center justify-center">
              <Award className="w-4 h-4 text-indigo-700" />
            </div>
            <span>İç Kontrol (IQC) ve Dış Kalite (EQA / PT)</span>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            <strong>İç Kalite (IQC):</strong> Günlük kesintisiz kesinlik (precision) takibi sağlar.<br />
            <strong>Dış Kalite (EQA/PT):</strong> Bağımsız yeterlilik programlarından gelen değeri
            bilinmeyen kör numunelerle laboratuvarın kendi akran grubuna (peer group) göre doğruluğu ve
            bias düzeyi periyodik olarak karşılaştırılır.
          </p>
          <div className="p-3 bg-indigo-50 rounded-xl text-[11px] text-indigo-900 border border-indigo-100">
            <strong>Amaç:</strong> Tek bir cihaz hatasını değil, tüm ölçüm zincirindeki sistematik sapmaları
            erken saptayarak hasta güvenliğini desteklemektir.
          </div>
        </div>

        {/* HIL Analitik İnterferans İndeksleri */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-3">
          <div className="flex items-center gap-2 text-amber-800 font-bold text-base">
            <div className="w-8 h-8 rounded-xl bg-amber-100 flex items-center justify-center">
              <FlaskConical className="w-4 h-4 text-amber-700" />
            </div>
            <span>HIL İnterferans İndeksleri (Hemoliz, İkter, Lipemi)</span>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            Otomatize analizörler serum/plazma kalitesini çoklu dalga boylarında tarar:
            <br />• <strong>H-İndeks (Hemoliz):</strong> Hücre içi analit sızıntısı ve optik interferans.
            <br />• <strong>I-İndeks (İkter):</strong> Yüksek bilirubin nedeniyle spektral/kimyasal girişim.
            <br />• <strong>L-İndeks (Lipemi):</strong> Işık saçılımı ve hacim yer değiştirme (psödohiponatremi).
          </p>
          <div className="p-3 bg-amber-50 rounded-xl text-[11px] text-amber-900 border border-amber-100">
            Reaktif prospektüsündeki analite özgü HIL eşiği aşılırsa sonuç otomatik olarak bloke edilir veya
            açıklayıcı teknik uyarı ile yeniden numune istenir.
          </div>
        </div>
      </div>

      {/* Scientific Governance Footer */}
      <ModuleGovernancePanel
        scientificBasis="İstatistiksel iç kalite kontrol (IQC), Westgard çoklu kuralları, izin verilen toplam hata (TEa) tabanlı Sigma metriği, ölçüm belirsizliği (ISO 15189) ve kritik değer iletişim ilkeleri (CLSI GP47)."
        assumptions={[
          'Westgard Z-skorları, hedeflenen Mean ve sabit SD değerlerinin normal dağılımlı (Gaussian) süreci temsil ettiği varsayımıyla hesaplanır.',
          'Sigma metriği (TEa − |Bias%|) / CV% formülüyle, seçilen TEa kaynağı sınırları esas alınarak hesaplanır.',
          'Ölçüm belirsizliği bileşeni eğitim amaçlı sadeleştirilmiş k=2 kapsama faktörü modelidir.',
        ]}
        limitations={[
          'Bu stüdyo hasta sonucu doğrulamak veya akreditasyon/yeterlilik sertifikası vermek amacıyla kullanılamaz.',
          'Gerçek klinik laboratuvarlarda IQC kuralları analitin Sigma düzeyine göre bireyselleştirilmiş QC planı (IQCP) ile seçilir.',
          'Kritik değer eşikleri ve bildirim süreleri ulusal mevzuat ile kurum içi klinik komite onayına bağlıdır.',
        ]}
        referenceIds={['iso-15189', 'clsi-c24', 'clsi-gp47', 'westgard-qc']}
        reviewedAt="2026-12-16"
      />
    </div>
  );
};
