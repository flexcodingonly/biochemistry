import React, { useState } from 'react';
import { BiochemQuiz } from '../BiochemQuiz';
import {
  Award,
  CheckCircle2,
  GraduationCap,
  HeartHandshake,
  HelpCircle,
  Mail,
  MessageSquare,
  Microscope,
  Send,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  UserCheck,
} from 'lucide-react';

export const TabAboutDoctor: React.FC = () => {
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
    <div className="space-y-12">
      {/* Hero Profile Card */}
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-cyan-950 text-white rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden">
        <div className="relative z-10 grid md:grid-cols-3 gap-8 items-center">
          {/* Avatar & Visual Badge */}
          <div className="md:col-span-1 flex flex-col items-center text-center space-y-4">
            <div className="relative">
              <div className="w-36 h-36 rounded-3xl bg-gradient-to-tr from-cyan-600 to-teal-400 p-1 shadow-2xl">
                <div className="w-full h-full bg-slate-900 rounded-[22px] flex flex-col items-center justify-center text-white">
                  <Stethoscope className="w-14 h-14 text-cyan-400 mb-1" />
                  <span className="font-extrabold text-sm tracking-wider text-cyan-200">
                    Dr. Behçet Kemal Sönmez
                  </span>
                </div>
              </div>
              <div className="absolute -bottom-2.5 bg-cyan-500 text-slate-950 px-3 py-0.5 rounded-full text-[11px] font-extrabold uppercase tracking-wider shadow-lg">
                Uzman Hekim
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white">Dr. Behçet Kemal Sönmez</h2>
              <p className="text-xs text-cyan-300 font-medium mt-0.5">
                Klinik Biyokimya & Laboratuvar Tıbbı Doktoru
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs text-slate-300 bg-white/10 px-3 py-1 rounded-full border border-white/10">
              <Mail className="w-3.5 h-3.5 text-cyan-400" />
              <span>sonmezbiyokimya@gmail.com</span>
            </div>
          </div>

          {/* Biography & Mission Statement */}
          <div className="md:col-span-2 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-400/30 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Platformun Kurucusu & Tıbbi Direktörü</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              SonmezBiyokimya'nın Doğuş Hikayesi & Amacımız
            </h1>

            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
              Merhaba, ben <strong>Dr. Behçet Kemal Sönmez</strong>. Yıllardır klinik biyokimya laboratuvarlarının başında, günde binlerce kan ve idrar numunesinin analizini yöneten bir hekim olarak en sık karşılaştığım sorun; hastaların ellerine geçen tahlil kağıtlarındaki kırmızı-koyu renkli rakamları görünce kapıldıkları derin endişedir.
            </p>

            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
              İnternet arama motorlarına yazılan bir test adı, çoğu zaman hastayı bilimsel dayanaktan yoksun felaket senaryolarına veya ticari takviye satıcılarının yanıltıcı reklamlarına yönlendirmektedir.{' '}
              <strong className="text-white">SonmezBiyokimya</strong>; bu bilgi kirliliğini ortadan kaldırmak, halkımızı tamamen doğru, güncel ve bilimsel laboratuvar tıbbı konusunda aydınlatmak amacıyla bizzat tarafımdan hayata geçirilmiştir.
            </p>

            <div className="pt-2 grid sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3 bg-white/10 rounded-2xl border border-white/10">
                <ShieldCheck className="w-4 h-4 text-cyan-400 mb-1" />
                <span className="font-semibold block text-white">Etik & Ticaretsiz</span>
                <span className="text-slate-400 text-[11px]">Sadece halk sağlığı ve bilimsel dürüstlük</span>
              </div>
              <div className="p-3 bg-white/10 rounded-2xl border border-white/10">
                <Microscope className="w-4 h-4 text-cyan-400 mb-1" />
                <span className="font-semibold block text-white">%100 Tıbbi Doğruluk</span>
                <span className="text-slate-400 text-[11px]">Uluslararası kılavuzlara (IFCC/AACC) uyumlu</span>
              </div>
              <div className="p-3 bg-white/10 rounded-2xl border border-white/10">
                <HeartHandshake className="w-4 h-4 text-cyan-400 mb-1" />
                <span className="font-semibold block text-white">Bilinçli Hasta</span>
                <span className="text-slate-400 text-[11px]">Hekimiyle doğru iletişim kurabilen toplum</span>
              </div>
            </div>
          </div>
        </div>

        {/* Decorative ambient aura */}
        <div className="absolute right-0 top-0 w-96 h-96 rounded-full bg-cyan-500/10 blur-3xl pointer-events-none" />
      </section>

      {/* Core Principles: Tahlil Sonucu Nasıl Değerlendirilir? */}
      <section className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-10 space-y-6">
        <div>
          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-cyan-50 text-cyan-700 border border-cyan-200">
            Dr. Behçet Kemal Sönmez'den Tıbbi Rehber
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-2">
            Tahlil Sonucu Alan Herkesin Bilmesi Gereken 4 Kural
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Laboratuvardan sonucunuz çıktığında lütfen şu ilkeleri aklınızda tutunuz:
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
            <div className="flex items-center gap-2 text-cyan-700 font-bold text-sm">
              <span className="w-6 h-6 rounded-lg bg-cyan-100 flex items-center justify-center text-xs">1</span>
              <span>Rakamlar Tek Başına Hastalık Değildir</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Tıpta 'hastalık yoktur, hasta vardır'. Laboratuvarda ALT enziminizin 48 çıkması karaciğerinizin iflas ettiği anlamına gelmez; dün akşam yediğiniz ağır bir yemek veya aldığınız bir ağrı kesici de bunu yapmış olabilir. Kararı klinik muayene veren hekim verir.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
            <div className="flex items-center gap-2 text-cyan-700 font-bold text-sm">
              <span className="w-6 h-6 rounded-lg bg-cyan-100 flex items-center justify-center text-xs">2</span>
              <span>Referans Aralıkları Laboratuvara Göre Değişir</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Bir hastanede ferritin normal üst sınırı 150 iken diğerinde 200 olabilir. Çünkü kullanılan cihaz, reaktif markası ve popülasyon referans eğrileri farklılık gösterebilir. Daima kendi raporunuzdaki referans aralığına bakınız.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
            <div className="flex items-center gap-2 text-cyan-700 font-bold text-sm">
              <span className="w-6 h-6 rounded-lg bg-cyan-100 flex items-center justify-center text-xs">3</span>
              <span>Kullandığınız Her Şeyi Doktorunuza Söyleyin</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Düzenli içtiğiniz vitaminler, biotin (saç vitamini), bitkisel zayıflama çayları veya sporcu protein tozları laboratuvar test kitlerini doğrudan etkileyerek bazı hormonları yapay yüksek veya düşük gösterebilir.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
            <div className="flex items-center gap-2 text-cyan-700 font-bold text-sm">
              <span className="w-6 h-6 rounded-lg bg-cyan-100 flex items-center justify-center text-xs">4</span>
              <span>Eski Tahlillerinizi Saklayın (Trend Takibi)</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Tıbbi biyokimyada en kıymetli veri değişim trendidir (Delta Check). Kreatinin değerinizin hep 0.8 iken aniden 1.3'e çıkması, her zaman 1.2 olan birine göre çok daha dikkatle incelenmelidir.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Myth Buster Quiz Integration */}
      <section>
        <BiochemQuiz />
      </section>

      {/* Contact & Question Box to Dr. Behçet Kemal Sönmez */}
      <section className="bg-gradient-to-r from-slate-50 via-white to-cyan-50/50 rounded-3xl p-6 sm:p-10 border border-cyan-200 shadow-sm">
        <div className="grid lg:grid-cols-2 gap-8 items-start">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-100 text-cyan-800 text-xs font-semibold">
              <MessageSquare className="w-3.5 h-3.5" />
              <span>İletişim & Danışma</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-slate-900">
              Dr. Behçet Kemal Sönmez'e Soru Gönderin
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Sitede yer almasını istediğiniz bir biyokimya konusu, merak ettiğiniz bir tahlil terimi veya geri bildiriminiz varsa doğrudan Dr. Behçet Kemal Sönmez'e iletebilirsiniz.
            </p>

            <div className="space-y-2 text-xs text-slate-700 pt-2">
              <div className="flex items-center gap-3 p-3 bg-white rounded-xl border border-slate-200">
                <Mail className="w-4 h-4 text-cyan-600 shrink-0" />
                <div>
                  <span className="text-slate-500 block text-[11px]">Resmi İletişim E-Postası:</span>
                  <a
                    href="mailto:sonmezbiyokimya@gmail.com"
                    className="font-bold text-cyan-700 hover:underline"
                  >
                    sonmezbiyokimya@gmail.com
                  </a>
                </div>
              </div>
            </div>

            <div className="p-4 bg-amber-50 rounded-2xl border border-amber-200 text-xs text-amber-900 leading-relaxed">
              <strong>Yasal Tıbbi Hatırlatma:</strong> Bu form aracılığıyla acil tıbbi durumlar veya kişisel reçete/tedavi talepleri değerlendirilmez. Acil durumlarda lütfen 112 Acil Servis'e başvurunuz.
            </div>
          </div>

          {/* Form */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-md">
            {submitted ? (
              <div className="text-center py-10 space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
                <h4 className="text-lg font-bold text-slate-900">Mesajınız Alındı!</h4>
                <p className="text-xs text-slate-600 max-w-sm mx-auto">
                  Dr. Behçet Kemal Sönmez'e iletiniz başarıyla ulaştı. İlginiz ve halk sağlığı bilincine katkınız için teşekkür ederiz.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-2 text-xs text-cyan-600 font-semibold hover:underline"
                >
                  Yeni bir mesaj yaz
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Adınız Soyadınız:
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Örn: Ahmet Yılmaz"
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    className="w-full p-3 rounded-xl border border-slate-200 focus:border-cyan-500 outline-none transition-all"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    E-Posta Adresiniz:
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="ornek@eposta.com"
                    value={formEmail}
                    onChange={(e) => setFormEmail(e.target.value)}
                    className="w-full p-3 rounded-xl border border-slate-200 focus:border-cyan-500 outline-none transition-all"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    İlgili Konu Başlığı:
                  </label>
                  <select
                    value={formTopic}
                    onChange={(e) => setFormTopic(e.target.value)}
                    className="w-full p-3 rounded-xl border border-slate-200 focus:border-cyan-500 outline-none transition-all bg-white"
                  >
                    <option value="genel">Genel Soru / Geri Bildirim</option>
                    <option value="test-talebi">Yeni Tahlil Konusu Eklenmesi Talebi</option>
                    <option value="tahlil-sorusu">Tahlil Öncesi Hazırlık Sorusu</option>
                    <option value="akademik">Bilimsel / Akademik İletişim</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Mesajınız:
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Merak ettiğiniz konuyu veya geri bildiriminizi detaylıca yazabilirsiniz..."
                    value={formMessage}
                    onChange={(e) => setFormMessage(e.target.value)}
                    className="w-full p-3 rounded-xl border border-slate-200 focus:border-cyan-500 outline-none transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-gradient-to-r from-cyan-600 to-teal-600 hover:from-cyan-700 hover:to-teal-700 text-white font-bold rounded-xl shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Dr. Behçet Kemal Sönmez'e İlet</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
