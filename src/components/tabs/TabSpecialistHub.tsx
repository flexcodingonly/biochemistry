import React, { useMemo, useState } from 'react';
import {
  Activity,
  ArrowRight,
  Award,
  Beaker,
  Calculator,
  ClipboardCheck,
  Cpu,
  Droplets,
  Microscope,
  Pill,
  ShieldCheck,
  Sliders,
} from 'lucide-react';
import { ActiveTab } from '../../types';
import { buildTabUrl } from '../../utils/seo';
import { ModuleGovernancePanel } from '../ModuleFrame';

interface Props {
  onNavigate: (tab: ActiveTab) => void;
  onOpenTest: (testId: string) => void;
}

interface SpecialistCaseCheck {
  id: string;
  domain: 'Pre-Analitik' | 'Kalite / Sigma' | 'Klinik Biyokimya' | 'TDM & Nefroloji';
  title: string;
  scenario: string;
  verificationProtocol: string;
  targetTab: ActiveTab;
  targetLabel: string;
  relatedTestId?: string;
}

const SPECIALIST_PROTOCOLS: SpecialistCaseCheck[] = [
  {
    id: 'pseudohyperkalemia',
    domain: 'Pre-Analitik',
    title: 'Asemptomatik Hiperkalemi ve Psödohiperkalemi Ayrımı',
    scenario: 'EKG bulgusu yokken K+ > 5.8 mmol/L ölçüldüğünde in-vitro hemoliz, trombositoz (>500.000), lökositoz veya uzun turnike kuşkusu.',
    verificationProtocol:
      '1) H-indeksini kontrol et; 2) Tüpte bekleme/soğuk maruziyeti sorgula; 3) Gerekirse oda sıcaklığında hızlı işlenen lityum-heparinli plazma veya kan gazı ile doğrula.',
    targetTab: 'interferans-atlasi',
    targetLabel: 'İnterferans Atlasında Aç',
    relatedTestId: 'potasyum',
  },
  {
    id: 'biotin-immunoassay',
    domain: 'Pre-Analitik',
    title: 'Biyotin Bağımlı İmmünoassay Sapması',
    scenario: 'Klinik tirotoksikoz olmaksızın baskılanmış TSH + yüksek sT4/sT3 veya uyumsuz Troponin I paterni.',
    verificationProtocol:
      '1) Yüksek doz biyotin (saç/tırnak takviyesi veya multipl skleroz protokolü) sorgula; 2) Reaktif prospektüsündeki biyotin eşiği ile kıyasla; 3) Uygun arınma penceresi sonrası tekrar veya biyotin-dirençli platformda doğrula.',
    targetTab: 'interferans-atlasi',
    targetLabel: 'Biyotin Kaydını İncele',
    relatedTestId: 'tsh',
  },
  {
    id: 'figge-gap',
    domain: 'Klinik Biyokimya',
    title: 'Hipoalbüminemide Gizlenen Yüksek Anyon Açıklı Asidoz',
    scenario: 'Yoğun bakım veya nefrotik sendromlu hastada albümin 2.1 g/dL iken ham Anyon Açığı 11 mEq/L görünüyor.',
    verificationProtocol:
      'Figge düzeltmesi [AG + 2.5 × (4.4 − Albümin)] uygulandığında düzeltilmiş anyon açığı 16.75 mEq/L çıkar; laktat ve keton eşzamanlı araştırılmalıdır.',
    targetTab: 'hesaplayicilar',
    targetLabel: 'Anyon Açığı Hesaplayıcıya Git',
    relatedTestId: 'bikarbonat',
  },
  {
    id: 'sigma-iqcp',
    domain: 'Kalite / Sigma',
    title: 'Düşük Sigma Analitte Westgard Kural Sıkılaştırması',
    scenario: 'İç kalite kontrolde 1:2s uyarısı sıklaşıyor ve analit Sigma değeri 3–4 bandına geriliyor.',
    verificationProtocol:
      'EFLM / CLIA TEa sınırına göre Bias% ve CV% bileşenlerini ayır; çoklu kural (1:3s/2:2s/R:4s/4:1s/10:x) kombinasyonuna ve kalibrasyon lot stabilitesi denetimine geç.',
    targetTab: 'perde-arkasi',
    targetLabel: 'QC Stüdyosunda Test Et',
  },
  {
    id: 'kdigo-crcys',
    domain: 'TDM & Nefroloji',
    title: 'Uç Kas Kütlesinde eGFRCr vs eGFRCr-Cys Uyumsuzluğu',
    scenario: 'Sarkopenik veya ağır kas kütleli bireyde tek başına kreatinin tabanlı eGFR klinik tabloyla örtüşmüyor.',
    verificationProtocol:
      'KDIGO 2024 gereği Sistatin C ekleyerek 2021 kombine CKD-EPI Cr-CysC denklemiyle evre doğrulaması yap ve uACR ile birlikte yorumla.',
    targetTab: 'hesaplayicilar',
    targetLabel: '2021 Cr-Cys Hesaplayıcıya Git',
    relatedTestId: 'sistatin-c',
  },
  {
    id: 'tacrolimus-hematocrit',
    domain: 'TDM & Nefroloji',
    title: 'Takrolimus C0 Yorumunda Düşük Hematokrit Etkisi',
    scenario: 'Nakil hastasında anemi derinleştiğinde tam kan takrolimus vadi düzeyi hedeflenen sınırın altına inmiş görünüyor.',
    verificationProtocol:
      'Takrolimus %80–90 eritrosit içi bağlı olduğundan düşük Hct toplam tam kan değerini azaltabilir; nakil protokolü ve yöntem tutarlılığı (LC-MS/MS vs IA) ile birlikte değerlendir.',
    targetTab: 'ilac-duzeyi',
    targetLabel: 'TDM Modülünde İncele',
  },
];

export const TabSpecialistHub: React.FC<Props> = ({ onNavigate, onOpenTest }) => {
  const [selectedDomain, setSelectedDomain] = useState<string>('all');

  const domains = useMemo(
    () => ['all', 'Pre-Analitik', 'Kalite / Sigma', 'Klinik Biyokimya', 'TDM & Nefroloji'],
    []
  );

  const visibleProtocols = useMemo(
    () =>
      selectedDomain === 'all'
        ? SPECIALIST_PROTOCOLS
        : SPECIALIST_PROTOCOLS.filter((p) => p.domain === selectedDomain),
    [selectedDomain]
  );

  const jump = (tab: ActiveTab) => {
    onNavigate(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="space-y-10">
      {/* LUXURY EXECUTIVE HEADER */}
      <section className="luxury-hub-surface text-white rounded-3xl p-7 sm:p-11 relative overflow-hidden">
        <div className="relative z-10 max-w-4xl space-y-5">
          <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-[#e7cf9b]">
            <span>Klinik Biyokimya Uzmanları &amp; Hekimler İçin</span>
            <span aria-hidden="true">·</span>
            <span>Analitik Yönetişim ve Karar Destek Merkezi</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-balance leading-[1.12]">
            Klinik Biyokimya{' '}
            <span className="luxury-accent-text">Uzman Hub’ı</span>
          </h1>

          <p className="text-slate-300 text-xs sm:text-base leading-relaxed max-w-3xl">
            Laboratuvar onay süreçleri, istatistiksel kalite kontrol (Westgard &amp; Sigma), analitik
            interferanslar, biyolojik varyasyon (RCV), terapötik ilaç izlemi ve referans aralığı
            standardizasyonu için tek merkezden erişilebilen klinik yönetim masası.
          </p>

          {/* Architectural Summary Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 text-xs">
            {[
              { metric: '17', label: 'İnterferans & HIL Senaryosu' },
              { metric: '6 Kural', label: 'Çok Seviyeli Westgard + Sigma' },
              { metric: '8 Araç', label: 'Deterministik Klinik Hesaplayıcı' },
              { metric: '10 Akış', label: 'Tarama · Tanı · İzlem Yolu' },
            ].map((item) => (
              <div
                key={item.label}
                className="p-3.5 rounded-2xl bg-white/[0.04] border border-[#d4af6a]/25"
              >
                <div className="text-lg sm:text-xl font-extrabold font-mono text-[#f1d89f]">
                  {item.metric}
                </div>
                <div className="text-[11px] text-slate-300 mt-0.5">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PILLAR 01: ANALİTİK KALİTE, IQC VE İNTERFERANS YÖNETİMİ */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-slate-200 pb-3">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-sky-800">
              01. Analitik Kalite Güvencesi ve Numune Bütünlüğü
            </span>
            <h2 className="text-2xl font-extrabold text-slate-900 mt-0.5">
              İç Kalite Kontrol (IQC), Sigma Metriği ve HIL İnterferans Analizi
            </h2>
          </div>
          <span className="text-xs text-slate-500">ISO 15189 · CLSI C24 · CLSI GP47</span>
        </div>

        <div className="grid md:grid-cols-2 gap-6 text-white">
          <a
            href={buildTabUrl('perde-arkasi')}
            onClick={(e) => {
              e.preventDefault();
              jump('perde-arkasi');
            }}
            className="luxury-card rounded-3xl p-6 sm:p-7 flex flex-col justify-between space-y-5 group"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#e7cf9b]">Modül 02 · Kalite Stüdyosu</span>
                <Cpu className="w-5 h-5 text-cyan-300" />
              </div>
              <h3 className="text-xl font-bold text-white">
                Çok Seviyeli Levey–Jennings, Westgard &amp; Ölçüm Belirsizliği
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                1–3 seviyeli IQC grafikleri üzerinde 1:2s uyarı ile 1:3s/2:2s/R:4s/4:1s/10:x ret
                kurallarını simüle edin; CSV içe/dışa aktarım yapın, CLIA/EFLM/RiliBÄK TEa sınırlarına
                göre Sigma metriği ve k=2 ölçüm belirsizliği hesaplayın.
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs font-bold text-[#f1d89f]">
              <span>QC Stüdyosunu Aç</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </a>

          <a
            href={buildTabUrl('interferans-atlasi')}
            onClick={(e) => {
              e.preventDefault();
              jump('interferans-atlasi');
            }}
            className="luxury-card rounded-3xl p-6 sm:p-7 flex flex-col justify-between space-y-5 group"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#e7cf9b]">Modül 01 · Pre-Analitik Güvenlik</span>
                <Droplets className="w-5 h-5 text-rose-300" />
              </div>
              <h3 className="text-xl font-bold text-white">
                HIL İnterferans Atlası: Hemoliz, İkter, Lipemi, Biyotin &amp; EDTA Bulaşı
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                17 kritik interferansı fizyolojik vs. analitik sapma ayrımı, optik serum görseli,
                etkilenen test yönü (yalancı artış/azalış) ve doğrulama stratejisiyle hızla sorgulayın.
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs font-bold text-[#f1d89f]">
              <span>İnterferans Atlasını Aç</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </a>
        </div>
      </section>

      {/* PILLAR 02: BİYOLOJİK VARYASYON & REFERANS STANDARDİZASYONU */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-slate-200 pb-3">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-sky-800">
              02. Seri Yorumlama ve Metodoloji Karşılaştırması
            </span>
            <h2 className="text-2xl font-extrabold text-slate-900 mt-0.5">
              Biyolojik Varyasyon (RCV), Yöntem Farkları ve Referans Limitleri
            </h2>
          </div>
          <span className="text-xs text-slate-500">EFLM BV · CLSI EP28</span>
        </div>

        <div className="grid md:grid-cols-2 gap-6 text-white">
          <a
            href={buildTabUrl('neden-degisti')}
            onClick={(e) => {
              e.preventDefault();
              jump('neden-degisti');
            }}
            className="luxury-card rounded-3xl p-6 sm:p-7 flex flex-col justify-between space-y-5 group"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#e7cf9b]">Modül 03 · Seri Sonuç Analizi</span>
                <Sliders className="w-5 h-5 text-emerald-300" />
              </div>
              <h3 className="text-xl font-bold text-white">
                EFLM Tabanlı Simetrik &amp; Log-Normal RCV Gezgini
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Önceki ve güncel ölçüm arasındaki yüzdesel farkın birey-içi biyolojik varyasyon (CVi) ve
                analitik kesinlik (CVa) sınırlarını aşıp aşmadığını %90/%95/%99 güven aralığında görün.
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs font-bold text-[#f1d89f]">
              <span>RCV Gezgini’ni Aç</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </a>

          <a
            href={buildTabUrl('referans-lab')}
            onClick={(e) => {
              e.preventDefault();
              jump('referans-lab');
            }}
            className="luxury-card rounded-3xl p-6 sm:p-7 flex flex-col justify-between space-y-5 group"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#e7cf9b]">Modül 07 · CLSI EP28 Laboratuvarı</span>
                <Beaker className="w-5 h-5 text-cyan-300" />
              </div>
              <h3 className="text-xl font-bold text-white">
                Referans Aralığı, Klinik Karar Limiti &amp; Yöntem Kıyaslama
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Yaş, cinsiyet ve gebelik bölmelerini kıyaslayın; popülasyon referansını ADA/KDIGO/WHO
                karar limitlerinden ve kritik değerlerden görsel olarak ayırın.
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs font-bold text-[#f1d89f]">
              <span>Referans Lab’ı Aç</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </a>
        </div>
      </section>

      {/* PILLAR 03: KLİNİK HESAPLAYICILAR, TDM VE AKIŞ YOLLARI */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-slate-200 pb-3">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-sky-800">
              03. Klinik Biyokimya Araç Seti
            </span>
            <h2 className="text-2xl font-extrabold text-slate-900 mt-0.5">
              Hesaplayıcılar, Terapötik İlaç İzlemi (TDM) ve Test Seçim Algoritmaları
            </h2>
          </div>
          <span className="text-xs text-slate-500">KDIGO 2024 · IATDMCT · ADA 2025</span>
        </div>

        <div className="grid md:grid-cols-3 gap-5 text-white">
          <a
            href={buildTabUrl('hesaplayicilar')}
            onClick={(e) => {
              e.preventDefault();
              jump('hesaplayicilar');
            }}
            className="luxury-card rounded-3xl p-6 flex flex-col justify-between space-y-4 group"
          >
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold text-[#e7cf9b]">Modül 04</span>
                <Calculator className="w-5 h-5 text-sky-300" />
              </div>
              <h3 className="text-lg font-bold text-white">Klinik Hesaplayıcılar (8 Araç)</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Payne Ca, Figge Anyon Açığı, Serum Osmolalitesi, 2021 CKD-EPI Cr &amp; Cr-CysC, TSAT,
                Non-HDL ve HOMA-IR.
              </p>
            </div>
            <span className="text-xs font-bold text-[#f1d89f] inline-flex items-center gap-1.5">
              Hesaplayıcıları Aç <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </span>
          </a>

          <a
            href={buildTabUrl('ilac-duzeyi')}
            onClick={(e) => {
              e.preventDefault();
              jump('ilac-duzeyi');
            }}
            className="luxury-card rounded-3xl p-6 flex flex-col justify-between space-y-4 group"
          >
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold text-[#e7cf9b]">Modül 05</span>
                <Pill className="w-5 h-5 text-indigo-300" />
              </div>
              <h3 className="text-lg font-bold text-white">Terapötik İlaç Düzeyi (TDM)</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Lityum, Valproat, Digoksin (6 saat kuralı) ve Takrolimus (EDTA tam kan) için vadi penceresi ve SI çevirici.
              </p>
            </div>
            <span className="text-xs font-bold text-[#f1d89f] inline-flex items-center gap-1.5">
              TDM Rehberini Aç <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </span>
          </a>

          <a
            href={buildTabUrl('test-secimi')}
            onClick={(e) => {
              e.preventDefault();
              jump('test-secimi');
            }}
            className="luxury-card rounded-3xl p-6 flex flex-col justify-between space-y-4 group"
          >
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold text-[#e7cf9b]">Modül 06</span>
                <ClipboardCheck className="w-5 h-5 text-emerald-300" />
              </div>
              <h3 className="text-lg font-bold text-white">Klinik Test Seçim Rehberi</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                10 tanısal senaryoda ilk basamak tarama, doğrulama testleri ve kırmızı bayraklar.
              </p>
            </div>
            <span className="text-xs font-bold text-[#f1d89f] inline-flex items-center gap-1.5">
              Akışları İncele <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </span>
          </a>
        </div>
      </section>

      {/* PILLAR 04: HIZLI KONSÜLTASYON & KARAR DOĞRULAMA MATRİSİ */}
      <section className="lab-card rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-200/80 pb-4">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-sky-800">
              04. Uzman Onay Masası · Hızlı Kontrol Protokolleri
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-0.5">
              Sık Karşılaşılan Konsültasyon ve Doğrulama Senaryoları
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5 p-1 bg-slate-100 rounded-xl">
            {domains.map((dom) => (
              <button
                key={dom}
                type="button"
                onClick={() => setSelectedDomain(dom)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                  selectedDomain === dom
                    ? 'bg-slate-900 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {dom === 'all' ? 'Tümü (6)' : dom}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4 text-xs">
          {visibleProtocols.map((item) => (
            <article
              key={item.id}
              className="p-5 rounded-2xl bg-slate-50/90 border border-slate-200 flex flex-col justify-between space-y-3"
            >
              <div className="space-y-2">
                <div className="text-[11px] font-semibold text-sky-800">
                  {item.domain}
                </div>
                <h3 className="text-base font-extrabold text-slate-900">{item.title}</h3>
                <p className="text-slate-600 leading-relaxed">
                  <strong>Klinik Tablo:</strong> {item.scenario}
                </p>
                <p className="text-slate-800 leading-relaxed bg-white p-3 rounded-xl border border-slate-200">
                  <strong>Uzman Doğrulama Adımı:</strong> {item.verificationProtocol}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-200/70">
                <button
                  type="button"
                  onClick={() => jump(item.targetTab)}
                  className="font-bold text-sky-800 hover:text-cyan-700 inline-flex items-center gap-1"
                >
                  <span>{item.targetLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                {item.relatedTestId && (
                  <button
                    type="button"
                    onClick={() => onOpenTest(item.relatedTestId!)}
                    className="font-semibold text-slate-600 hover:text-slate-900 inline-flex items-center gap-1"
                  >
                    <Microscope className="w-3.5 h-3.5" />
                    <span>İlgili Tahlil Kartı</span>
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Also link to the 86-Test Catalog & Panel Logic cleanly */}
      <section className="grid sm:grid-cols-2 gap-4 text-xs">
        <a
          href={buildTabUrl('tahlil-rehberi')}
          onClick={(e) => {
            e.preventDefault();
            jump('tahlil-rehberi');
          }}
          className="lab-card rounded-2xl p-5 flex items-center justify-between gap-4 group"
        >
          <div className="space-y-1">
            <div className="font-extrabold text-sm text-slate-900">
              86 Testlik Klinik Biyokimya Veritabanı
            </div>
            <p className="text-slate-600">
              Pre-analitik koşullar, interferans faktörleri ve tüm klinik parametre detayları.
            </p>
          </div>
          <ArrowRight className="w-5 h-5 text-cyan-700 shrink-0 group-hover:translate-x-1 transition-transform" />
        </a>

        <a
          href={buildTabUrl('panel-mantigi')}
          onClick={(e) => {
            e.preventDefault();
            jump('panel-mantigi');
          }}
          className="lab-card rounded-2xl p-5 flex items-center justify-between gap-4 group"
        >
          <div className="space-y-1">
            <div className="font-extrabold text-sm text-slate-900">
              Biyokimya Panel Mantığı &amp; Tümör Belirteçleri
            </div>
            <p className="text-slate-600">
              Birlikte yorumlama matrisleri, oranlar ve klinik özgüllük sınırları.
            </p>
          </div>
          <ArrowRight className="w-5 h-5 text-cyan-700 shrink-0 group-hover:translate-x-1 transition-transform" />
        </a>
      </section>

      <ModuleGovernancePanel
        scientificBasis="Klinik biyokimya uzmanlarının pre-analitik kalite güvencesi, IQC/Westgard, RCV seri değerlendirmesi, TDM ve klinik karar destek süreçlerini tek çatı altında toplamak üzere hazırlanmış uzman portalı."
        assumptions={[
          'Alt araçlardaki tüm hesaplamalar tarayıcıda deterministik olarak çalışır; hasta kimlik veya klinik verisi dış sunucuya aktarılmaz.',
          'Gösterilen örnek klinik protokoller ulusal ve uluslararası rehberlerin genel özetidir.',
        ]}
        limitations={[
          'Kurumsal panik değer eşikleri, analizör interferans kesim noktaları ve nakil TDM hedefleri her laboratuvarın kendi onaylı SOP belgelerine göre uygulanmalıdır.',
        ]}
        referenceIds={['iso-15189', 'clsi-c24', 'eflm-bv', 'adlm-interferences', 'iatdmct-tdm', 'kdigo-ckd-2024']}
        reviewedAt="2026-12-20"
      />
    </div>
  );
};
