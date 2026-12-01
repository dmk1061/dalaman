"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import {
  FaCheckCircle,
  FaEnvelope,
  FaExclamationTriangle,
  FaPaperPlane,
  FaShieldAlt,
} from 'react-icons/fa';
import { SITE_CONFIG } from '@/lib/site-config';

export type LeadFormCategory = 'transfer' | 'yacht' | 'fishing' | 'real_estate' | 'general';

interface LeadRequestFormProps {
  locale: string;
  category: LeadFormCategory;
  defaultResort?: string;
  title?: string;
  subtitle?: string;
}

type LocaleCode = 'ru' | 'en' | 'de' | 'tr';

function resolveLocale(locale?: string): LocaleCode {
  if (locale === 'ru' || locale === 'en' || locale === 'de' || locale === 'tr') {
    return locale;
  }
  return 'en';
}

const RESORT_OPTIONS: Record<LocaleCode, Array<{ value: string; label: string }>> = {
  ru: [
    { value: 'dalaman', label: 'Даламан / Аэропорт DLM' },
    { value: 'fethiye', label: 'Фетхие / Олюдениз' },
    { value: 'gocek', label: 'Гёджек (марины)' },
    { value: 'marmaris', label: 'Мармарис / Ичмелер' },
    { value: 'dalyan', label: 'Дальян' },
    { value: 'koycegiz', label: 'Кёйджегиз' },
    { value: 'dacha', label: 'Датча' },
    { value: 'kas', label: 'Каш / Калкан' },
  ],
  en: [
    { value: 'dalaman', label: 'Dalaman / Airport DLM' },
    { value: 'fethiye', label: 'Fethiye / Ölüdeniz' },
    { value: 'gocek', label: 'Göcek (Marinas)' },
    { value: 'marmaris', label: 'Marmaris / İçmeler' },
    { value: 'dalyan', label: 'Dalyan' },
    { value: 'koycegiz', label: 'Köyceğiz' },
    { value: 'dacha', label: 'Datça' },
    { value: 'kas', label: 'Kaş / Kalkan' },
  ],
  de: [
    { value: 'dalaman', label: 'Dalaman / Flughafen DLM' },
    { value: 'fethiye', label: 'Fethiye / Ölüdeniz' },
    { value: 'gocek', label: 'Göcek (Marinas)' },
    { value: 'marmaris', label: 'Marmaris / İçmeler' },
    { value: 'dalyan', label: 'Dalyan' },
    { value: 'koycegiz', label: 'Köyceğiz' },
    { value: 'dacha', label: 'Datça' },
    { value: 'kas', label: 'Kaş / Kalkan' },
  ],
  tr: [
    { value: 'dalaman', label: 'Dalaman / Havalimanı DLM' },
    { value: 'fethiye', label: 'Fethiye / Ölüdeniz' },
    { value: 'gocek', label: 'Göcek (Marinalar)' },
    { value: 'marmaris', label: 'Marmaris / İçmeler' },
    { value: 'dalyan', label: 'Dalyan' },
    { value: 'koycegiz', label: 'Köyceğiz' },
    { value: 'dacha', label: 'Datça' },
    { value: 'kas', label: 'Kaş / Kalkan' },
  ],
};

const FORM_COPY: Record<
  LocaleCode,
  {
    badge: string;
    defaultTitles: Record<LeadFormCategory, string>;
    defaultSubtitles: Record<LeadFormCategory, string>;
    nameLabel: string;
    namePlaceholder: string;
    contactLabel: string;
    contactPlaceholder: string;
    resortLabel: string;
    datesLabel: string;
    datesPlaceholder: string;
    guestsLabel: string;
    guestsPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: Record<LeadFormCategory, string>;
    consentPrefix: string;
    privacyLink: string;
    submitBtn: string;
    submittingBtn: string;
    successTitle: string;
    successBody: string;
    ticketLabel: string;
    backupMailBtn: string;
    sendAnotherBtn: string;
    errorRequired: string;
    errorServer: string;
  }
> = {
  ru: {
    badge: 'ПРЯМАЯ ЗАЯВКА В РЕДАКЦИЮ / ПАРТНЁРАМ',
    defaultTitles: {
      transfer: 'Запросить индивидуальный трансфер из аэропорта Даламан (DLM)',
      yacht: 'Запрос на подбор яхты, гулета или шкипера в Гёджеке / Фетхие',
      fishing: 'Заявка на выход в море: рыбалка на тунца или дайвинг-тур',
      real_estate: 'Запрос консультации по недвижимости и проверке TAPU',
      general: 'Отправить быстрый запрос команде Dalaman Guide',
    },
    defaultSubtitles: {
      transfer: 'Оставьте рейс, направление и количество пассажиров — подскажем актуальную стоимость или передадим проверенному лицензированному перевозчику.',
      yacht: 'Укажите ориентировочные даты, размер компании и желаемый формат (дневная прогулка, парусник или гулет с командой).',
      fishing: 'Уточните курорт выхода, желаемые даты и состав группы — сориентируем по свободным бортам и сезонным правилам.',
      real_estate: 'Опишите район и задачу (покупка для ВНЖ, инвестиции или долгосрочная аренда) без спама от навязчивых агентств.',
      general: 'Сообщение уйдёт напрямую команде портала без переходов в почтовый клиент.',
    },
    nameLabel: 'Ваше имя *',
    namePlaceholder: 'Например, Алексей',
    contactLabel: 'Email, Telegram или WhatsApp для ответа *',
    contactPlaceholder: '@username, +90... или email@example.com',
    resortLabel: 'Курорт / точка старта',
    datesLabel: 'Даты (ориентировочно)',
    datesPlaceholder: 'Например, 15–22 июня',
    guestsLabel: 'Количество человек',
    guestsPlaceholder: 'Например, 4 взрослых',
    messageLabel: 'Детали запроса *',
    messagePlaceholder: {
      transfer: 'Номер рейса, отель или адрес, нужно ли детское кресло...',
      yacht: 'Формат (день/неделя), нужен ли капитан, пожелания по маршруту...',
      fishing: 'Рыбалка на тунца или дайвинг, уровень подготовки, количество участников...',
      real_estate: 'Бюджет, район (Даламан, Фетхие, Гёджек, Каш), цель покупки/аренды...',
      general: 'Опишите ваш вопрос, правку или предложение о сотрудничестве...',
    },
    consentPrefix: 'Согласен с обработкой обращения согласно',
    privacyLink: 'политике конфиденциальности',
    submitBtn: 'Отправить заявку',
    submittingBtn: 'Отправляем...',
    successTitle: 'Заявка принята!',
    successBody: 'Мы получили ваше обращение и ответим по указанному контакту в ближайшее время.',
    ticketLabel: 'Номер обращения:',
    backupMailBtn: 'Продублировать на email',
    sendAnotherBtn: 'Отправить ещё один запрос',
    errorRequired: 'Пожалуйста, заполните имя, контакт, детали запроса и подтвердите согласие.',
    errorServer: 'Не удалось отправить форму. Попробуйте ещё раз или напишите нам на email.',
  },
  en: {
    badge: 'DIRECT INQUIRY TO PORTAL DESK',
    defaultTitles: {
      transfer: 'Request a Private Transfer Quote from Dalaman Airport (DLM)',
      yacht: 'Inquire About a Yacht, Gulet or Skippered Charter',
      fishing: 'Request Offshore Tuna Fishing or Diving Availability',
      real_estate: 'Real Estate & TAPU Due Diligence Inquiry',
      general: 'Send a Direct Message to Dalaman Guide',
    },
    defaultSubtitles: {
      transfer: 'Share your flight arrival, resort destination, and group size to receive transparent pricing or connect with a licensed DLM carrier.',
      yacht: 'Tell us your preferred dates, crew size, and format (day boat, bareboat sailboat, or crewed gulet).',
      fishing: 'Specify your departure marina, dates, and group size for seasonal offshore availability.',
      real_estate: 'Describe your target district and goal (residency purchase, villa investment, or long-term rental).',
      general: 'Your message goes straight to our editorial team without leaving this page.',
    },
    nameLabel: 'Your Name *',
    namePlaceholder: 'e.g. Sarah',
    contactLabel: 'Reply Contact (Email, Telegram or WhatsApp) *',
    contactPlaceholder: 'email@example.com or @username',
    resortLabel: 'Resort / Departure Hub',
    datesLabel: 'Preferred Dates',
    datesPlaceholder: 'e.g. 12–19 July',
    guestsLabel: 'Party Size',
    guestsPlaceholder: 'e.g. 4 guests',
    messageLabel: 'Request Details *',
    messagePlaceholder: {
      transfer: 'Flight number, hotel/villa area, luggage or child seat needs...',
      yacht: 'Day charter or Sat–Sat week, skipper needed, cabin count...',
      fishing: 'Tuna trolling or scuba diving, experience level, departure port...',
      real_estate: 'Target area (Dalaman, Göcek, Fethiye, Kaş), budget range, purpose...',
      general: 'How can our editorial or local team help you?',
    },
    consentPrefix: 'I agree to the processing of this inquiry under the',
    privacyLink: 'Privacy Policy',
    submitBtn: 'Send Request',
    submittingBtn: 'Sending...',
    successTitle: 'Request Received!',
    successBody: 'Thank you — our desk has logged your inquiry and will reply via your preferred contact.',
    ticketLabel: 'Reference ID:',
    backupMailBtn: 'Also send via Email',
    sendAnotherBtn: 'Send another inquiry',
    errorRequired: 'Please complete your name, contact, message, and accept the privacy notice.',
    errorServer: 'Could not submit the form right now. Please retry or use our direct email below.',
  },
  de: {
    badge: 'DIREKTE ANFRAGE AN DIE REDAKTION',
    defaultTitles: {
      transfer: 'Privaten Flughafentransfer ab Dalaman (DLM) anfragen',
      yacht: 'Unverbindliche Anfrage für Yacht-, Gulet- oder Skipper-Charter',
      fishing: 'Verfügbarkeit für Hochseeangeln oder Tauchausflug anfragen',
      real_estate: 'Beratungsanfrage zu Immobilien & TAPU-Prüfung',
      general: 'Direktnachricht an das Dalaman-Guide-Team',
    },
    defaultSubtitles: {
      transfer: 'Nennen Sie Flugdaten, Zielort und Personenzahl für ein transparentes Angebot lizenzierter DLM-Anbieter.',
      yacht: 'Teilen Sie Ihren Wunschzeitraum, die Crew-Größe und das gewünschte Format mit.',
      fishing: 'Geben Sie Hafen, Reisedaten und Teilnehmerzahl für aktuelle Boot-Verfügbarkeiten an.',
      real_estate: 'Beschreiben Sie Wunschregion und Ziel (Kauf, Ikamet oder Langzeitmiete).',
      general: 'Ihre Nachricht geht direkt an unsere Redaktion, ohne Ihr E-Mail-Programm zu öffnen.',
    },
    nameLabel: 'Ihr Name *',
    namePlaceholder: 'z. B. Lukas',
    contactLabel: 'Kontakt für Rückantwort (E-Mail, Telegram oder WhatsApp) *',
    contactPlaceholder: 'name@beispiel.de oder @username',
    resortLabel: 'Urlaubsort / Abfahrtshafen',
    datesLabel: 'Wunschdaten',
    datesPlaceholder: 'z. B. 10.–17. September',
    guestsLabel: 'Personenzahl',
    guestsPlaceholder: 'z. B. 4 Personen',
    messageLabel: 'Details Ihrer Anfrage *',
    messagePlaceholder: {
      transfer: 'Flugnummer, Hotel/Adresse, Kindersitzbedarf...',
      yacht: 'Tagestour oder Wochencharter, mit/ohne Skipper, Kabinen...',
      fishing: 'Thunfisch-Charter oder Tauchen, Erfahrungsstand...',
      real_estate: 'Region (Dalaman, Göcek, Fethiye, Kaş), Budgetrahmen...',
      general: 'Ihr Anliegen, Korrekturhinweis oder Kooperationsvorschlag...',
    },
    consentPrefix: 'Ich stimme der Bearbeitung meiner Anfrage gemäß der',
    privacyLink: 'Datenschutzerklärung',
    submitBtn: 'Anfrage senden',
    submittingBtn: 'Wird gesendet...',
    successTitle: 'Anfrage eingegangen!',
    successBody: 'Vielen Dank – wir haben Ihre Nachricht gespeichert und melden uns zeitnah über Ihren Kontakt.',
    ticketLabel: 'Vorgangsnummer:',
    backupMailBtn: 'Zusätzlich per E-Mail senden',
    sendAnotherBtn: 'Weitere Anfrage senden',
    errorRequired: 'Bitte füllen Sie Name, Kontakt und Nachricht aus und bestätigen Sie den Datenschutz.',
    errorServer: 'Senden fehlgeschlagen. Bitte versuchen Sie es erneut oder schreiben Sie uns per E-Mail.',
  },
  tr: {
    badge: 'DOĞRUDAN EDİTÖR / HİZMET TALEBİ',
    defaultTitles: {
      transfer: 'Dalaman Havalimanı (DLM) Özel Transfer Talebi',
      yacht: 'Göcek / Fethiye Yat, Gulet veya Kaptanlı Tekne Talebi',
      fishing: 'Açık Deniz Orkinos Avı veya Dalış Turu Talebi',
      real_estate: 'Gayrimenkul ve TAPU İnceleme Danışmanlık Talebi',
      general: 'Dalaman Guide Ekibine Hızlı Mesaj Gönderin',
    },
    defaultSubtitles: {
      transfer: 'Uçuş bilgisi, gidilecek bölge ve kişi sayısını paylaşın; lisanslı DLM taşıyıcıları hakkında bilgi iletelim.',
      yacht: 'Tarih aralığı, kişi sayısı ve formatı (günlük tur, yelkenli veya gulet) belirtin.',
      fishing: 'Çıkış limanı, tarih ve grup büyüklüğünü yazarak sezon uygunluğunu öğrenin.',
      real_estate: 'İlgilendiğiniz ilçe ve bütçe/amaç bilgisini paylaşın.',
      general: 'Mesajınız e-posta istemcisi açmadan doğrudan yayın masamıza ulaşır.',
    },
    nameLabel: 'Adınız *',
    namePlaceholder: 'Örn. Mehmet',
    contactLabel: 'Yanıt İletişimi (E-posta, Telegram veya WhatsApp) *',
    contactPlaceholder: 'ornek@mail.com veya +90...',
    resortLabel: 'Bölge / Kalkış Noktası',
    datesLabel: 'Tarihler',
    datesPlaceholder: 'Örn. 15–22 Temmuz',
    guestsLabel: 'Kişi Sayısı',
    guestsPlaceholder: 'Örn. 4 kişi',
    messageLabel: 'Talep Detayları *',
    messagePlaceholder: {
      transfer: 'Uçuş kodu, otel/konum, çocuk koltuğu ihtiyacı...',
      yacht: 'Günlük veya haftalık tur, kaptan tercihi, kabin sayısı...',
      fishing: 'Orkinos avı veya tüplü dalış, deneyim seviyesi...',
      real_estate: 'Bölge (Dalaman, Göcek, Fethiye, Kaş), bütçe aralığı...',
      general: 'Sorunuz, düzeltme öneriniz veya iş birliği talebiniz...',
    },
    consentPrefix: 'Talebin işlenmesini şu kapsamda onaylıyorum:',
    privacyLink: 'Gizlilik Politikası',
    submitBtn: 'Talebi Gönder',
    submittingBtn: 'Gönderiliyor...',
    successTitle: 'Talebiniz Alındı!',
    successBody: 'Mesajınız kaydedildi; belirttiğiniz iletişim kanalından en kısa sürede dönüş yapılacaktır.',
    ticketLabel: 'Başvuru Kodu:',
    backupMailBtn: 'E-posta ile de gönder',
    sendAnotherBtn: 'Yeni bir talep gönder',
    errorRequired: 'Lütfen adınızı, iletişim bilginizi, mesajınızı doldurun ve gizlilik onayını işaretleyin.',
    errorServer: 'Form şu anda gönderilemedi. Lütfen tekrar deneyin veya doğrudan e-posta kullanın.',
  },
};

export default function LeadRequestForm({
  locale,
  category,
  defaultResort = 'dalaman',
  title,
  subtitle,
}: LeadRequestFormProps) {
  const activeLocale = resolveLocale(locale);
  const t = FORM_COPY[activeLocale];
  const resorts = RESORT_OPTIONS[activeLocale];

  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [resort, setResort] = useState(defaultResort);
  const [dates, setDates] = useState('');
  const [guests, setGuests] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState('');
  const [consent, setConsent] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [ticketId, setTicketId] = useState('');

  const showTripFields = category === 'transfer' || category === 'yacht' || category === 'fishing';
  const showResortField = category !== 'general';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (name.trim().length < 2 || contact.trim().length < 4 || message.trim().length < 5 || !consent) {
      setErrorMsg(t.errorRequired);
      return;
    }

    setSubmitting(true);
    try {
      const pagePath = typeof window !== 'undefined' ? window.location.pathname : '';
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          category,
          name: name.trim(),
          contact: contact.trim(),
          resort: showResortField ? resort : undefined,
          dates: showTripFields ? dates.trim() : undefined,
          guests: showTripFields ? guests.trim() : undefined,
          message: message.trim(),
          locale: activeLocale,
          pagePath,
          website,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data?.ok) {
        setErrorMsg(data?.error || t.errorServer);
        return;
      }

      setTicketId(data.id || 'DL-OK');
      if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
        window.gtag('event', 'generate_lead', {
          lead_category: category,
          locale: activeLocale,
          page_path: pagePath,
        });
      }
    } catch {
      setErrorMsg(t.errorServer);
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setTicketId('');
    setMessage('');
    setDates('');
    setGuests('');
    setErrorMsg('');
  };

  const backupMailHref = `mailto:${SITE_CONFIG.contactEmail}?subject=${encodeURIComponent(
    `[dalaman.info] ${category.toUpperCase()} inquiry${ticketId ? ` (${ticketId})` : ''}`
  )}&body=${encodeURIComponent(
    `Name: ${name}\nContact: ${contact}\nResort: ${resort}\nMessage:\n${message}`
  )}`;

  return (
    <section className="rounded-3xl bg-white border border-slate-200 shadow-sm p-6 md:p-8 space-y-5">
      <div className="space-y-2 max-w-3xl">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-50 border border-cyan-200 text-cyan-800 text-[10px] font-extrabold uppercase tracking-widest">
          <FaPaperPlane size={10} />
          <span>{t.badge}</span>
        </span>
        <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
          {title || t.defaultTitles[category]}
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          {subtitle || t.defaultSubtitles[category]}
        </p>
      </div>

      {ticketId ? (
        <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-6 space-y-4">
          <div className="flex items-start gap-3">
            <FaCheckCircle className="text-emerald-600 shrink-0 mt-0.5" size={20} />
            <div className="space-y-1">
              <h3 className="text-base font-extrabold text-emerald-950">{t.successTitle}</h3>
              <p className="text-xs sm:text-sm text-emerald-900 leading-relaxed">{t.successBody}</p>
              <p className="text-xs font-bold text-emerald-800 pt-1">
                {t.ticketLabel}{' '}
                <span className="px-2 py-0.5 rounded bg-white border border-emerald-200 font-mono">
                  {ticketId}
                </span>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5 pt-1">
            <a
              href={backupMailHref}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-emerald-100/60 border border-emerald-200 text-emerald-900 text-xs font-bold transition-colors"
            >
              <FaEnvelope size={11} />
              <span>{t.backupMailBtn}</span>
            </a>
            <button
              type="button"
              onClick={resetForm}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors"
            >
              {t.sendAnotherBtn}
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Скрытое поле honeypot от спам-ботов */}
          <div className="hidden" aria-hidden="true">
            <label>
              Website
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
              />
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-700">{t.nameLabel}</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t.namePlaceholder}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-cyan-500 focus:outline-none text-sm text-slate-900"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-700">{t.contactLabel}</label>
              <input
                type="text"
                required
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder={t.contactPlaceholder}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-cyan-500 focus:outline-none text-sm text-slate-900"
              />
            </div>
          </div>

          {(showResortField || showTripFields) && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {showResortField && (
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700">{t.resortLabel}</label>
                  <select
                    value={resort}
                    onChange={(e) => setResort(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-cyan-500 focus:outline-none text-sm text-slate-900"
                  >
                    {resorts.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {showTripFields && (
                <>
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-700">{t.datesLabel}</label>
                    <input
                      type="text"
                      value={dates}
                      onChange={(e) => setDates(e.target.value)}
                      placeholder={t.datesPlaceholder}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-cyan-500 focus:outline-none text-sm text-slate-900"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-700">{t.guestsLabel}</label>
                    <input
                      type="text"
                      value={guests}
                      onChange={(e) => setGuests(e.target.value)}
                      placeholder={t.guestsPlaceholder}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-cyan-500 focus:outline-none text-sm text-slate-900"
                    />
                  </div>
                </>
              )}
            </div>
          )}

          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-700">{t.messageLabel}</label>
            <textarea
              rows={3}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={t.messagePlaceholder[category]}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-cyan-500 focus:outline-none text-sm text-slate-900"
            />
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
            <label className="inline-flex items-start gap-2.5 text-xs text-slate-600 cursor-pointer">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-0.5 rounded text-cyan-600 focus:ring-cyan-500"
              />
              <span>
                {t.consentPrefix}{' '}
                <Link
                  href={`/${activeLocale}/privacy`}
                  className="font-bold text-cyan-700 hover:underline"
                >
                  {t.privacyLink}
                </Link>
                .
              </span>
            </label>

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-cyan-600 hover:bg-cyan-700 disabled:opacity-60 text-white text-xs font-extrabold uppercase tracking-wider transition-colors shadow-sm shrink-0"
            >
              <FaShieldAlt size={12} />
              <span>{submitting ? t.submittingBtn : t.submitBtn}</span>
            </button>
          </div>

          {errorMsg && (
            <div className="rounded-xl bg-rose-50 border border-rose-200 px-4 py-3 text-xs font-bold text-rose-800 flex items-center gap-2">
              <FaExclamationTriangle className="shrink-0" size={13} />
              <span>{errorMsg}</span>
            </div>
          )}
        </form>
      )}
    </section>
  );
}
