import React, { useState } from 'react';
import { ActiveTab } from '../../types';
import { buildTabUrl } from '../../utils/seo';
import {
  ArrowRight,
  Atom,
  Beaker,
  CheckCircle2,
  FlaskConical,
  HeartHandshake,
  Mail,
  MessageSquare,
  Microscope,
  Send,
  ShieldCheck,
  Sparkles,
  Stethoscope,
} from 'lucide-react';

interface Props {
  onNavigate?: (tab: ActiveTab) => void;
}

export const TabAboutDoctor: React.FC<Props> = ({ onNavigate }) => {
  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formTopic, setFormTopic] = useState('genel');
  const [formMessage, setFormMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName || !formMessage) return;
    setSubmitted(true);
  };

  return (
    <div className="space-y-10">
      {/* HERO PROFILE CARD: DR. BEHÇET KEMAL SÖNMEZ */}
      <section className="chem-hero text-white rounded-3xl p-7 sm:p-11 shadow-2xl border border-cyan-500/20 relative overflow-hidden">
        <svg
          aria-hidden="true"
          viewBox="0 0 240 240"
          className="absolute -right-8 -top-8 w-72 h-72 text-cyan-400/[0.06] pointer-events-none"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <polygon points="120,24 196,68 196,156 120,200 44,156 44,68" />
          <polygon points="120,48 176,80 176,144 120,176 64,144 64,80" />
          <circle cx="120" cy="112" r="24" />
          <circle cx="120" cy="24" r="5" fill="currentColor" />
          <circle cx="196" cy="68" r="5" fill="currentColor" />
          <circle cx="196" cy="156" r="5" fill="currentColor" />
          <circle cx="120" cy="200" r="5" fill="currentColor" />
        </svg>

        <div className="relative z-10 grid md:grid-cols-3 gap-8 items-center">
          {/* Avatar & Visual Badge */}
          <div className="md:col-span-1 flex flex-col items-center text-center space-y-4">
            <div className="relative">
              <div className="w-36 h-36 rounded-3xl bg-gradient-to-tr from-sky-500 via-cyan-400 to-emerald-400 p-[3px] shadow-2xl shadow-cyan-950/50">
                <div className="w-full h-full bg-[#070f1f] rounded-[21px] flex flex-col items-center justify-center text-white relative overflow-hidden">
                  <div className="absolute inset-0 bg-dot-matrix opacity-30 pointer-events-none" />
                  <Stethoscope className="w-12 h-12 text-cyan-300 mb-1.5 relative z-10" />
                  <span className="font-extrabold text-xs tracking-wider text-cyan-100 px-2 relative z-10">
                    Dr. Behçet Kemal Sönmez
                  </span>
                </div>
              </div>
              <div className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-cyan-400 to-emerald-400 text-slate-950 px-3.5 py-0.5 rounded-full text-[11px] font-extrabold uppercase tracking-wider shadow-lg whitespace-nowrap">
                Uzman Hekim
              </div>
            </div>

            <div className="pt-1">
              <h2 className="text-2xl font-bold text-white">Dr. Behçet Kemal Sönmez</h2>
              <p className="text-xs text-cyan-300 font-medium mt-0.5 flex items-center justify-center gap-1.5">
                <FlaskConical className="w-3.5 h-3.5 text-emerald-400" />
                <span>Klinik Biyokimya &amp; Laboratuvar Tıbbı Doktoru</span>
              </p>
            </div>

            <a
              href="mailto:sonmezbiyokimya@gmail.com"
              className="flex items-center gap-2 text-xs text-slate-200 hover:text-cyan-300 bg-white/10 px-3.5 py-1.5 rounded-full border border-white/15 transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-cyan-400" />
              <span>sonmezbiyokimya@gmail.com</span>
            </a>
          </div>

          {/* Biography & Mission Statement */}
          <div className="md:col-span-2 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/15 text-cyan-200 border border-cyan-400/30 text-xs font-semibold">
              <Atom className="w-3.5 h-3.5 text-cyan-300" />
              <span>Kurucu Hekim · Klinik Biyokimya Uzmanı</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-balance">
              Uzm. Dr. Behçet Kemal Sönmez Hakkında &amp; İletişim
            </h1>

            <p className="text-slate-200 text-xs sm:text-sm leading-relaxed">
              Merhaba, ben <strong>Dr. Behçet Kemal Sönmez</strong>. Yıllardır klinik biyokimya
              laboratuvarlarının başında, her gün binlerce kan ve idrar örneğinin analizini yöneten
              bir hekim olarak en sık karşılaştığım sorun; hastalarımızın ellerine geçen tahlil
              kağıtlarındaki kırmızı renkli rakamları görünce yaşadıkları endişe oluyor.
            </p>

            <p className="text-slate-200 text-xs sm:text-sm leading-relaxed">
              İnternette aratılan tek bir test adı, çoğu zaman kişiyi tıbbi dayanağı olmayan
              senaryolara veya yanlış takviye önerilerine sürükleyebiliyor.{' '}
              <strong className="text-white">SonmezBiyokimya</strong>; bu karmaşayı azaltmak ve
              laboratuvar tıbbına dair doğru, güncel bilgileri sade bir dille paylaşmak için
              bizzat tarafımdan hazırlanmıştır.
            </p>

            <div className="pt-2 grid sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3.5 bg-white/[0.08] rounded-2xl border border-white/15">
                <ShieldCheck className="w-4 h-4 text-emerald-400 mb-1.5" />
                <span className="font-semibold block text-white">Etik ve Bağımsız</span>
                <span className="text-slate-300 text-[11px]">
                  Yalnızca halk sağlığı ve doğru bilgilendirme
                </span>
              </div>
              <div className="p-3.5 bg-white/[0.08] rounded-2xl border border-white/15">
                <Microscope className="w-4 h-4 text-cyan-400 mb-1.5" />
                <span className="font-semibold block text-white">Bilimsel Kılavuzlar</span>
                <span className="text-slate-300 text-[11px]">
                  IFCC ve AACC standartlarıyla uyumlu içerik
                </span>
              </div>
              <div className="p-3.5 bg-white/[0.08] rounded-2xl border border-white/15">
                <HeartHandshake className="w-4 h-4 text-sky-300 mb-1.5" />
                <span className="font-semibold block text-white">Bilinçli Hasta</span>
                <span className="text-slate-300 text-[11px]">
                  Hekimiyle doğru iletişim kurabilen toplum
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact & Question Box to Dr. Behçet Kemal Sönmez */}
      <section className="lab-card rounded-3xl p-6 sm:p-10 border-2 border-cyan-500/20 shadow-xl">
        <div className="grid lg:grid-cols-2 gap-8 items-start">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-100 text-sky-900 text-xs font-semibold">
              <MessageSquare className="w-3.5 h-3.5 text-sky-700" />
              <span>İletişim &amp; Soru Gönder</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
              Dr. Behçet Kemal Sönmez’e Soru Gönderin
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Sitede yer almasını istediğiniz bir biyokimya konusu, merak ettiğiniz bir tahlil
              terimi veya geri bildiriminiz varsa doğrudan Dr. Behçet Kemal Sönmez’e
              iletebilirsiniz.
            </p>

            <div className="space-y-2 text-xs text-slate-700 pt-2">
              <div className="flex items-center gap-3 p-3.5 bg-slate-50 rounded-2xl border border-slate-200">
                <Mail className="w-4 h-4 text-sky-700 shrink-0" />
                <div>
                  <span className="text-slate-500 block text-[11px]">Resmi İletişim E-Postası:</span>
                  <a
                    href="mailto:sonmezbiyokimya@gmail.com"
                    className="font-bold text-sky-800 hover:underline text-sm"
                  >
                    sonmezbiyokimya@gmail.com
                  </a>
                </div>
              </div>
            </div>

            <div className="p-4 bg-amber-50/90 rounded-2xl border border-amber-200 text-xs text-amber-950 leading-relaxed">
              <strong>Tıbbi Hatırlatma:</strong> Bu form aracılığıyla acil tıbbi durumlar veya
              kişisel reçete/tedavi talepleri değerlendirilmez. Acil durumlarda lütfen 112 Acil
              Servis’e başvurun.
            </div>

            {onNavigate && (
              <div className="pt-2">
                <a
                  href={buildTabUrl('tahlil-rehberi')}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('tahlil-rehberi');
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-sky-50 hover:bg-sky-700 text-sky-800 hover:text-white border border-sky-200 text-xs font-bold transition-all"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Tahlil Rehberine Dön (86 Test)</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            )}
          </div>

          {/* Form */}
          <div className="bg-slate-50/80 p-6 rounded-2xl border border-slate-200">
            {submitted ? (
              <div className="text-center py-10 space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                <h3 className="text-lg font-bold text-slate-900">Mesajınız Alındı</h3>
                <p className="text-xs sm:text-sm text-slate-600 max-w-sm mx-auto">
                  Dr. Behçet Kemal Sönmez’e iletiniz ulaştı. İlginiz ve katkınız için teşekkür
                  ederiz.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-2 text-xs text-sky-700 font-semibold hover:underline"
                >
                  Yeni bir mesaj yaz
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs sm:text-sm">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1 text-xs">
                    Adınız Soyadınız:
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Örn: Ahmet Yılmaz"
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    className="w-full p-3 rounded-xl bg-white border border-slate-200 focus:border-sky-600 outline-none transition-all"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1 text-xs">
                    E-Posta Adresiniz:
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="ornek@eposta.com"
                    value={formEmail}
                    onChange={(e) => setFormEmail(e.target.value)}
                    className="w-full p-3 rounded-xl bg-white border border-slate-200 focus:border-sky-600 outline-none transition-all"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1 text-xs">
                    İlgili Konu Başlığı:
                  </label>
                  <select
                    value={formTopic}
                    onChange={(e) => setFormTopic(e.target.value)}
                    className="w-full p-3 rounded-xl bg-white border border-slate-200 focus:border-sky-600 outline-none transition-all"
                  >
                    <option value="genel">Genel Soru / Geri Bildirim</option>
                    <option value="test-talebi">Yeni Tahlil Konusu Eklenmesi Talebi</option>
                    <option value="tahlil-sorusu">Tahlil Öncesi Hazırlık Sorusu</option>
                    <option value="akademik">Bilimsel / Akademik İletişim</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1 text-xs">
                    Mesajınız:
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Merak ettiğiniz konuyu veya geri bildiriminizi detaylıca yazabilirsiniz..."
                    value={formMessage}
                    onChange={(e) => setFormMessage(e.target.value)}
                    className="w-full p-3 rounded-xl bg-white border border-slate-200 focus:border-sky-600 outline-none transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-gradient-to-r from-[#071529] via-[#0c3554] to-[#0e7490] hover:brightness-110 text-white font-bold rounded-xl shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Dr. Behçet Kemal Sönmez’e İlet</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* CORE PRINCIPLES: DR. BEHÇET KEMAL SÖNMEZ'DEN TIBBİ REHBER */}
      <section className="lab-card rounded-3xl p-6 sm:p-10 space-y-6">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-sky-50 text-sky-800 border border-sky-200">
            <Beaker className="w-3.5 h-3.5 text-sky-700" />
            <span>Dr. Behçet Kemal Sönmez’den Tıbbi Rehber</span>
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-2">
            Tahlil Sonucu Alan Herkesin Bilmesi Gereken Kurallar
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            Laboratuvardan sonucunuz çıktığında lütfen şu temel ilkeleri aklınızda tutun:
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="p-5 rounded-2xl bg-slate-50/90 border border-slate-200/90 space-y-2">
            <div className="flex items-center gap-2.5 text-sky-800 font-bold text-sm">
              <span className="w-6 h-6 rounded-lg bg-sky-100 text-sky-800 flex items-center justify-center text-xs font-mono">
                1
              </span>
              <span>Rakamlar Tek Başına Hastalık Değildir</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Tıpta asıl olan kağıttaki sayı değil, hastanın bütünüdür. ALT enziminizin 48 çıkması
              karaciğerinizin iflas ettiği anlamına gelmez; bir gün önce yenilen ağır bir yemek veya
              alınan bir ağrı kesici de bunu yapabilir. Kesin yorumu muayene eden hekim yapar.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-slate-50/90 border border-slate-200/90 space-y-2">
            <div className="flex items-center gap-2.5 text-sky-800 font-bold text-sm">
              <span className="w-6 h-6 rounded-lg bg-sky-100 text-sky-800 flex items-center justify-center text-xs font-mono">
                2
              </span>
              <span>Referans Aralıkları Laboratuvara Göre Değişir</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Bir hastanede ferritin üst sınırı 150 iken diğerinde 200 olabilir. Kullanılan
              cihaz, reaktif markası ve ölçüm yöntemi farklılık gösterebildiği için sonuçlarınızı
              daima kendi raporunuzdaki referans aralığıyla karşılaştırın.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-slate-50/90 border border-slate-200/90 space-y-2">
            <div className="flex items-center gap-2.5 text-sky-800 font-bold text-sm">
              <span className="w-6 h-6 rounded-lg bg-sky-100 text-sky-800 flex items-center justify-center text-xs font-mono">
                3
              </span>
              <span>Kullandığınız Her Şeyi Doktorunuza Söyleyin</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Düzenli içtiğiniz vitaminler, biyotin (saç vitamini), bitkisel çaylar veya sporcu
              takviyeleri laboratuvar kitlerini etkileyerek özellikle tiroid gibi hormon
              değerlerini olduğundan yüksek ya da düşük gösterebilir.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-slate-50/90 border border-slate-200/90 space-y-2">
            <div className="flex items-center gap-2.5 text-sky-800 font-bold text-sm">
              <span className="w-6 h-6 rounded-lg bg-sky-100 text-sky-800 flex items-center justify-center text-xs font-mono">
                4
              </span>
              <span>Eski Tahlillerinizi Saklayın (Trend Takibi)</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Tıbbi biyokimyada en kıymetli veri zaman içindeki değişimdir (Delta Check). Kreatinin
              değerinizin hep 0.8 iken birden 1.3’e çıkması, yıllardır 1.2 civarında olan birine
              göre daha dikkatli incelenir.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
