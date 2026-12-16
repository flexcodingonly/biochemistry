import React, { useState } from 'react';
import {
  Activity,
  AlertCircle,
  AlertOctagon,
  AlertTriangle,
  ArrowRight,
  Award,
  BarChart2,
  Bell,
  CheckCircle2,
  Clock,
  Cpu,
  FileCheck,
  FlaskConical,
  Gauge,
  HelpCircle,
  Info,
  Layers,
  LineChart,
  Microscope,
  PhoneCall,
  Play,
  RotateCcw,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  TrendingDown,
  TrendingUp,
  XCircle,
  Zap,
} from 'lucide-react';

interface QualitySimulationMode {
  id: string;
  name: string;
  ruleCode: string;
  ruleType: 'Normal' | 'Uyarı' | 'Ret (Çalışma Durduruldu)';
  description: string;
  points: number[]; // Deviations from mean in SD units (-3 to +3)
  cause: string;
  actionTaken: string;
}

const SIMULATION_MODES: QualitySimulationMode[] = [
  {
    id: 'normal',
    name: 'Normal Dağılım (Süreç Kontrol Altında)',
    ruleCode: 'Gaussian Stable',
    ruleType: 'Normal',
    description: 'Tüm kalite kontrol noktaları ±1 SD ve ±2 SD sınırları içinde rastgele dağılmış; sistem güvenle hasta kabul eder.',
    points: [0.2, -0.4, 0.8, -0.2, 0.5, -0.6, 0.1, -0.3, 0.4, 0.0, -0.5, 0.3],
    cause: 'Cihaz optiği, reaktif lotu ve pipetleme hacimleri mükemmel kalibrasyon içinde.',
    actionTaken: 'Hasta sonuçları güvenle tıbbi onaya gönderilir.',
  },
  {
    id: 'rule-1-3s',
    name: '1:3s Kural İhlali (Rastgele Hata)',
    ruleCode: '1:3s İhlali',
    ruleType: 'Ret (Çalışma Durduruldu)',
    description: 'Tek bir kontrol sonucu +3 SD veya -3 SD sınırının dışına fırlamıştır.',
    points: [0.3, -0.2, 0.4, -0.5, 0.2, 3.4, -0.1, 0.2, 0.4, -0.3, 0.1, 0.5],
    cause: 'Pipet ucunda hava kabarcığı kalması, reaktifte ani çökme veya elektrik voltaj dalgalanması.',
    actionTaken: 'CİHAZ OTOMATİK OLARAK TESTİ DURDURUR. Kontrol yeni açılan şişeyle tekrarlanır; hata çözülmeden hasta sonucu verilmez.',
  },
  {
    id: 'rule-2-2s',
    name: '2:2s Kural İhlali (Sistematik Hata)',
    ruleCode: '2:2s İhlali',
    ruleType: 'Ret (Çalışma Durduruldu)',
    description: 'Art arda 2 kontrol ölçümü aynı yönde 2 SD sınırını aşmıştır.',
    points: [0.1, 0.4, -0.2, 0.8, 1.2, 2.3, 2.4, 1.8, 1.5, 0.9, 0.4, 0.2],
    cause: 'Reaktifin bayatlaması, kalibrasyon eğrisinin kayması veya cihaz lamba ömrünün azalması.',
    actionTaken: 'Yeni kalibratör yüklenerek sistem yeniden kalibre edilir ve tüm hasta serisi baştan çalışılır.',
  },
  {
    id: 'rule-10-x',
    name: '10:x Kural İhlali (Sistematik Kayma / Drift)',
    ruleCode: '10:x İhlali',
    ruleType: 'Ret (Çalışma Durduruldu)',
    description: 'Art arda 10 kontrol ölçümü ortalama çizgisinin (Mean) hep aynı tarafında kalmıştır.',
    points: [0.6, 0.8, 0.7, 0.9, 0.5, 0.8, 0.7, 1.1, 0.6, 0.8, 0.7, 0.9],
    cause: 'Reaktif buharlaşması, soğutma ünitesinde sıcaklık değişimi veya standart solüsyon bozulması.',
    actionTaken: 'Biyokimya uzmanı bakım protokolünü başlatır; reaktif şişesi yenilenir.',
  },
];

export const TabBehindTheScenesLab: React.FC = () => {
  const [selectedSimModeId, setSelectedSimModeId] = useState<string>('normal');

  const currentSim =
    SIMULATION_MODES.find((m) => m.id === selectedSimModeId) || SIMULATION_MODES[0];

  return (
    <div className="space-y-8">
      {/* Hero Header */}
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-cyan-950 text-white rounded-3xl p-6 sm:p-10 shadow-xl border border-slate-800 relative overflow-hidden">
        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-400/30 text-xs font-semibold">
            <Cpu className="w-3.5 h-3.5 text-cyan-400" />
            <span>Yüksek Teknoloji & Kalite Güvencesi</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Laboratuvarın Perde Arkası: <span className="text-cyan-400">Sonuç Nasıl Doğrulanır?</span>
          </h1>

          <p className="text-slate-300 text-xs sm:text-sm sm:leading-relaxed">
            Hastanın eline geçen tahlil kağıdındaki tek bir rakam, cerrahi kararını veya kemoterapiyi belirler. Bu nedenle klinik biyokimya laboratuvarları, NASA ve havacılık endüstrisine benzer <strong>sıfır hata kalite yönetim sistemleriyle</strong> denetlenir.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-4 text-xs text-slate-300">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-cyan-400" />
              <span>ISO 15189 Tıbbi Laboratuvar Akreditasyonu</span>
            </span>
            <span className="flex items-center gap-1.5">
              <Award className="w-4 h-4 text-cyan-400" />
              <span>IFCC & CDC Kalite Göstergeleri</span>
            </span>
          </div>
        </div>
      </section>

      {/* SECTION 1: INTERACTIVE LEVEY-JENNINGS & WESTGARD CHART SIMULATOR */}
      <section className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-md space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-md bg-cyan-50 text-cyan-800 border border-cyan-200">
                İnteraktif Simülatör
              </span>
              <span className="text-xs font-semibold text-slate-500">
                Levey-Jennings & Westgard Kuralları
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mt-1">
              Kalite Kontrol Grafiği Nasıl Okunur?
            </h2>
          </div>

          {/* Preset Buttons */}
          <div className="flex flex-wrap gap-1.5">
            {SIMULATION_MODES.map((mode) => {
              const isSelected = mode.id === selectedSimModeId;
              return (
                <button
                  key={mode.id}
                  onClick={() => setSelectedSimModeId(mode.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    isSelected
                      ? mode.ruleType === 'Normal'
                        ? 'bg-emerald-600 text-white shadow-xs'
                        : 'bg-rose-600 text-white shadow-xs'
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                  }`}
                >
                  {mode.name.split(' (')[0]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Levey-Jennings Chart Canvas Visualizer */}
        <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 space-y-4 text-white">
          <div className="flex items-center justify-between text-xs border-b border-slate-800 pb-3">
            <span className="font-mono text-cyan-400 font-bold">
              Grafik: Levey-Jennings • Analit: Glukoz / Kreatinin Kontrolü (IQC Seviye 2)
            </span>
            <span
              className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                currentSim.ruleType === 'Normal'
                  ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                  : 'bg-rose-500/20 text-rose-400 border border-rose-500/40 animate-pulse'
              }`}
            >
              Durum: {currentSim.ruleType}
            </span>
          </div>

          {/* SVG Plot for 12 Control Runs */}
          <div className="relative h-60 w-full flex flex-col justify-between py-2 select-none">
            {/* Horizontal SD Lines */}
            <div className="relative w-full h-full flex flex-col justify-between text-[10px] font-mono text-slate-500 border-l border-b border-slate-700">
              {/* +3 SD */}
              <div className="border-b border-rose-500/40 border-dashed w-full flex items-center justify-between pr-2 text-rose-400">
                <span>+3 SD (Aşırı Üst Limit)</span>
                <span>109.0</span>
              </div>
              {/* +2 SD */}
              <div className="border-b border-amber-500/30 border-dashed w-full flex items-center justify-between pr-2 text-amber-400">
                <span>+2 SD (Uyarı Sınırı)</span>
                <span>106.0</span>
              </div>
              {/* +1 SD */}
              <div className="border-b border-slate-800 w-full flex items-center justify-between pr-2 text-slate-600">
                <span>+1 SD</span>
                <span>103.0</span>
              </div>
              {/* MEAN (Hedef Ortalama) */}
              <div className="border-b border-cyan-400 w-full flex items-center justify-between pr-2 text-cyan-300 font-bold">
                <span>Hedef Ortalama (Mean - µ)</span>
                <span>100.0 mg/dL</span>
              </div>
              {/* -1 SD */}
              <div className="border-b border-slate-800 w-full flex items-center justify-between pr-2 text-slate-600">
                <span>-1 SD</span>
                <span>97.0</span>
              </div>
              {/* -2 SD */}
              <div className="border-b border-amber-500/30 border-dashed w-full flex items-center justify-between pr-2 text-amber-400">
                <span>-2 SD (Uyarı Sınırı)</span>
                <span>94.0</span>
              </div>
              {/* -3 SD */}
              <div className="border-b border-rose-500/40 border-dashed w-full flex items-center justify-between pr-2 text-rose-400">
                <span>-3 SD (Aşırı Alt Limit)</span>
                <span>91.0</span>
              </div>

              {/* Data points & connecting line rendered via SVG */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 600 200" preserveAspectRatio="none">
                {/* Draw line path */}
                <polyline
                  fill="none"
                  stroke={currentSim.ruleType === 'Normal' ? '#06b6d4' : '#f43f5e'}
                  strokeWidth="2.5"
                  points={currentSim.points
                    .map((val, idx) => {
                      const x = (idx / (currentSim.points.length - 1)) * 560 + 20;
                      // Mapping: +3 SD is at y=10, -3 SD is at y=190, Mean is at y=100
                      const y = 100 - (val / 3) * 85;
                      return `${x},${y}`;
                    })
                    .join(' ')}
                />

                {/* Draw circles */}
                {currentSim.points.map((val, idx) => {
                  const x = (idx / (currentSim.points.length - 1)) * 560 + 20;
                  const y = 100 - (val / 3) * 85;
                  const isViolation = Math.abs(val) >= 2.0;
                  return (
                    <circle
                      key={idx}
                      cx={x}
                      cy={y}
                      r={isViolation ? '5' : '3.5'}
                      fill={isViolation ? '#ef4444' : '#06b6d4'}
                      stroke="#ffffff"
                      strokeWidth="1.5"
                    />
                  );
                })}
              </svg>
            </div>
          </div>

          {/* Current Rule Analysis Card */}
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-xs space-y-2">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
              <span className="font-bold text-white text-sm">
                Aktif Kural Analizi: {currentSim.ruleCode}
              </span>
              <span className="text-slate-400">{currentSim.description}</span>
            </div>
            <div className="grid sm:grid-cols-2 gap-2 pt-1">
              <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                <span className="text-[10px] text-slate-500 font-bold block">Muhtemel Neden:</span>
                <span className="text-slate-300">{currentSim.cause}</span>
              </div>
              <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                <span className="text-[10px] text-slate-500 font-bold block">Uzman Hekim / Cihaz Müdahalesi:</span>
                <span className="text-cyan-400 font-medium">{currentSim.actionTaken}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: DELTA CHECK & PANIC VALUES & INTERFERENCES (FOUR PILLARS) */}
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
            Bir hastanın dünkü kreatinini <strong>0.8 mg/dL</strong> iken bugün aniden <strong>4.2 mg/dL</strong> çıkmışsa laboratuvar sistemi anında kırmızı alarm verir (Delta Check Hatası). Biyokimya uzmanı numunede tüp karışıklığı, hemoliz veya hastanın durumunda ani bir cerrahi kanama olup olmadığını araştırmadan sonucu onaylamaz.
          </p>
          <div className="p-3 bg-cyan-50 rounded-xl text-[11px] text-cyan-900 border border-cyan-100">
            <strong>Klinik Önemi:</strong> İnsan hatasını veya tüp etiket karışıklığını %100’e yakın oranda yakalayan dijital güvenlik kalkanıdır.
          </div>
        </div>

        {/* Panik (Kritik) Değer Bildirimi */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-3">
          <div className="flex items-center gap-2 text-rose-800 font-bold text-base">
            <div className="w-8 h-8 rounded-xl bg-rose-100 flex items-center justify-center">
              <PhoneCall className="w-4 h-4 text-rose-700" />
            </div>
            <span>Kritik (Panik) Değer Bildirimi</span>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            Hastanın yaşamını doğrudan tehdit eden sonuçlarda (Örn: Potasyum &gt; 6.2 mEq/L, Glukoz &lt; 45 mg/dL veya Troponin pozitifliği) laboratuvar hekimi beklemeden hastanın doktorunu veya servisini <strong>doğrudan telefonla arar</strong>. Bilgi sözlü olarak iletilir ve kayıt defterine geri okuma (read-back) onayıyla işlenir.
          </p>
          <div className="p-3 bg-rose-50 rounded-xl text-[11px] text-rose-900 border border-rose-100">
            <strong>Uluslararası Kural:</strong> Panik değer tespiti ile klinisyene telefonla ulaşma arasındaki süre 15 dakikayı geçemez (JCI ve Sağlık Bakanlığı Kalite Standardı).
          </div>
        </div>

        {/* İç ve Dış Kalite Kontrol (IQC vs EQA) */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-3">
          <div className="flex items-center gap-2 text-indigo-800 font-bold text-base">
            <div className="w-8 h-8 rounded-xl bg-indigo-100 flex items-center justify-center">
              <Award className="w-4 h-4 text-indigo-700" />
            </div>
            <span>İç Kontrol (IQC) ve Dış Kalite (EQA)</span>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            <strong>İç Kalite (IQC):</strong> Her sabah cihaz açılışında değeri bilinen kontrol serumları çalışılır.<br />
            <strong>Dış Kalite (EQA/PT):</strong> Laboratuvara bağımsız uluslararası kurumlardan (CAP, EQAS) değeri gizli "kör numuneler" gelir. Laboratuvar bunu çalışıp yurt dışına bildirir ve dünya genelindeki binlerce merkezle kıyaslanarak karne alır.
          </p>
          <div className="p-3 bg-indigo-50 rounded-xl text-[11px] text-indigo-900 border border-indigo-100">
            <strong>Sonuç:</strong> SonmezBiyokimya standartlarındaki merkezler düzenli olarak uluslararası yeterlilik testlerine katılır.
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
            Modern robotik analizörler her tüpün serumunu optik spektrometre ile tarar:
            <br />• <strong>H-İndeks (Hemoliz):</strong> Patlamış alyuvar miktarı.
            <br />• <strong>I-İndeks (İkter):</strong> Safra sarılığı bulanıklığı.
            <br />• <strong>L-İndeks (Lipemi):</strong> Yağ damlacığı yoğunluğu.
          </p>
          <div className="p-3 bg-amber-50 rounded-xl text-[11px] text-amber-900 border border-amber-100">
            İnterferans eşiği aşılırsa cihaz o testin sonucunu otomatik olarak bloke eder ve "Numune hemolizli, yeniden kan alınız" notunu düşer.
          </div>
        </div>
      </div>
    </div>
  );
};
