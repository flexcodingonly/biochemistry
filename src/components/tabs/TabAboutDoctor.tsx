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
  const [honeypot, setHoneypot] = useState('');
  const [lastSubmitAt, setLastSubmitAt] = useState<number>(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [deliveryStatus, setDeliveryStatus] = useState<{
    mode: 'mailto' | 'copied';
    subject: string;
    body: string;
  } | null>(null);
  const [copiedFeedback, setCopiedFeedback] = useState(false);

  const TOPIC_LABELS: Record<string, string> = {
    genel: 'Genel Soru / Geri Bildirim',
    'test-talebi': 'Yeni Tahlil Konusu Eklenmesi Talebi',
    'tahlil-sorusu': 'Tahlil Öncesi Hazırlık Sorusu',
    akademik: 'Bilimsel / Akademik İletişim',
  };

  const buildMailPayload = () => {
    const cleanName = formName.trim().slice(0, 80);
    const cleanEmail = formEmail.trim().slice(0, 120);
    const cleanMsg = formMessage.trim().slice(0, 1500);
    const topicLabel = TOPIC_LABELS[formTopic] || 'Genel İletişim';
    const subject = `[SonmezBiyokimya - ${topicLabel}] ${cleanName}`;
    const body = [
      `Gönderen Adı: ${cleanName}`,
      `Yanıt E-Postası: ${cleanEmail}`,
      `Konu: ${topicLabel}`,
      '',
      'İleti:',
      cleanMsg,
      '',
      '---',
      'Not: Bu ileti yalnızca genel eğitim ve bilgilendirme amaçlıdır; kişisel sağlık/kimlik verisi içermez.',
    ].join('\n');
    return { cleanName, cleanEmail, cleanMsg, subject, body };
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (honeypot.trim() !== '') {
      setFormError('Form doğrulaması başarısız oldu.');
      return;
    }

    const now = Date.now();
    if (lastSubmitAt && now - lastSubmitAt < 60_000) {
      const waitSec = Math.ceil((60_000 - (now - lastSubmitAt)) / 1000);
      setFormError(
        `Çok sık gönderim denemesi engellendi. Lütfen ${waitSec} saniye sonra tekrar deneyin.`
      );
      return;
    }

    const { cleanName, cleanEmail, cleanMsg, subject, body } = buildMailPayload();
    if (cleanName.length < 2) {
      setFormError('Lütfen en az 2 karakter uzunluğunda adınızı yazın.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setFormError('Lütfen geçerli bir e-posta adresi girin.');
      return;
    }
    if (cleanMsg.length < 10) {
      setFormError('Lütfen sorunuzu veya geri bildiriminizi en az 10 karakter olarak yazın.');
      return;
    }

    setIsSubmitting(true);
    try {
      const mailtoHref = `mailto:sonmezbiyokimya@gmail.com?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(body)}`;
      const link = document.createElement('a');
      link.href = mailtoHref;
      link.style.display = 'none';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      setLastSubmitAt(now);
      setDeliveryStatus({ mode: 'mailto', subject, body });
    } catch {
      setFormError(
        'E-posta istemcisi otomatik açılamadı. Aşağıdaki kopyalama düğmesini kullanarak sonmezbiyokimya@gmail.com adresine doğrudan e-posta gönderebilirsiniz.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyDraft = async () => {
    const payload = deliveryStatus || buildMailPayload();
    try {
      await navigator.clipboard.writeText(
        `Alıcı: sonmezbiyokimya@gmail.com\nKonu: ${payload.subject}\n\n${payload.body}`
      );
      setCopiedFeedback(true);
      setTimeout(() => setCopiedFeedback(false), 3000);
    } catch {
      setFormError('Tarayıcı panoya erişemedi; lütfen sonmezbiyokimya@gmail.com adresini manuel kopyalayın.');
    }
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
                <span>Klinik Biyokimya &amp; Laboratuvar Tıbbı Uzmanı</span>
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
              laboratuvarlarında kan ve idrar örneklerinin analiz süreçlerini değerlendiren bir
              hekim olarak en sık karşılaştığım sorun; hastalarımızın ellerine geçen tahlil
              kağıtlarındaki kırmızı renkli rakamları görünce yaşadıkları endişe oluyor.
            </p>

            <p className="text-slate-200 text-xs sm:text-sm leading-relaxed">
              İnternette aratılan tek bir test adı, çoğu zaman kişiyi tıbbi dayanağı olmayan
              senaryolara veya yanlış takviye önerilerine sürükleyebiliyor.{' '}
              <strong className="text-white">SonmezBiyokimya</strong>; bu karmaşayı azaltmak ve
              laboratuvar tıbbına dair doğru, güncel bilgileri sade bir dille paylaşmak için
              hazırlanmıştır.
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
                  IFCC, EFLM ve güncel kılavuzlarla uyumlu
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
      <section className="premium-spotlight-card rounded-3xl p-6 sm:p-10">
        <div className="grid lg:grid-cols-2 gap-8 items-start">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-100 text-sky-900 text-xs font-semibold">
              <MessageSquare className="w-3.5 h-3.5 text-sky-700" />
              <span>Doğrudan E-Posta İletişimi</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
              İletişim &amp; Konu Önerisi Gönderin
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Sitede yer almasını istediğiniz bir biyokimya konusu, düzeltme önerisi veya akademik
              geri bildiriminizi kendi e-posta uygulamanız aracılığıyla doğrudan{' '}
              <strong>sonmezbiyokimya@gmail.com</strong> adresine iletebilirsiniz. Statik web
              yapısı gereği mesajlarınız sunucuda saklanmaz; cihazınızdaki e-posta istemcisi ile
              gönderim yapılır.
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

            <div className="p-4 bg-amber-50/90 rounded-2xl border border-amber-200 text-xs text-amber-950 leading-relaxed space-y-1.5">
              <div>
                <strong>Gizlilik ve Klinik Güvenlik Uyarısı:</strong> Lütfen iletişim metnine{' '}
                <strong>T.C. kimlik numarası, telefon numarası, hasta barkodu, laboratuvar PDF’i veya kişisel sağlık kayıtlarınızı</strong>{' '}
                eklemeyiniz.
              </div>
              <div>
                Acil tıbbi durumlar, kişisel tanı koyma veya ilaç/tedavi değişikliği talepleri
                elektronik iletişim üzerinden değerlendirilmez. Acil durumlarda 112 Acil Servis’e
                veya en yakın sağlık kuruluşuna başvurunuz.
              </div>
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

          {/* Validated Email Launcher & Copy Fallback */}
          <div className="bg-slate-50/80 p-6 rounded-2xl border border-slate-200">
            {deliveryStatus ? (
              <div className="py-5 space-y-4">
                <div className="flex items-start gap-3 p-4 rounded-2xl bg-sky-50 border border-sky-200">
                  <Mail className="w-6 h-6 text-sky-700 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <h3 className="text-base font-bold text-slate-900">
                      E-Posta Taslağınız Hazırlandı
                    </h3>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      Bu site sunucusuz (statik) çalıştığı için mesajınız tarayıcı üzerinden
                      otomatik olarak gönderilmemiştir. Cihazınızdaki e-posta uygulaması açıldıysa
                      gönder düğmesine basarak iletiyi tamamlayabilirsiniz.
                    </p>
                  </div>
                </div>

                <div className="p-3.5 bg-white rounded-xl border border-slate-200 text-xs space-y-1">
                  <span className="font-semibold text-slate-500 block">Alıcı:</span>
                  <span className="font-mono font-bold text-slate-900 block">
                    sonmezbiyokimya@gmail.com
                  </span>
                  <span className="font-semibold text-slate-500 block pt-1">Konu:</span>
                  <span className="text-slate-800 block break-words">{deliveryStatus.subject}</span>
                </div>

                <div className="flex flex-wrap gap-2">
                  <a
                    href={`mailto:sonmezbiyokimya@gmail.com?subject=${encodeURIComponent(
                      deliveryStatus.subject
                    )}&body=${encodeURIComponent(deliveryStatus.body)}`}
                    className="flex-1 py-2.5 px-4 rounded-xl bg-sky-700 hover:bg-sky-800 text-white text-xs font-bold text-center transition-colors"
                  >
                    E-Posta Uygulamasını Tekrar Aç
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyDraft}
                    className="py-2.5 px-4 rounded-xl bg-white hover:bg-slate-100 border border-slate-300 text-slate-800 text-xs font-bold transition-colors"
                  >
                    {copiedFeedback ? 'Panoya Kopyalandı' : 'Metni Kopyala'}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setDeliveryStatus(null)}
                  className="text-xs text-sky-700 font-semibold hover:underline"
                >
                  İletiyi düzenle veya yeni taslak oluştur
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs sm:text-sm" noValidate>
                {/* Anti-spam honeypot field */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="contact-website">Web sitesi</label>
                  <input
                    id="contact-website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                {formError && (
                  <div
                    role="alert"
                    className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-900 text-xs font-medium"
                  >
                    {formError}
                  </div>
                )}

                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-semibold text-slate-700 mb-1 text-xs"
                  >
                    Adınız Soyadınız:
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    maxLength={80}
                    placeholder="Örn: Ahmet Yılmaz"
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    className="w-full p-3 rounded-xl bg-white border border-slate-200 focus:border-sky-600 outline-none transition-all"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-semibold text-slate-700 mb-1 text-xs"
                  >
                    Yanıt E-Posta Adresiniz:
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    maxLength={120}
                    placeholder="ornek@eposta.com"
                    value={formEmail}
                    onChange={(e) => setFormEmail(e.target.value)}
                    className="w-full p-3 rounded-xl bg-white border border-slate-200 focus:border-sky-600 outline-none transition-all"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-topic"
                    className="block font-semibold text-slate-700 mb-1 text-xs"
                  >
                    İlgili Konu Başlığı:
                  </label>
                  <select
                    id="contact-topic"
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
                  <label
                    htmlFor="contact-message"
                    className="block font-semibold text-slate-700 mb-1 text-xs"
                  >
                    Mesajınız (kişisel sağlık kaydı paylaşmayınız):
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    maxLength={1500}
                    placeholder="Merak ettiğiniz genel biyokimya konusunu veya geri bildiriminizi yazabilirsiniz..."
                    value={formMessage}
                    onChange={(e) => setFormMessage(e.target.value)}
                    className="w-full p-3 rounded-xl bg-white border border-slate-200 focus:border-sky-600 outline-none transition-all resize-none"
                  />
                </div>

                <div className="flex flex-col sm:flex-row gap-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex-1 py-3 bg-gradient-to-r from-[#071529] via-[#0c3554] to-[#0e7490] hover:brightness-110 disabled:opacity-60 text-white font-bold rounded-xl shadow-md transition-all flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>{isSubmitting ? 'Hazırlanıyor...' : 'E-Posta İle Gönder'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleCopyDraft}
                    className="px-4 py-3 bg-white hover:bg-slate-100 border border-slate-300 text-slate-700 font-semibold rounded-xl text-xs transition-colors"
                  >
                    {copiedFeedback ? 'Kopyalandı' : 'Taslağı Kopyala'}
                  </button>
                </div>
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
