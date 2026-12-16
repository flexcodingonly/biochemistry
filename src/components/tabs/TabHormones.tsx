import React from 'react';
import {
  Activity,
  AlertTriangle,
  Brain,
  CheckCircle,
  Clock,
  Flame,
  HelpCircle,
  Moon,
  Sparkles,
  Sun,
  Zap,
} from 'lucide-react';

export const TabHormones: React.FC = () => {
  return (
    <div className="space-y-12">
      {/* Header */}
      <section className="space-y-3">
        <span className="px-3 py-1 text-xs font-semibold rounded-full bg-cyan-100 text-cyan-800 border border-cyan-200">
          Endokrinoloji & Kimyasal İletişim
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          Hormonlar & Endokrinoloji Biyokimyası
        </h1>
        <p className="text-slate-600 text-sm sm:text-base max-w-3xl leading-relaxed">
          Hormonlar vücudumuzun mikroskobik postacılarıdır. Pikogram (trilyonda bir gram) veya nanogram seviyelerinde kanda dolaşmalarına rağmen metabolizmamızı, enerjimizi, ruh halimizi, uykumuzu ve üreme yeteneğimizi yönetirler.
        </p>
      </section>

      {/* Sirkadiyen Ritim & Zamanlama Uyarısı */}
      <section className="bg-gradient-to-r from-amber-500/10 via-orange-500/10 to-amber-500/10 border border-amber-200 p-6 rounded-3xl">
        <div className="flex flex-col sm:flex-row items-start gap-4">
          <div className="w-12 h-12 rounded-2xl bg-amber-500 text-white flex items-center justify-center shrink-0 shadow-md">
            <Sun className="w-6 h-6" />
          </div>
          <div className="space-y-2">
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <span>Hormon Testlerinde Saat & Zamanlama Neden Hayatidir?</span>
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Pek çok hormon sabit bir seviyede kalmaz; 24 saatlik biyolojik saatimizle (<strong>sirkadiyen ritim</strong>) dalgalanır. Örneğin böbreküstü bezinden salınan <strong>Kortizol</strong>, sabah saat 08:00-09:00 arasında zirve yapar; gece yarısı ise en alt seviyeye iner. Bu nedenle hormon testlerinin neredeyse tamamı sabah erken saatte, iyi uyunmuş ve sakin bir ortamda verilmelidir.
            </p>
          </div>
        </div>
      </section>

      {/* Main Hormone Systems */}
      <section className="grid lg:grid-cols-2 gap-8">
        {/* Tiroid Bezi */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-5">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-cyan-50 text-cyan-700 flex items-center justify-center font-bold">
              <Zap className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-900">
                Tiroid Fonksiyon Paneli
              </h3>
              <p className="text-xs text-slate-500">TSH, Serbest T3, Serbest T4, Anti-TPO</p>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Boğazımızda kelebek şeklinde oturan tiroid bezi, vücudun termostatı ve hız kadranıdır. Hipofiz bezinin ürettiği TSH, tiroidi denetler.
          </p>

          <div className="space-y-3 text-xs text-slate-700">
            <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200 space-y-1">
              <div className="flex items-center justify-between font-bold text-slate-900">
                <span>TSH (Tiroid Uyarıcı Hormon)</span>
                <span className="font-mono text-cyan-700">0.4 - 4.2 µIU/mL</span>
              </div>
              <p className="text-slate-600 leading-relaxed">
                Tiroid bezi az çalıştığında hipofiz feryat ederek TSH salgısını artırır (Hipotiroidi). Tiroid aşırı hormon salgıladığında ise TSH baskılanarak sıfıra yaklaşır (Hipertiroidi).
              </p>
            </div>

            <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200 space-y-1">
              <div className="flex items-center justify-between font-bold text-slate-900">
                <span>Serbest T4 (fT4) ve Serbest T3 (fT3)</span>
                <span className="font-mono text-cyan-700">0.8 - 1.8 ng/dL</span>
              </div>
              <p className="text-slate-600 leading-relaxed">
                Hücrelere gidip etki eden serbest hormon formlarıdır. TSH normal ancak fT4 sınırda olduğunda 'subklinik' tablolar değerlendirilir.
              </p>
            </div>

            <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200 space-y-1">
              <div className="flex items-center justify-between font-bold text-slate-900">
                <span>Anti-TPO ve Anti-Tiroglobulin (Anti-Tg)</span>
                <span className="font-mono text-cyan-700">Negatif / Düşük Titre</span>
              </div>
              <p className="text-slate-600 leading-relaxed">
                Bağışıklık sisteminin kendi tiroid bezine saldırdığı otoimmün tiroidit (<strong>Hashimoto Hastalığı</strong>) teşhisinde bakılan antikorlardır.
              </p>
            </div>
          </div>

          <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 text-xs text-amber-900">
            <strong>Kritik İlaç Hatırlatması:</strong> Tiroid ilacı (Levotiroksin) kullanıyorsanız, test gününde ilacınızı kan verdikten hemen sonra içiniz. Sabah içilen ilaç kandaki fT4 seviyesini yapay olarak fırlatabilir.
          </div>
        </div>

        {/* İnsülin Direnci & Metabolik Hormonlar */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-5">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-teal-50 text-teal-700 flex items-center justify-center font-bold">
              <Flame className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-900">
                İnsülin & HOMA-IR Direnç İndeksi
              </h3>
              <p className="text-xs text-slate-500">Açlık İnsülini, C-Peptid, Glukoz</p>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            İnsülin, pankreastan salınarak hücre kapılarını açan ve şekerin hücreye girmesini sağlayan anahtardır. Kapı kilitleri paslandığında vücut daha fazla anahtar (insülin) üretir.
          </p>

          <div className="space-y-3 text-xs text-slate-700">
            <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200 space-y-1">
              <div className="flex items-center justify-between font-bold text-slate-900">
                <span>Açlık İnsülini</span>
                <span className="font-mono text-teal-700">&lt; 10 µIU/mL (Optimal)</span>
              </div>
              <p className="text-slate-600 leading-relaxed">
                Referans aralığı 25'e kadar çıksa da, modern metabolik biyokimyada açlık insülininin 8-10'un üzerinde olması gizli insülin direncinin erken göstergesidir.
              </p>
            </div>

            <div className="p-3.5 bg-teal-50/70 rounded-2xl border border-teal-200 space-y-1">
              <div className="flex items-center justify-between font-bold text-teal-950">
                <span>HOMA-IR Formülü</span>
                <span className="font-mono text-teal-800">[AÇŞ x İnsülin] / 405</span>
              </div>
              <p className="text-teal-900 leading-relaxed">
                Açlık kan şekeri ile açlık insülininin çarpımından türetilen matematiksel bir modeldir. <strong>HOMA-IR &gt; 2.5</strong> çıktığında insülin direnci ve kilo verme zorluğu bilimsel olarak kanıtlanmış olur.
              </p>
            </div>

            <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200 space-y-1">
              <div className="flex items-center justify-between font-bold text-slate-900">
                <span>C-Peptid</span>
                <span className="font-mono text-slate-700">1.1 - 4.4 ng/mL</span>
              </div>
              <p className="text-slate-600 leading-relaxed">
                Pankreasın kendi doğal insülin üretme kapasitesini gösterir. Dışarıdan enjekte edilen yapay insülinden etkilenmez; Tip 1 ve Tip 2 ayrımında kullanılır.
              </p>
            </div>
          </div>
        </div>

        {/* Üreme & Fertilite Hormonları */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-5">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-700 flex items-center justify-center font-bold">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-900">
                Üreme & Fertilite Hormonları
              </h3>
              <p className="text-xs text-slate-500">FSH, LH, Prolaktin, Östradiol, Testosteron, AMH</p>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Kadın ve erkek doğurganlığını, adet düzenini ve cinsel sağlığı belirleyen hipofiz ve gonad ekseni hormonlarıdır.
          </p>

          <div className="space-y-3 text-xs text-slate-700">
            <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200 space-y-1">
              <strong className="text-slate-900 font-bold block">Adetin 2. veya 3. Günü Kuralı:</strong>
              <p className="text-slate-600 leading-relaxed">
                Kadınlarda FSH, LH ve E2 (Östradiol) hormonları adet döngüsünün <strong>2. ila 4. günleri arasında</strong> (erken foliküler faz) verilmelidir. Diğer günlerde referans aralıkları farklılaşır.
              </p>
            </div>

            <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200 space-y-1">
              <strong className="text-slate-900 font-bold block">Prolaktin (Süt Hormonu) Kuralı:</strong>
              <p className="text-slate-600 leading-relaxed">
                Prolaktin aşırı strese, uykusuzluğa ve meme uyarısına çok duyarlıdır. Kan vermeden önceki gece cinsel ilişkiden kaçınılmalı, rahat bir uyku uyunmalı ve laboratuvarda 20 dakika oturulduktan sonra kan alınmalıdır.
              </p>
            </div>

            <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200 space-y-1">
              <strong className="text-slate-900 font-bold block">AMH (Anti-Müllerian Hormon):</strong>
              <p className="text-slate-600 leading-relaxed">
                Kadınlarda yumurtalık rezervini gösterir. Adetin herhangi bir gününde bakılabilir; döngüden etkilenmez.
              </p>
            </div>
          </div>
        </div>

        {/* Stres & Böbreküstü Bezi */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-5">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-700 flex items-center justify-center font-bold">
              <Brain className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-900">
                Stres & Böbreküstü Bezi Paneli
              </h3>
              <p className="text-xs text-slate-500">Kortizol, DHEA-S, ACTH</p>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Böbreklerin hemen üstünde yer alan adrenal bezler, hayatta kalma ve stres savunma sistemimizin merkez üssüdür.
          </p>

          <div className="space-y-3 text-xs text-slate-700">
            <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200 space-y-1">
              <div className="flex items-center justify-between font-bold text-slate-900">
                <span>Sabah Kortizolü (08:00 - 09:00)</span>
                <span className="font-mono text-rose-700">6 - 23 µg/dL</span>
              </div>
              <p className="text-slate-600 leading-relaxed">
                Günün ilk ışıklarıyla uyanmamızı ve güne başlamamızı sağlar. Kronik stres, depresyon veya böbreküstü bezi tümörlerinde (Cushing) yüksek kalırken; tükenmişlikte (Addison) dibe vurabilir.
              </p>
            </div>

            <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200 space-y-1">
              <div className="flex items-center justify-between font-bold text-slate-900">
                <span>DHEA-S (Dehidroepiandrosteron Sülfat)</span>
                <span className="font-mono text-slate-700">Yaşa & Cinsiyete Göre Değişir</span>
              </div>
              <p className="text-slate-600 leading-relaxed">
                Adrenal androjen kaynağıdır. Kadınlarda aşırı tüylenme, saç dökülmesi veya polikistik over sendromu (PKOS) araştırmasında değerlendirilir.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
