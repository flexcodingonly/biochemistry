import React from 'react';
import { LabValueExplorer } from '../LabValueExplorer';
import {
  Activity,
  AlertCircle,
  Apple,
  CheckCircle,
  Droplet,
  FileText,
  HeartPulse,
  Info,
  Scale,
  ShieldAlert,
  TestTubes,
} from 'lucide-react';

export const TabRoutineBiochemistry: React.FC = () => {
  return (
    <div className="space-y-12">
      {/* Header */}
      <section className="space-y-3">
        <span className="px-3 py-1 text-xs font-semibold rounded-full bg-cyan-100 text-cyan-800 border border-cyan-200">
          Metabolik & Organ Panelleri
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          Rutin Biyokimya & Kan Testleri
        </h1>
        <p className="text-slate-600 text-sm sm:text-base max-w-3xl leading-relaxed">
          Check-up veya muayenelerde en sık istenen rutin biyokimya paneli; karaciğer, böbrek, pankreas ve elektrolit dengesinin anlık bir fotoğrafını sunar. Bu paneldeki her bir parametre vücuttaki spesifik bir fizyolojik mekanizmayı aydınlatır.
        </p>
      </section>

      {/* Interactive Value Calculator Widget */}
      <section>
        <LabValueExplorer />
      </section>

      {/* Detailed Organ Panels Breakdown */}
      <section className="space-y-8">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            Temel Organ Sistemleri & Biyokimyasal Göstergeleri
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Test tüpündeki her bir parametre ne anlama gelir?
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Karaciğer Paneli */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
                <Activity className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  Karaciğer Fonksiyon Paneli
                </h3>
                <span className="text-xs text-slate-500">ALT, AST, GGT, ALP, Bilirubin</span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Karaciğer vücudun dev biyokimya fabrikasıdır. İlaçların metabolize edilmesinden protein üretimine kadar yüzlerce görev üstlenir.
            </p>

            <div className="space-y-2.5 text-xs text-slate-700">
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                <strong className="text-slate-900 font-semibold block">ALT (Alanin Aminotransferaz):</strong>
                Karaciğer hücresi hasarına en özgül enzimdir. Yağlanma, viral hepatitler veya toksik ilaçlarda hızla kana sızar.
              </div>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                <strong className="text-slate-900 font-semibold block">AST (Aspartat Aminotransferaz):</strong>
                Karaciğerin yanı sıra kalp ve kaslarda da bulunur. AST/ALT oranı karaciğer hasarının nedenini (örneğin alkol vs yağlanma) aydınlatır.
              </div>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                <strong className="text-slate-900 font-semibold block">GGT ve ALP:</strong>
                Safra yollarındaki tıkanıklık veya safra akış bozukluklarını (kolestaz) gösteren en duyarlı enzimlerdir.
              </div>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                <strong className="text-slate-900 font-semibold block">Total & Direkt Bilirubin:</strong>
                Eritrosit yıkımı sonucu oluşan sarı pigmenttir. Yüksekliği sarılık (ikter), safra taşı veya hemoliz habercisidir.
              </div>
            </div>
          </div>

          {/* Böbrek Paneli */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-cyan-50 text-cyan-600 flex items-center justify-center font-bold">
                <Droplet className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  Böbrek Fonksiyon Paneli
                </h3>
                <span className="text-xs text-slate-500">Kreatinin, Üre, eGFR, Ürik Asit</span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Böbrekler kandan atık maddeleri süzerek su ve elektrolit dengesini korur.
            </p>

            <div className="space-y-2.5 text-xs text-slate-700">
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                <strong className="text-slate-900 font-semibold block">Serum Kreatinin & eGFR:</strong>
                Kas metabolizması atığıdır. Böbrek süzme hızının (eGFR: tahmini glomerüler filtrasyon) hesaplanmasında kullanılır. eGFR &gt; 90 mL/dk normal kabul edilir.
              </div>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                <strong className="text-slate-900 font-semibold block">Üre ve BUN (Kan Üre Azotu):</strong>
                Protein yıkımının son ürünüdür. Böbrek yetmezliğinde yükselir; ancak susuzluk (dehidratasyon) veya aşırı proteinli beslenmede de artabilir.
              </div>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                <strong className="text-slate-900 font-semibold block">Ürik Asit:</strong>
                Pürin metabolizması atığıdır. Kanda yüksek olması gut hastalığına, eklem iltihabına ve böbrek taşlarına zemin hazırlar.
              </div>
            </div>
          </div>

          {/* Şeker & Karbonhidrat Paneli */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center font-bold">
                <HeartPulse className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  Karbonhidrat & Diyabet Paneli
                </h3>
                <span className="text-xs text-slate-500">Açlık Glukozu, HbA1c, İnsülin</span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Kandaki glukoz dengesinin korunması hücresel sağlık için hayati önem taşır.
            </p>

            <div className="space-y-2.5 text-xs text-slate-700">
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                <strong className="text-slate-900 font-semibold block">Açlık Kan Şekeri (70 - 100 mg/dL):</strong>
                100-125 mg/dL arası bozulmuş açlık glukozu (gizli şeker), 126 mg/dL ve üzeri ise diyabet tanısı açısından değerlendirilir.
              </div>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                <strong className="text-slate-900 font-semibold block">HbA1c (%4.0 - %5.6):</strong>
                Günlük iniş-çıkışlardan etkilenmez. Son 3 aylık kan şekeri hafızasıdır. %6.5 ve üzeri diyabet kabul edilir.
              </div>
            </div>
          </div>

          {/* Elektrolitler & Asit-Baz */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
                <Scale className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  Elektrolit & İyon Dengesi
                </h3>
                <span className="text-xs text-slate-500">Sodyum, Potasyum, Klor, Kalsiyum</span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Hücre zarındaki elektriksel voltajı ve kalp ritmini yöneten kritik minerallerdir.
            </p>

            <div className="space-y-2.5 text-xs text-slate-700">
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                <strong className="text-slate-900 font-semibold block">Potasyum (K⁺: 3.5 - 5.1 mEq/L):</strong>
                Kalbin ritim yöneticisidir. Çok az yükselmesi veya düşmesi dahi ölümcül aritmilere yol açabilir; dar referans aralığına sahiptir.
              </div>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                <strong className="text-slate-900 font-semibold block">Sodyum (Na⁺: 135 - 145 mEq/L):</strong>
                Vücudun su dengesini ve tansiyonu belirler. Ani düşüşü kafa karışıklığı ve bayılmaya yol açar.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Preparation Guide Cards */}
      <section className="bg-slate-900 text-white rounded-3xl p-6 sm:p-10 space-y-6">
        <div>
          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-400/30">
            Halk İçin Pratik Rehber
          </span>
          <h3 className="text-2xl font-bold mt-2">
            Kan Tahlili Öncesi 5 Altın Kural
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl">
            Tahlil sonucunuzun yanlış çıkmasını ve gereksiz yere korkmanızı önlemek için numune vermeden önce bu kurallara uyunuz:
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
          <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/10 space-y-2">
            <div className="text-cyan-400 font-bold text-sm flex items-center gap-1.5">
              <span>01.</span>
              <span>8 - 12 Saatlik Açlık</span>
            </div>
            <p className="text-slate-300 leading-relaxed">
              Özellikle glukoz ve lipid (kolesterol/trigliserid) tahlillerinde gece 22:00'dan sonra yemek yemeyi bırakın. 14 saatten uzun aç kalmak da safra ve ketonları etkileyebilir.
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/10 space-y-2">
            <div className="text-cyan-400 font-bold text-sm flex items-center gap-1.5">
              <span>02.</span>
              <span>Su İçmek Serbesttir</span>
            </div>
            <p className="text-slate-300 leading-relaxed">
              Sabah bir bardak sade su içebilirsiniz. Ancak çay, kahve, meyve suyu ve süt enzimleri ve kan şekerini uyaracağı için kesinlikle yasaktır.
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/10 space-y-2">
            <div className="text-cyan-400 font-bold text-sm flex items-center gap-1.5">
              <span>03.</span>
              <span>Ağır Spordan Kaçının</span>
            </div>
            <p className="text-slate-300 leading-relaxed">
              Testten önceki 24 saat içinde yoğun ağırlık kaldırma veya maraton koşusu CK, AST ve Kreatinin düzeylerini sahte bir şekilde yükseltebilir.
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/10 space-y-2">
            <div className="text-cyan-400 font-bold text-sm flex items-center gap-1.5">
              <span>04.</span>
              <span>Sigara & Alkol Tüketmeyin</span>
            </div>
            <p className="text-slate-300 leading-relaxed">
              Sigara dumanındaki karbonmonoksit ve nikotin lökositleri ve glukozu; alkol ise karaciğer enzimleri ile trigliseridleri bozar.
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/10 space-y-2">
            <div className="text-cyan-400 font-bold text-sm flex items-center gap-1.5">
              <span>05.</span>
              <span>Düzenli İlaçları Hekime Danışın</span>
            </div>
            <p className="text-slate-300 leading-relaxed">
              Tansiyon ilacınız genelde sabah az suyla alınabilirken, tiroid ilaçları (Euthyrox, Levotiron) ve şeker ilaçları kan alındıktan sonra içilmelidir.
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/10 space-y-2">
            <div className="text-cyan-400 font-bold text-sm flex items-center gap-1.5">
              <span>06.</span>
              <span>15 Dakika Dinlenin</span>
            </div>
            <p className="text-slate-300 leading-relaxed">
              Merdiven çıkıp telaşla laboratuvara girdiğinizde hemen kan vermeyin. Koltuğa oturup 10-15 dakika soluklanmak tansiyon ve hemokonsantrasyonu dengeler.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
