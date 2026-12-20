import React from 'react';
import {
  AlertOctagon,
  AlertTriangle,
  BatteryCharging,
  Check,
  CheckCircle,
  Clock,
  Dna,
  Heart,
  HelpCircle,
  Pill,
  ShieldAlert,
  Sparkles,
  Sun,
} from 'lucide-react';

export const TabVitaminsMinerals: React.FC = () => {
  return (
    <div className="space-y-12">
      {/* Header */}
      <section className="space-y-3">
        <span className="px-3 py-1 text-xs font-semibold rounded-full bg-cyan-100 text-cyan-800 border border-cyan-200">
          Mikro Besin Öğeleri & Metabolik Sağlık
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          Vitaminler & Mineraller Biyokimyası
        </h1>
        <p className="text-slate-600 text-sm sm:text-base max-w-3xl leading-relaxed">
          Vitamin ve mineraller vücudumuzdaki biyokimyasal reaksiyonların katalizörleridir. Ancak günümüzde kontrolsüz, tahlilsiz ve yüksek doz takviye kullanımı organ toksisitesine varan ciddi sonuçlar doğurmaktadır. İşte tıbbi gerçekler:
        </p>
      </section>

      {/* D Vitamini & Toksisite Özel Alanı */}
      <section className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden p-6 sm:p-10 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-5">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-amber-600 text-xs font-bold uppercase tracking-wider">
              <Sun className="w-4 h-4" />
              <span>Güneş Vitamini & Sekosteroid Hormon</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
              25-Hidroksi Vitamin D [25(OH)D]
            </h2>
            <p className="text-xs sm:text-sm text-slate-500">
              Kanda ölçülen ana depo formudur; kemik, kas ve bağışıklık sisteminin yöneticisidir.
            </p>
          </div>

          <div className="bg-amber-50 text-amber-900 px-4 py-2 rounded-2xl border border-amber-200 text-xs">
            <strong>Kılavuz Özeti:</strong> Evrensel tek bir optimal sınır yoktur (KEMİK sağlığı ≥ 20 ng/mL; klinik hedefler bireyseldir)
          </div>
        </div>

        {/* Visual Level Ladder */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 space-y-1.5">
            <span className="text-[11px] font-bold text-rose-700 uppercase tracking-wider block">
              &lt; 12 - 20 ng/mL
            </span>
            <h4 className="font-bold text-rose-900 text-sm">Eksiklik / Yetersizlik Eşiği</h4>
            <p className="text-xs text-rose-800 leading-relaxed">
              &lt;12 ng/mL ağır eksiklik (osteomalazi/raşitizm riski); &lt;20 ng/mL kemik sağlığı açısından genellikle yetersiz kabul edilen klinik eşiktir.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 space-y-1.5">
            <span className="text-[11px] font-bold text-amber-700 uppercase tracking-wider block">
              20 - 30 ng/mL
            </span>
            <h4 className="font-bold text-amber-900 text-sm">Bağlama Bağlı Bölge</h4>
            <p className="text-xs text-amber-800 leading-relaxed">
              NAM (IOM) sağlıklı genel toplumda ≥20 ng/mL’yi yeterli görürken; osteoporoz veya kırık riskinde hekim &gt;30 ng/mL hedefi seçebilir.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 space-y-1.5">
            <span className="text-[11px] font-bold text-emerald-700 uppercase tracking-wider block">
              30 - 50 ng/mL (Özel Klinik Hedef)
            </span>
            <h4 className="font-bold text-emerald-900 text-sm">Risk Gruplarına Özgü Aralık</h4>
            <p className="text-xs text-emerald-800 leading-relaxed">
              Tüm sağlıklı bireyler için evrensel bir üstünlük kanıtı yoktur; 2024 Endokrin Derneği kılavuzu klinik öyküye göre yorumlama önerir.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-purple-50 border border-purple-200 space-y-1.5">
            <span className="text-[11px] font-bold text-purple-700 uppercase tracking-wider block">
              &gt; 100 - 150 ng/mL
            </span>
            <h4 className="font-bold text-purple-900 text-sm">Toksisite (Hiperkalsemi) Riski</h4>
            <p className="text-xs text-purple-800 leading-relaxed">
              Gereksiz yüksek doz takviye sonrası kalsiyum yükselmesine, böbrek taşlarına ve damar/böbrek kalsifikasyonuna yol açabilir.
            </p>
          </div>
        </div>

        {/* Doctor's Warning on D Vitamin Ampoules */}
        <div className="p-4 sm:p-5 rounded-2xl bg-slate-900 text-white flex items-start gap-4 text-xs sm:text-sm">
          <AlertOctagon className="w-6 h-6 text-amber-400 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <strong className="text-amber-300 font-bold block">
              Klinik Biyokimya Notu — Yüksek Doz D Vitamini Kullanımı:
            </strong>
            <p className="text-slate-300 leading-relaxed">
              D vitamini yağda çözünen bir hormonel ön maddedir; kontrolsüz yüksek doz ampuller idrarla hemen atılmaz ve kanda kalsiyumu yükseltebilir. Laboratuvar referans aralığı kullanılan LC-MS/MS veya immünoassay yöntemine göre değişir; takviye kararı klinik belirtilerle birlikte hekimce verilmelidir.
            </p>
          </div>
        </div>
      </section>

      {/* Vitamin B12, Demir Paneli & Mineraller */}
      <section className="grid lg:grid-cols-2 gap-8">
        {/* Vitamin B12 & Folik Asit */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-5">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-cyan-50 text-cyan-700 flex items-center justify-center font-bold">
              <Dna className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-900">
                Vitamin B12 & Folik Asit
              </h3>
              <p className="text-xs text-slate-500">DNA Sentezi, Eritrosit Üretimi, Miyelin Kılıfı</p>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Sinir hücrelerinin etrafındaki yalıtım tabakasını (miyelin) ve kemik iliğinde kırmızı kan hücrelerinin bölünmesini sağlar.
          </p>

          <div className="space-y-3 text-xs text-slate-700">
            <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200 space-y-1">
              <div className="flex items-center justify-between font-bold text-slate-900">
                <span>Serum B12 (Örnek Laboratuvar Referansı)</span>
                <span className="font-mono text-cyan-700">~200 - 900 pg/mL</span>
              </div>
              <p className="text-slate-600 leading-relaxed">
                Laboratuvar referans sınırları ile klinik karar sınırları farklıdır. Referansın alt kesiminde (ör. 180–350 pg/mL aralığında) nörolojik bulgular varsa tek başına serum B12 yerine Homosistein, MMA veya Holotranskobalamin değerlendirilebilir; evrensel tek bir &quot;optimal&quot; sınır tanımlanmamıştır.
              </p>
            </div>

            <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200 space-y-1">
              <strong className="text-slate-900 font-bold block">Homosistein & Metilmalonik Asit (MMA):</strong>
              <p className="text-slate-600 leading-relaxed">
                Kandaki B12 normal görünse bile doku düzeyinde eksiklik olup olmadığını gösteren metabolitlerdir. B12 yetersizliğinde Homosistein yükselerek damar sertliği riskini artırır.
              </p>
            </div>

            <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200 space-y-1">
              <strong className="text-slate-900 font-bold block">Kimler Özellikle Baktırmalı?</strong>
              <p className="text-slate-600 leading-relaxed">
                Vegan ve vejetaryenler, uzun süredir mide koruyucu (PPI) veya şeker ilacı (Metformin) kullananlar, mide küçültme ameliyatı geçirenler.
              </p>
            </div>
          </div>
        </div>

        {/* Demir Paneli & Ferritin */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-5">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-700 flex items-center justify-center font-bold">
              <Heart className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-900">
                Demir Paneli & Ferritin
              </h3>
              <p className="text-xs text-slate-500">Serum Demiri, TDBK, Transferrin Doyumu, Ferritin</p>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Demir, kanımızdaki hemoglobinin merkezinde yer alarak tüm organlarımıza oksijen taşır. Tek bir serum demiri testi asla yeterli değildir.
          </p>

          <div className="space-y-3 text-xs text-slate-700">
            <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200 space-y-1">
              <strong className="text-slate-900 font-bold block">Gizli Demir Eksikliği Nedir?</strong>
              <p className="text-slate-600 leading-relaxed">
                Vücut demir kaybetmeye başladığında önce <strong>Ferritin (demir deposu)</strong> boşalır. Kan sayımındaki hemoglobin (Hb) henüz normal kalabilir. Bu evreye 'gizli demir eksikliği' denir ve saç dökülmesi, halsizlik, tırnak kırılması yapar.
              </p>
            </div>

            <div className="p-3.5 bg-rose-50/70 rounded-2xl border border-rose-200 space-y-1">
              <strong className="text-rose-950 font-bold block">
                Ferritin Neden Bazen Sahte Olarak Yüksek Çıkar?
              </strong>
              <p className="text-rose-900 leading-relaxed">
                Ferritin aynı zamanda bir <strong>Akut Faz Reaktanıdır</strong>. Yani vücutta bir grip, diş apsesi, COVID-19, romatizmal alevlenme veya iltihap varsa, demir depolarınız boş olsa bile ferritin 200-300 ng/mL'ye fırlayabilir. Hekiminiz CRP ile birlikte değerlendirir.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Magnezyum Gerçeği */}
      <section className="bg-gradient-to-r from-teal-50 via-white to-cyan-50 rounded-3xl p-6 sm:p-10 border border-teal-200">
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-100 text-teal-800 text-xs font-semibold">
            <BatteryCharging className="w-3.5 h-3.5" />
            <span>Klinik Biyokimya İpucu</span>
          </div>
          <h3 className="text-2xl font-bold text-slate-900">
            Magnezyum Tahlilim Normal Çıktı Ama Kramplarım Var, Neden?
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Vücuttaki toplam magnezyumun <strong>sadece %1’i kanda (serumda)</strong> dolaşır; geri kalan %99’u kemiklerde ve hücrelerin içindedir. Vücut hayatta kalabilmek için kan magnezyumunu kemiklerden çekerek daima normal sınırlarda (1.7 - 2.4 mg/dL) tutmaya çalışır. Dolayısıyla serum magnezyumunuzun normal çıkması, hücrelerinizin magnezyum eksikliği çekmediğini tek başına kanıtlamaz.
          </p>
          <div className="pt-1 flex items-center gap-2 text-xs font-semibold text-teal-800">
            <Check className="w-4 h-4 text-teal-600" />
            <span>Gerektiğinde Eritrosit İçi Magnezyum (RBC-Mg) ölçümü daha derin fikir verir.</span>
          </div>
        </div>
      </section>
    </div>
  );
};
