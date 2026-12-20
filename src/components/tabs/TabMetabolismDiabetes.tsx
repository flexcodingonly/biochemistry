import React, { useState } from 'react';
import { calculateHomaIr } from '../../utils/labCalculations';
import {
  Activity,
  AlertCircle,
  AlertTriangle,
  ArrowRight,
  Calculator,
  CheckCircle2,
  Clock,
  Droplet,
  Flame,
  Heart,
  HelpCircle,
  Info,
  Scale,
  ShieldCheck,
  Sparkles,
  Zap,
} from 'lucide-react';

export const TabMetabolismDiabetes: React.FC = () => {
  // HOMA-IR State
  const [fastingGlucose, setFastingGlucose] = useState<number>(92);
  const [fastingInsulin, setFastingInsulin] = useState<number>(8.5);

  // Lipid Ratio State
  const [totalChol, setTotalChol] = useState<number>(195);
  const [hdlChol, setHdlChol] = useState<number>(50);

  // Reuse shared HOMA-IR engine = (Glucose * Insulin) / 405
  const homaIndex = calculateHomaIr(fastingGlucose, fastingInsulin) ?? 0;

  // Determine HOMA-IR contextual educational interpretation (NOT a universal diagnostic threshold)
  const getHomaStatus = (val: number) => {
    if (val < 2.0) {
      return {
        label: 'Düşük HOMA-IR Düzeyi (Klinik Bağlamda Yorumlanır)',
        color: 'text-emerald-700 bg-emerald-50 border-emerald-200',
        desc: 'Hesaplanan değer görece düşüktür; ancak HOMA-IR için evrensel tek bir tanı eşiği yoktur. İnsülin ölçüm kiti ve klinik öykü birlikte değerlendirilmelidir.',
      };
    } else if (val <= 2.9) {
      return {
        label: 'Ara / Gri Bölge (Yöntem ve Popülasyona Bağlı)',
        color: 'text-amber-700 bg-amber-50 border-amber-200',
        desc: 'Literatürde 2.0–3.0 bandı etnik köken, yaş, BKİ ve kullanılan insülin yöntemine göre değişkenlik gösterir; tek başına tanı koymaz.',
      };
    } else {
      return {
        label: 'Yüksek İnsülin Direnci Olasılığı',
        color: 'text-rose-700 bg-rose-50 border-rose-200',
        desc: 'Yüksek değerler azalmış insülin duyarlılığını düşündürebilir; ancak dışarıdan insülin kullanımı, açlık uyumsuzluğu ve kit farkları sonucu etkiler.',
      };
    }
  };

  const homaStatus = getHomaStatus(homaIndex);

  // Lipid Ratio = Total / HDL
  const cholRatio = Number((totalChol / (hdlChol || 1)).toFixed(2));
  const getCholRatioStatus = (ratio: number) => {
    if (ratio < 3.5) return { label: 'Düşük Kalp Riski (İdeal)', color: 'text-emerald-600' };
    if (ratio <= 5.0) return { label: 'Orta Derece Risk', color: 'text-amber-600' };
    return { label: 'Yüksek Kardiyovasküler Risk', color: 'text-rose-600' };
  };

  const cholStatus = getCholRatioStatus(cholRatio);

  return (
    <div className="space-y-8">
      {/* Hero Header */}
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-teal-950 text-white rounded-3xl p-6 sm:p-10 shadow-xl border border-slate-800 relative overflow-hidden">
        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/20 text-teal-300 border border-teal-400/30 text-xs font-semibold">
            <Flame className="w-3.5 h-3.5 text-cyan-400" />
            <span>Klinik Metabolizma & Kardiyometabolik Sağlık</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Metabolizma ve Diyabet: <span className="text-teal-400">İnsülin, HbA1c ve Kolesterol</span>
          </h1>

          <p className="text-slate-300 text-xs sm:text-sm sm:leading-relaxed">
            Şeker hastalığı (diyabet) bir gecede ortaya çıkmaz; arkasında 5-10 yıllık sessiz bir insülin direnci ve metabolik aşınma süreci yatar. Laboratuvar parametreleriyle vücudunuzun metabolik motorunu doğru okuyun.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-6 text-xs text-slate-300">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-cyan-400" />
              <span>Açlık Glukoz/İnsülin için 8-12 Saat; Lipidlerde Çoğunlukla Açlık Şart Değil</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-cyan-400" />
              <span>HbA1c Açlık Gerektirmez (Ortalama Glisemi)</span>
            </div>
          </div>
        </div>
      </section>

      {/* Module 1: Insulin Resistance & Interactive HOMA-IR Calculator */}
      <section className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-4">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-teal-600 bg-teal-50 px-2.5 py-0.5 rounded-md border border-teal-200">
              Hücresel Direnç Mekanizması
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mt-2">
              İnsülin Direnci Nedir ve HOMA-IR Nasıl Hesaplanır?
            </h2>
          </div>
          <div className="text-xs text-slate-500 max-w-xs">
            Açlık şekeri tek başına normalken dahi kanda insülin çok yüksek olabilir.
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-6 items-start">
          {/* Scientific explanation */}
          <div className="lg:col-span-6 space-y-4 text-xs text-slate-600 leading-relaxed">
            <p>
              İnsülin, pankreastan salgılanan ve kanda dolaşan glukozu (şekeri) hücrelerin içine sokarak yakıt olarak kullanılmasını sağlayan "anahtar" hormondur.
            </p>
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
              <h4 className="font-bold text-slate-900 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-500" />
                <span>Hücre Kilidi Bozulduğunda Ne Olur?</span>
              </h4>
              <p>
                Hareketsizlik, rafine karbonhidrat ve karın bölgesi yağlanması nedeniyle hücre kapıları insüline direnç gösterir. Pankreas şekeri düşürebilmek için <strong>normalin 3-5 katı insülin pompalamak zorunda kalır</strong>. İşte buna <em>İnsülin Direnci</em> denir.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <div className="p-3 rounded-xl bg-teal-50/70 border border-teal-100">
                <span className="font-bold text-teal-900 block text-[11px]">Sık Belirtiler</span>
                <span className="text-[11px] text-teal-800">Yemekten sonra ağırlık çökmesi, tatlı krizleri, bel çevresinde yağlanma.</span>
              </div>
              <div className="p-3 rounded-xl bg-teal-50/70 border border-teal-100">
                <span className="font-bold text-teal-900 block text-[11px]">Deri Belirtisi</span>
                <span className="text-[11px] text-teal-800">Boyun ve koltuk altı katlantılarında koyulaşma (Akantozis Nigrikans).</span>
              </div>
            </div>
          </div>

          {/* Interactive Calculator */}
          <div className="lg:col-span-6 bg-slate-50/90 rounded-3xl p-5 sm:p-6 border border-slate-200 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Calculator className="w-4 h-4 text-teal-600" />
                <h3 className="font-bold text-slate-900 text-sm">İnteraktif HOMA-IR Hesaplayıcı</h3>
              </div>
              <span className="text-[10px] text-slate-400 font-mono">Formül: (Şeker × İnsülin) / 405</span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[11px] font-semibold text-slate-700 block">
                  Açlık Glukoz (mg/dL)
                </label>
                <input
                  type="number"
                  value={fastingGlucose}
                  onChange={(e) => setFastingGlucose(Math.max(40, Number(e.target.value)))}
                  className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-xs font-bold text-slate-800 focus:outline-none focus:border-teal-500"
                />
                <span className="text-[10px] text-slate-400">Referans: 70 - 100</span>
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-semibold text-slate-700 block">
                  Açlık İnsülin (µIU/mL)
                </label>
                <input
                  type="number"
                  value={fastingInsulin}
                  step="0.5"
                  onChange={(e) => setFastingInsulin(Math.max(1, Number(e.target.value)))}
                  className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-xs font-bold text-slate-800 focus:outline-none focus:border-teal-500"
                />
                <span className="text-[10px] text-slate-400">Örnek Referans (kite bağlı): 2.6 - 24.9</span>
              </div>
            </div>

            {/* Calculated Result Card */}
            <div className={`p-4 rounded-2xl border transition-all ${homaStatus.color}`}>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider">HOMA-IR Skoru</span>
                <span className="text-2xl font-black font-mono">{homaIndex}</span>
              </div>
              <div className="font-bold text-xs mt-1">{homaStatus.label}</div>
              <p className="text-[11px] mt-1 leading-relaxed opacity-90">{homaStatus.desc}</p>
            </div>
            <p className="text-[11px] text-slate-500 leading-relaxed">
              <strong>Sınırlılık:</strong> 2.5 veya 3.0 gibi eşikler evrensel olarak doğrulanmış tanı sınırları değildir. Dışarıdan insülin kullananlarda ve hemolizli numunelerde formül geçersizdir.
            </p>
          </div>
        </div>
      </section>

      {/* Module 2: HbA1c 3-Month Glucose Memory */}
      <section className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
        <div className="border-b border-slate-100 pb-4">
          <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-600 bg-cyan-50 px-2.5 py-0.5 rounded-md border border-cyan-200">
            Kan Şekeri Hafızası
          </span>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mt-2">
            HbA1c (Glikozile Hemoglobin): Son 3 Ayın Gerçek Karnesi
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Tek seferlik açlık şekeri anlık stresten ve dünkü akşam yemeğinden etkilenebilir; HbA1c ise kandaki alyuvarların (eritrosit) 120 günlük ömrü boyunca şekere ne kadar maruz kaldığını gösterir.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          {/* Normal */}
          <div className="p-5 rounded-2xl bg-emerald-50/60 border border-emerald-200 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-emerald-800">Normal / Sağlıklı</span>
              <span className="text-sm font-mono font-black text-emerald-700">&lt; %5.7</span>
            </div>
            <p className="text-xs text-emerald-950 leading-relaxed">
              Alyuvarların glukozla bağlanma oranı ideal seviyededir. Diyabet veya gizli şeker riski bulunmamaktadır.
            </p>
          </div>

          {/* Pre-diabetes */}
          <div className="p-5 rounded-2xl bg-amber-50/60 border border-amber-200 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-amber-800">Pre-diyabet (Gizli Şeker)</span>
              <span className="text-sm font-mono font-black text-amber-700">%5.7 - %6.4</span>
            </div>
            <p className="text-xs text-amber-950 leading-relaxed">
              Kritik uyarı bölgesi. Vücut kan şekerini kontrol etmekte zorlanmaya başlamıştır. Yaşam tarzı değişikliğiyle diyabete dönüşmeden tamamen geri döndürülebilir.
            </p>
          </div>

          {/* Diabetes */}
          <div className="p-5 rounded-2xl bg-rose-50/60 border border-rose-200 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-rose-800">Aşikar Diyabet (Şeker Hastalığı)</span>
              <span className="text-sm font-mono font-black text-rose-700">≥ %6.5</span>
            </div>
            <p className="text-xs text-rose-950 leading-relaxed">
              Farklı günlerde tekrarlanan testle doğrulanırsa Tip 2 diyabet tanısı kesinleşir. İlaç tedavisi ve uzman hekim takibi gerektirir.
            </p>
          </div>
        </div>
      </section>

      {/* Module 3: Cholesterol & Lipid Profile */}
      <section className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
        <div className="border-b border-slate-100 pb-4">
          <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2.5 py-0.5 rounded-md border border-indigo-200">
            Kardiyovasküler Aterom Plağı Riski
          </span>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mt-2">
            Kolesterol Profili: LDL, HDL ve Trigliserid Dengesi
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Kolesterol vücudun hücre zarı, D vitamini ve hormon yapımı için ürettiği hayati bir yağdır; zararlı olan fazlalığı ve damar duvarında birikmesidir.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-1.5">
            <span className="text-[10px] font-bold uppercase text-slate-400 block">Total Kolesterol</span>
            <div className="text-lg font-bold text-slate-900">&lt; 200 mg/dL</div>
            <p className="text-[11px] text-slate-600">Kandaki tüm kolesterol türlerinin toplamıdır. Tek başına risk analizi için yeterli değildir.</p>
          </div>

          <div className="p-4 bg-rose-50/50 rounded-2xl border border-rose-200 space-y-1.5">
            <span className="text-[10px] font-bold uppercase text-rose-600 block">LDL ("Kötü" Kolesterol)</span>
            <div className="text-lg font-bold text-rose-700">&lt; 100 - 115 mg/dL</div>
            <p className="text-[11px] text-rose-900">Damar endoteline yapışarak plak oluşturan ana suçludur. Kalp krizi geçirenlerde hedef &lt;55-70 mg/dL'dir.</p>
          </div>

          <div className="p-4 bg-emerald-50/50 rounded-2xl border border-emerald-200 space-y-1.5">
            <span className="text-[10px] font-bold uppercase text-emerald-700 block">HDL ("İyi" Kolesterol)</span>
            <div className="text-lg font-bold text-emerald-700">&gt; 50 (Kadın) / &gt; 40 (Erkek)</div>
            <p className="text-[11px] text-emerald-900">Damarlardaki fazla kolesterolü toplayıp karaciğere geri taşıyan koruyucu süpürgecidir.</p>
          </div>

          <div className="p-4 bg-amber-50/50 rounded-2xl border border-amber-200 space-y-1.5">
            <span className="text-[10px] font-bold uppercase text-amber-700 block">Trigliserid (Depo Yağı)</span>
            <div className="text-lg font-bold text-amber-700">&lt; 150 mg/dL</div>
            <p className="text-[11px] text-amber-900">Aşırı şeker, un ve alkol tüketimiyle doğrudan fırlar. 500'ün üzeri pankreatit riski doğurur.</p>
          </div>
        </div>

        {/* Total/HDL ratio calculator */}
        <div className="p-4 bg-slate-50/90 rounded-2xl border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-3">
            <Scale className="w-5 h-5 text-indigo-600 shrink-0" />
            <div>
              <span className="font-bold text-slate-800 block">Total Kolesterol / HDL Oranı:</span>
              <span className="text-slate-500 text-[11px]">Damar sertliği (Ateroskleroz) risk indeksidir. İdeal değer 3.5'in altıdır.</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="text-slate-500">Total:</span>
              <input
                type="number"
                value={totalChol}
                onChange={(e) => setTotalChol(Number(e.target.value))}
                className="w-16 px-2 py-1 bg-white border border-slate-200 rounded-lg text-xs font-bold text-center"
              />
            </div>
            <div className="flex items-center gap-2">
              <span className="text-slate-500">HDL:</span>
              <input
                type="number"
                value={hdlChol}
                onChange={(e) => setHdlChol(Number(e.target.value))}
                className="w-16 px-2 py-1 bg-white border border-slate-200 rounded-lg text-xs font-bold text-center"
              />
            </div>
            <div className="pl-3 border-l border-slate-300 text-right">
              <span className="text-xs font-mono font-bold text-indigo-700">{cholRatio}</span>
              <span className={`block text-[10px] font-bold ${cholStatus.color}`}>{cholStatus.label}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Simplified Bottom Advice */}
      <section className="p-4 rounded-2xl bg-teal-50/70 border border-teal-100 flex items-center gap-3 text-xs text-teal-900">
        <ShieldCheck className="w-5 h-5 text-teal-600 shrink-0" />
        <p className="leading-relaxed">
          <strong>Dr. Behçet Kemal Sönmez'in Klinik Notu:</strong> Metabolik sendrom; göbek çevresi yağlanması, hafif tansiyon yüksekliği ve bozulmuş açlık glukozunun birleşimidir. Erken laboratuvar tespitiyle hayat tarzı değişikliği yapılarak diyabet tamamen engellenebilir.
        </p>
      </section>
    </div>
  );
};
