import React from 'react';
import { LabValueExplorer } from '../LabValueExplorer';
import {
  Activity,
  AlertCircle,
  Award,
  CheckCircle,
  Clock,
  Droplet,
  FileText,
  HeartPulse,
  Info,
  Microscope,
  Scale,
  ShieldAlert,
  ShieldCheck,
  Stethoscope,
  TestTubes,
} from 'lucide-react';

export const TabBasicBiochemPanel: React.FC = () => {
  return (
    <div className="space-y-8">
      {/* Hero Header */}
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-blue-950 text-white rounded-3xl p-6 sm:p-10 shadow-xl border border-slate-800 relative overflow-hidden">
        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-400/30 text-xs font-semibold">
            <TestTubes className="w-3.5 h-3.5" />
            <span>Rutin Check-up & Organ Fonksiyon Paneli</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Temel Biyokimya Paneli: <span className="text-cyan-400">Şeker, Böbrek ve Karaciğer</span>
          </h1>

          <p className="text-slate-300 text-xs sm:text-sm sm:leading-relaxed">
            Hastanelerde rutin muayenelerde en sık istenen temel biyokimya paneli; vücudun kimyasal fabrikası karaciğeri, ana filtreleme ünitesi böbrekleri ve hücresel yakıt dengesini (glukoz) anlık olarak fotoğraflar.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-6 text-xs text-slate-300">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-cyan-400" />
              <span>8-12 Saat Açlık Şartı</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-cyan-400" />
              <span>Dr. Behçet Kemal Sönmez Klinik Değerlendirmesi</span>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Value Calculator Widget */}
      <section>
        <LabValueExplorer />
      </section>

      {/* 3 Core Systems: Glucose, Kidney, Liver */}
      <section className="space-y-6">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
            Temel Organ Sistemleri & Biyokimyasal Göstergeleri
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Tahlil kağıdınızdaki kısaltmalar gerçekte ne anlama gelir?
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {/* 1. Kan Şekeri (Glukoz) */}
          <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs hover:border-cyan-200 hover:shadow-md transition-all space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-cyan-50 text-cyan-600 flex items-center justify-center font-bold">
                <Droplet className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">Açlık Kan Şekeri</h3>
                <span className="text-[11px] font-mono text-cyan-600 font-semibold">Glukoz (70 - 100 mg/dL)</span>
              </div>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              Beyin ve kasların temel yakıtıdır. 8-12 saatlik gece açlığından sonra ölçülür.
            </p>

            <div className="space-y-2 text-xs">
              <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-100">
                <span className="font-bold text-slate-900 block text-[11px]">100 - 125 mg/dL:</span>
                <span className="text-slate-600 text-[11px]">Bozulmuş Açlık Glukozu (Gizli Şeker).</span>
              </div>
              <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-100">
                <span className="font-bold text-slate-900 block text-[11px]">≥ 126 mg/dL:</span>
                <span className="text-slate-600 text-[11px]">Tekrar eden testlerde diyabet göstergesi.</span>
              </div>
            </div>
          </div>

          {/* 2. Böbrek Paneli */}
          <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs hover:border-cyan-200 hover:shadow-md transition-all space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
                <Scale className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">Böbrek Fonksiyonları</h3>
                <span className="text-[11px] font-mono text-blue-600 font-semibold">Kreatinin, Üre, eGFR</span>
              </div>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              Böbrekler günde yaklaşık 180 litre kanı filtreler ve metabolik atıkları temizler.
            </p>

            <div className="space-y-2 text-xs">
              <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-100">
                <span className="font-bold text-slate-900 block text-[11px]">Kreatinin (0.6 - 1.2 mg/dL):</span>
                <span className="text-slate-600 text-[11px]">Kas atığıdır; böbrek süzme kapasitesinin en duyarlı göstergesidir.</span>
              </div>
              <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-100">
                <span className="font-bold text-slate-900 block text-[11px]">eGFR (&gt; 90 mL/dk):</span>
                <span className="text-slate-600 text-[11px]">Böbrek süzme hızının gerçek yüzdelik kapasitesidir.</span>
              </div>
            </div>
          </div>

          {/* 3. Karaciğer Paneli */}
          <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs hover:border-cyan-200 hover:shadow-md transition-all space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
                <Activity className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">Karaciğer Enzimleri</h3>
                <span className="text-[11px] font-mono text-amber-600 font-semibold">ALT, AST, GGT, ALP</span>
              </div>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              Karaciğer hücresi hasarında enzimler kana sızarak hekime doğrudan sinyal verir.
            </p>

            <div className="space-y-2 text-xs">
              <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-100">
                <span className="font-bold text-slate-900 block text-[11px]">ALT (&lt; 35-45 U/L):</span>
                <span className="text-slate-600 text-[11px]">Karaciğere en özgül enzimdir. Yağlanma ve hepatitte yükselir.</span>
              </div>
              <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-100">
                <span className="font-bold text-slate-900 block text-[11px]">GGT ve ALP:</span>
                <span className="text-slate-600 text-[11px]">Safra yolları tıkanıklığı ve alkol kullanımında duyarlıdır.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Simplified Golden Rules for Blood Tests */}
      <section className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 space-y-4">
        <div>
          <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-400/30">
            Halk İçin Pratik Rehber
          </span>
          <h3 className="text-xl font-bold mt-2">
            Kan Tahlili Öncesi Altın Kurallar
          </h3>
          <p className="text-xs text-slate-300 mt-0.5">
            Test sonucunuzun hatalı çıkmasını önlemek için numune vermeden önce dikkat edilmesi gerekenler:
          </p>
        </div>

        <div className="grid sm:grid-cols-3 gap-3 text-xs">
          <div className="bg-white/10 p-3.5 rounded-2xl border border-white/10 space-y-1">
            <span className="text-cyan-400 font-bold block text-sm">8-12 Saat Açlık</span>
            <p className="text-slate-300 text-[11px] leading-relaxed">
              Gece 22:00'dan sonra bir şey yemeyin. Sabah sadece sade su serbesttir; çay, kahve ve sigara değerleri bozar.
            </p>
          </div>

          <div className="bg-white/10 p-3.5 rounded-2xl border border-white/10 space-y-1">
            <span className="text-cyan-400 font-bold block text-sm">Ağır Egzersiz Yapmayın</span>
            <p className="text-slate-300 text-[11px] leading-relaxed">
              Tahlilden önceki 24 saatte ağır spor yapmak kas enzimleri olan AST ve Kreatinin değerlerini sahte yükseltebilir.
            </p>
          </div>

          <div className="bg-white/10 p-3.5 rounded-2xl border border-white/10 space-y-1">
            <span className="text-cyan-400 font-bold block text-sm">15 Dakika Dinlenin</span>
            <p className="text-slate-300 text-[11px] leading-relaxed">
              Laboratuvara varınca soluklanın. Heyecan veya merdiven tırmanma tansiyon ve kan yoğunluğunu geçici artırabilir.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
