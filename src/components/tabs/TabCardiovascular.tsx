import React from 'react';
import {
  Activity,
  AlertCircle,
  AlertTriangle,
  ArrowRight,
  Clock,
  Heart,
  HeartCrack,
  LineChart,
  Shield,
  ShieldCheck,
  TrendingDown,
  TrendingUp,
  Zap,
} from 'lucide-react';

export const TabCardiovascular: React.FC = () => {
  return (
    <div className="space-y-12">
      {/* Header */}
      <section className="space-y-3">
        <span className="px-3 py-1 text-xs font-semibold rounded-full bg-cyan-100 text-cyan-800 border border-cyan-200">
          Kardiyovasküler Biyomarkerlar
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          Kalp & Damar Sağlığı Belirteçleri
        </h1>
        <p className="text-slate-600 text-sm sm:text-base max-w-3xl leading-relaxed">
          Kalp ve damar hastalıkları dünyada ve ülkemizde bir numaralı ölüm nedenidir. Biyokimya laboratuvarı hem sessizce ilerleyen damar sertliğini (ateroskleroz) yıllar öncesinden haber verir hem de acil serviste göğüs ağrısı olan hastada kalp krizini dakikalar içinde kanıtlar.
        </p>
      </section>

      {/* Lipid Profili & Hedef Değerler */}
      <section className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden p-6 sm:p-10 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-5">
          <div>
            <div className="flex items-center gap-2 text-rose-600 text-xs font-bold uppercase tracking-wider">
              <Heart className="w-4 h-4" />
              <span>Ateroskleroz (Damar Sertliği) Risk Paneli</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
              Lipid Profili Nasıl Okunmalı?
            </h2>
            <p className="text-xs sm:text-sm text-slate-500">
              12 saatlik tam açlık sonrası alınan kanda ölçülen yağ fraksiyonları:
            </p>
          </div>

          <div className="bg-slate-100 px-4 py-2 rounded-2xl text-xs text-slate-700">
            <strong>Numune Kuralı:</strong> 12 Saat Açlık, Son 24 Saat Alkolsüz
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Total Kolesterol */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
              Total Kolesterol
            </span>
            <div className="text-xl font-bold text-slate-900 font-mono">&lt; 200 mg/dL</div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Kandaki tüm kolesterol fraksiyonlarının toplamıdır. Tek başına değil, alt bileşenleriyle kıyaslanmalıdır.
            </p>
          </div>

          {/* LDL */}
          <div className="p-4 rounded-2xl bg-rose-50/70 border border-rose-200 space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-rose-700 uppercase tracking-wider">
                LDL Kolesterol
              </span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-rose-200 text-rose-900 font-semibold">
                "Kötü Huylu"
              </span>
            </div>
            <div className="text-xl font-bold text-rose-900 font-mono">&lt; 100 mg/dL</div>
            <p className="text-xs text-rose-800 leading-relaxed">
              Damar duvarına girip oksitlenerek plak oluşturan ana suçludur. Kalp krizi veya stent öyküsü olanlarda hedef &lt;55 mg/dL'dir!
            </p>
          </div>

          {/* HDL */}
          <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200 space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-emerald-700 uppercase tracking-wider">
                HDL Kolesterol
              </span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-200 text-emerald-900 font-semibold">
                "İyi Huylu"
              </span>
            </div>
            <div className="text-xl font-bold text-emerald-900 font-mono">&gt; 50 mg/dL</div>
            <p className="text-xs text-emerald-800 leading-relaxed">
              Damar çeperindeki fazla kolesterolü toplayıp karaciğere geri taşıyan süpürgeci lipoproteindir. Yüksekliği koruyucudur.
            </p>
          </div>

          {/* Trigliserid */}
          <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200 space-y-1.5">
            <span className="text-[11px] font-bold text-amber-700 uppercase tracking-wider block">
              Trigliserid
            </span>
            <div className="text-xl font-bold text-amber-900 font-mono">&lt; 150 mg/dL</div>
            <p className="text-xs text-amber-800 leading-relaxed">
              Şeker, un ve alkol tüketimiyle hızla fırlar. &gt;500 mg/dL üzerine çıktığında ölümcül akut pankreatit atağı riski taşır.
            </p>
          </div>
        </div>
      </section>

      {/* Akut Kalp Krizi Belirteçleri: Troponin & CK-MB */}
      <section className="bg-slate-900 text-white rounded-3xl p-6 sm:p-10 space-y-6">
        <div className="max-w-2xl space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-400/30 text-xs font-semibold">
            <Zap className="w-3.5 h-3.5" />
            <span>Acil Biyokimya & Kardiyoloji</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold">
            Göğüs Ağrısında Hayat Kurtaran: Yüksek Duyarlıklı Troponin
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Kalp kası oksijensiz kaldığında hücre zarları parçalanır ve hücre içi proteinler kan dolaşımına sızar.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white/10 backdrop-blur-md p-5 rounded-2xl border border-white/10 space-y-2">
            <h4 className="font-bold text-rose-400 text-base">hs-Troponin (I veya T)</h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              Kalp kasına son derece özgüldür (özellikle cTnI; nadiren kronik iskelet miyopatisi veya böbrek yetmezliğinde bazal artışlar ve cTnT çapraz reaksiyonları görülebilir). Miyokard hasarından 1-3 saat sonra kanda saptanabilir ve günlerce yüksek kalabilir.
            </p>
            <div className="text-[11px] text-cyan-300 font-mono pt-1">
              Referans: &lt; 14 ng/L (99. persentil)
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-md p-5 rounded-2xl border border-white/10 space-y-2">
            <h4 className="font-bold text-cyan-400 text-base">Neden Seri Ölçüm Yapılır?</h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              Acil serviste tek bir troponin testi yetmez. Genellikle <strong>0. saat ve 1. veya 3. saatte</strong> tekrar kan alınır (Delta Troponin). Belirgin bir artış trendi varsa anjiyoya alınır.
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-md p-5 rounded-2xl border border-white/10 space-y-2">
            <h4 className="font-bold text-amber-400 text-base">CK-MB (Kreatin Kinaz)</h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              Troponine göre kanda daha kısa süre kalır (48-72 saatte normale döner). Bu sebeple ilk kalp krizinden sonra ikinci bir kriz (re-enfarktüs) olup olmadığını anlamada kullanılır.
            </p>
          </div>
        </div>
      </section>

      {/* Vasküler Enflamasyon & Kalp Yetmezliği Belirteçleri */}
      <section className="grid lg:grid-cols-2 gap-8">
        {/* hs-CRP */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-rose-50 text-rose-700 flex items-center justify-center font-bold">
              <Activity className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900">
                Yüksek Duyarlıklı CRP (hs-CRP)
              </h3>
              <p className="text-xs text-slate-500">Damar Çeperindeki Sessiz Yangı</p>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Klasik CRP enfeksiyon ve romatizmada bakılırken, <strong>hs-CRP</strong> damar duvarındaki milimetrik enflamasyonu ve plak yırtılma riskini ölçer.
          </p>

          <div className="space-y-2 text-xs text-slate-700">
            <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200 flex justify-between items-center">
              <span>&lt; 1.0 mg/L:</span>
              <strong className="text-emerald-800">Düşük Kardiyovasküler Risk</strong>
            </div>
            <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 flex justify-between items-center">
              <span>1.0 - 3.0 mg/L:</span>
              <strong className="text-amber-800">Orta Risk</strong>
            </div>
            <div className="p-3 bg-rose-50 rounded-xl border border-rose-200 flex justify-between items-center">
              <span>&gt; 3.0 mg/L:</span>
              <strong className="text-rose-800">Yüksek Vasküler Risk</strong>
            </div>
          </div>
        </div>

        {/* BNP & NT-proBNP */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-cyan-50 text-cyan-700 flex items-center justify-center font-bold">
              <HeartCrack className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900">
                BNP & NT-proBNP (Kalp Yetmezliği)
              </h3>
              <p className="text-xs text-slate-500">Nefes Darlığı Kalpten mi Akciğerden mi?</p>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Kalp odacıkları sıvı yükü veya basınç altında aşırı gerildiğinde miyositlerden BNP salınır.
          </p>

          <div className="space-y-2.5 text-xs text-slate-700">
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
              <strong className="text-slate-900 block font-semibold mb-1">
                Ayırıcı Tanıda Altın Standart:
              </strong>
              Nefes darlığı ile gelen yaşlı bir hastada sorunun KOAH/zatürre mi yoksa kalp yetmezliği mi olduğunu ayırt etmede biyokimyanın en güçlü silahıdır. Normal seviyeler kalp yetmezliğini güvenle dışlar.
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
