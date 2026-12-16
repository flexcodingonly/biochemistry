import React from 'react';
import {
  AlertCircle,
  CheckCircle,
  Clock,
  Droplet,
  FileSearch,
  FlaskConical,
  Microscope,
  ShieldAlert,
  TestTube,
  Waves,
} from 'lucide-react';

export const TabUrineAndFluids: React.FC = () => {
  return (
    <div className="space-y-12">
      {/* Header */}
      <section className="space-y-3">
        <span className="px-3 py-1 text-xs font-semibold rounded-full bg-cyan-100 text-cyan-800 border border-cyan-200">
          Nefroloji & Sıvı Biyokimyası
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          İdrar & Vücut Sıvıları Analizi
        </h1>
        <p className="text-slate-600 text-sm sm:text-base max-w-3xl leading-relaxed">
          Tıbbın babası Hipokrat'tan bu yana idrar incelemesi hekimliğin en temel tanı aracıdır. Sıvı biyokimyası; böbrek süzme bariyerinin durumunu, enfeksiyonları, eklem iltihaplarını ve beyin omurilik sıvısı (BOS) gibi hayati boşluklardaki kimyasal dengeleri inceler.
        </p>
      </section>

      {/* Tam İdrar Tahlili (TİT) Tablosu */}
      <section className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden p-6 sm:p-10 space-y-6">
        <div className="border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2 text-cyan-600 text-xs font-bold uppercase tracking-wider">
            <FlaskConical className="w-4 h-4" />
            <span>Otomatik Stik Kimyası</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
            Tam İdrar Tahlili (TİT) Parametreleri
          </h2>
          <p className="text-xs sm:text-sm text-slate-500">
            Laboratuvarda idrar çubuğunun (stik) verdiği kimyasal reaksiyonlar ve klinik anlamları:
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Dansite */}
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-1.5">
            <div className="flex justify-between items-center">
              <span className="font-bold text-slate-900 text-sm">Dansite (Yoğunluk)</span>
              <span className="text-xs font-mono text-cyan-700 bg-white px-2 py-0.5 rounded border border-slate-200">
                1.010 - 1.025
              </span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Böbreğin idrarı konsantre etme (yoğunlaştırma) gücünü gösterir. Susuz kalındığında yükselir, aşırı su içildiğinde veya diyabet insipidus hastalığında 1.005 altına düşer.
            </p>
          </div>

          {/* Protein */}
          <div className="p-4 bg-rose-50/70 rounded-2xl border border-rose-200 space-y-1.5">
            <div className="flex justify-between items-center">
              <span className="font-bold text-rose-900 text-sm">İdrarda Protein</span>
              <span className="text-xs font-mono text-rose-700 bg-white px-2 py-0.5 rounded border border-rose-200">
                Normalde NEGATİF
              </span>
            </div>
            <p className="text-xs text-rose-800 leading-relaxed">
              Böbrek filtresinin delindiğinin veya hasar gördüğünün en erken işaretidir. Diyabet ve hipertansiyona bağlı böbrek hasarı önce mikroalbüminüri ile başlar.
            </p>
          </div>

          {/* Glukoz */}
          <div className="p-4 bg-amber-50/70 rounded-2xl border border-amber-200 space-y-1.5">
            <div className="flex justify-between items-center">
              <span className="font-bold text-amber-900 text-sm">İdrarda Glukoz (Şeker)</span>
              <span className="text-xs font-mono text-amber-700 bg-white px-2 py-0.5 rounded border border-amber-200">
                Normalde NEGATİF
              </span>
            </div>
            <p className="text-xs text-amber-800 leading-relaxed">
              Kandaki glukoz 180 mg/dL böbrek eşiğini aştığında idrara sızar. İdrarda şeker çıkması kontrolsüz diyabetin ya da tübüler geri emilim bozukluğunun göstergesidir.
            </p>
          </div>

          {/* Keton */}
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-1.5">
            <div className="flex justify-between items-center">
              <span className="font-bold text-slate-900 text-sm">Keton</span>
              <span className="text-xs font-mono text-slate-700 bg-white px-2 py-0.5 rounded border border-slate-200">
                Normalde NEGATİF
              </span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Vücut enerji için şeker yerine yağ yaktığında oluşur. Uzun süreli açlıkta, ketojenik diyette veya ölümcül Diyabetik Ketoasidoz (DKA) komasında pozitiftir.
            </p>
          </div>

          {/* Lökosit Esteraz & Nitrit */}
          <div className="p-4 bg-indigo-50/70 rounded-2xl border border-indigo-200 space-y-1.5">
            <div className="flex justify-between items-center">
              <span className="font-bold text-indigo-900 text-sm">Nitrit & Lökosit</span>
              <span className="text-xs font-mono text-indigo-700 bg-white px-2 py-0.5 rounded border border-indigo-200">
                Normalde NEGATİF
              </span>
            </div>
            <p className="text-xs text-indigo-800 leading-relaxed">
              E. coli gibi bakteriler nitratı nitrite dönüştürür. İkisinin pozitif olması akut idrar yolu enfeksiyonunun (İYE/Sistit) çok güçlü kanıtıdır.
            </p>
          </div>

          {/* Bilirubin & Ürobilinojen */}
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-1.5">
            <div className="flex justify-between items-center">
              <span className="font-bold text-slate-900 text-sm">Bilirubin</span>
              <span className="text-xs font-mono text-slate-700 bg-white px-2 py-0.5 rounded border border-slate-200">
                Normalde NEGATİF
              </span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Safra yollarında tıkanıklık (taş veya tümör) olduğunda direkt bilirubin idrara sızarak idrar rengini çay veya kola rengine dönüştürür.
            </p>
          </div>
        </div>
      </section>

      {/* İdrar Mikroskopisi (Sediment İncelemesi) */}
      <section className="bg-slate-900 text-white rounded-3xl p-6 sm:p-10 space-y-6">
        <div className="max-w-2xl space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-400/30 text-xs font-semibold">
            <Microscope className="w-3.5 h-3.5" />
            <span>Mikroskobik İnceleme</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold">
            İdrar Sedimenti Neden Bu Kadar Değerlidir?
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            İdrar santrifüj edilerek dipte kalan çökelti ışık mikroskobu veya otomatik akım sitometrisi ile incelenir. Mikroskop böbrek dokusunun hücresel biyopsisidir.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white/10 backdrop-blur-md p-5 rounded-2xl border border-white/10 space-y-2">
            <h4 className="font-bold text-rose-300 text-base">Eritrositler (Hematüri)</h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              İdrarda kan hücresi görülmesidir. Eğer eritrositlerin şekli bozulmuşsa (dismorfik), kanama böbreğin süzme ünitesinden (glomerülonefrit); şekilleri normalse taş veya mesane enfeksiyonundan kaynaklanıyordur.
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-md p-5 rounded-2xl border border-white/10 space-y-2">
            <h4 className="font-bold text-cyan-300 text-base">Silendirler (Cast Yapıları)</h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              Böbrek tübüllerinin iç kalıbını alarak dökülen protein ve hücre silindirleridir. Eritrosit silendirleri glomerüler nefritin, lökosit silendirleri ise böbrek iltihabının (piyelonefrit) kesin damgasıdır.
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-md p-5 rounded-2xl border border-white/10 space-y-2">
            <h4 className="font-bold text-amber-300 text-base">Kristaller (Taş Habercileri)</h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              Kalsiyum oksalat zarf kristalleri, ürik asit veya sistin kristalleri... İdrarın aşırı doymuş olduğunu ve böbrek taşı oluşturma riskini gösterir.
            </p>
          </div>
        </div>
      </section>

      {/* Özel Vücut Sıvıları & Doğru Numune Verme */}
      <section className="grid lg:grid-cols-2 gap-8">
        {/* Özel Sıvılar */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-5">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-cyan-50 text-cyan-700 flex items-center justify-center font-bold">
              <Waves className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-900">
                Özel Vücut Sıvıları Biyokimyası
              </h3>
              <p className="text-xs text-slate-500">BOS, Plevra, Periton, Eklem Sıvısı</p>
            </div>
          </div>

          <div className="space-y-3 text-xs text-slate-700">
            <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200 space-y-1">
              <strong className="text-slate-900 font-bold block">Beyin Omurilik Sıvısı (BOS):</strong>
              <p className="text-slate-600 leading-relaxed">
                Menenjit şüphesinde belden alınan sıvıdır. Bakteriyel menenjitte bakteriler BOS şekerini hızla tüketir (BOS glukozu / Kan glukozu &lt; 0.4) ve protein aşırı artar. Viral menenjitte ise BOS şekeri genelde normaldir.
              </p>
            </div>

            <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200 space-y-1">
              <strong className="text-slate-900 font-bold block">Plevra & Periton Sıvıları (Transüda vs Eksüda):</strong>
              <p className="text-slate-600 leading-relaxed">
                Akciğer zarları veya karın boşluğunda toplanan sıvının sebebi kalp yetmezliği / siroz mu (Transüda) yoksa kanser / tüberküloz / enfeksiyon mu (Eksüda)? <strong>Light Kriterleri (Protein ve LDH oranları)</strong> ile kesin ayırt edilir.
              </p>
            </div>
          </div>
        </div>

        {/* Doğru İdrar Verme Kılavuzu */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-cyan-100 shadow-sm space-y-5">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-teal-50 text-teal-700 flex items-center justify-center font-bold">
              <CheckCircle className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-900">
                "Orta Akım İdrar" Nasıl Verilir?
              </h3>
              <p className="text-xs text-slate-500">Yanlış Sonucu Önleyen Pratik Kurallar</p>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            İdrar tahlilinde en sık yapılan hata, dış genital bölgedeki flora bakterilerinin numuneye karışmasıdır (kontaminasyon).
          </p>

          <ol className="space-y-2 text-xs text-slate-700 list-decimal list-inside">
            <li className="p-2.5 bg-slate-50 rounded-xl">
              <strong>Sabah ilk idrar:</strong> Gece boyunca mesanede biriken konsantre idrar en değerlisidir.
            </li>
            <li className="p-2.5 bg-slate-50 rounded-xl">
              <strong>Temizlik:</strong> Dış bölge temizlenmeli ve kurulanmalıdır.
            </li>
            <li className="p-2.5 bg-slate-50 rounded-xl">
              <strong>İlk damlaları tuvalete bırakın:</strong> İdrarın ilk 1-2 saniyelik kısmını tuvalete yapın (üretrayı temizler).
            </li>
            <li className="p-2.5 bg-cyan-50 rounded-xl font-medium text-cyan-900">
              <strong>Orta akımı steril kaba alın:</strong> İdrarı durdurmadan kabı yaklaştırıp yarıya kadar doldurun, kalanını tekrar tuvalete yapın.
            </li>
            <li className="p-2.5 bg-slate-50 rounded-xl">
              <strong>1 saat içinde teslim edin:</strong> Bekleyen idrarda bakteriler ürer, pH bozulur ve hücreler parçalanır.
            </li>
          </ol>
        </div>
      </section>
    </div>
  );
};
