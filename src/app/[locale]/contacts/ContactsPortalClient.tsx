'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  FaArrowRight,
  FaCheck,
  FaCopy,
  FaEnvelope,
  FaFileContract,
  FaHandshake,
  FaInfoCircle,
  FaMedkit,
  FaPenFancy,
  FaPhoneAlt,
  FaShieldAlt,
} from 'react-icons/fa';
import { SITE_CONFIG } from '@/lib/site-config';
import LeadRequestForm from '@/app/components/LeadRequestForm';

type LocaleCode = 'ru' | 'en' | 'de' | 'tr';

interface ContactsPortalClientProps {
  locale: string;
}

interface TopicOption {
  id: 'correction' | 'partnership' | 'projects' | 'legal';
  badge: string;
  title: string;
  desc: string;
  subject: string;
  body: string;
}

function resolveContactsLocale(locale?: string): LocaleCode {
  if (locale === 'ru' || locale === 'en' || locale === 'de' || locale === 'tr') {
    return locale;
  }
  return 'en';
}

const COPY: Record<
  LocaleCode,
  {
    directEyebrow: string;
    directTitle: string;
    directLead: string;
    emailLabel: string;
    copyBtn: string;
    copiedBtn: string;
    writeBtn: string;
    responseNote: string;
    topicsHeading: string;
    topicsHint: string;
    selectedPreviewLabel: string;
    topics: TopicOption[];
    policyTitle: string;
    policyBullets: string[];
    privacyBtn: string;
    emergencyEyebrow: string;
    emergencyTitle: string;
    emergencyDesc: string;
    usefulContactsBtn: string;
    pharmaciesBtn: string;
  }
> = {
  ru: {
    directEyebrow: 'Единый канал связи с редакцией',
    directTitle: 'Электронная почта Dalaman Guide',
    directLead:
      'Мы не публикуем вымышленные телефоны или сторонние мессенджеры: все редакционные, партнёрские и технические обращения принимаются по официальному email портала.',
    emailLabel: 'Редакционный и партнёрский email',
    copyBtn: 'Скопировать email',
    copiedBtn: 'Скопировано',
    writeBtn: 'Написать письмо с выбранной темой',
    responseNote: 'Обычно отвечаем в течение 24–48 часов (на русском и английском языках).',
    topicsHeading: 'Выберите тему письма — мы подготовим заголовок',
    topicsHint: 'Нажмите на подходящий сценарий, затем нажмите «Написать письмо» ниже.',
    selectedPreviewLabel: 'Тема письма:',
    topics: [
      {
        id: 'correction',
        badge: 'Фактчек и цены',
        title: 'Обновить данные или расписание',
        desc: 'Сообщить о новом расписании Havaş/MUTTAŞ, изменении тарифов музеев, дорог или опечатки в гиде.',
        subject: '[dalaman.info] Обновление данных / фактчек',
        body: 'Здравствуйте!\n\nСтраница на сайте:\nЧто нужно обновить или уточнить:\nИсточник (если есть):',
      },
      {
        id: 'partnership',
        badge: 'Локальный бизнес',
        title: 'Партнёрство (яхты, дайвинг, гиды, отели)',
        desc: 'Размещение лицензированных туроператоров TÜRSAB, шкиперов, дайв-центров TSSF/PADI и локальных сервисов.',
        subject: '[dalaman.info] Партнёрство и размещение сервиса',
        body: 'Здравствуйте!\n\nНазвание компании / имя:\nГород / марина (Даламан, Фетхие, Гёчек, Мармарис, Каш, Датча):\nУслуга и номер лицензии (TÜRSAB / TSSF / др.):\nСайт или контакты для проверки:',
      },
      {
        id: 'projects',
        badge: 'Медиа',
        title: 'Спецпроекты и редакция',
        desc: 'Предложения по контенту, фотосъёмке побережья, путеводителям и совместным проектам.',
        subject: '[dalaman.info] Спецпроект / редакционный запрос',
        body: 'Здравствуйте!\n\nСуть предложения:\n',
      },
      {
        id: 'legal',
        badge: 'Право и GDPR',
        title: 'Правовые вопросы и конфиденциальность',
        desc: 'Запросы по персональным данным, авторским правам на материалы или удалению информации.',
        subject: '[dalaman.info] Правовой запрос / Privacy',
        body: 'Здравствуйте!\n\nURL страницы:\nСуть обращения:',
      },
    ],
    policyTitle: 'Принципы работы редакции и прозрачность',
    policyBullets: [
      'Все обзоры курортов, пляжей, маршрутов и правил Турции 2026 года бесплатны для читателей и без платного доступа.',
      'Ссылки на авиабилеты, трансферы, автопрокат, отели и экскурсии не увеличивают цену бронирования для путешественника.',
      'Мы не продаём персональные данные пользователей и не передаём контакты третьим лицам без согласия.',
    ],
    privacyBtn: 'Политика конфиденциальности',
    emergencyEyebrow: 'Ищете телефоны в Турции?',
    emergencyTitle: 'Экстренные номера 112, дежурные аптеки и консульства собраны в отдельном справочнике',
    emergencyDesc:
      'Если вам нужна скорая помощь, полиция (112), круглосуточная дежурная аптека Nöbetçi Eczane или телефоны консульств на побережье — переходите в наш актуальный справочник путешественника.',
    usefulContactsBtn: 'Открыть «Полезные контакты (112 / Консульства)»',
    pharmaciesBtn: 'Найти дежурную аптеку (Nöbetçi Eczane)',
  },
  en: {
    directEyebrow: 'Official Editorial Desk',
    directTitle: 'Contact Dalaman Guide by Email',
    directLead:
      'We intentionally avoid placeholder phone numbers or unverified messengers: all editorial updates, partnerships, and legal inquiries go directly to our official portal email.',
    emailLabel: 'Editorial & Partnership Email',
    copyBtn: 'Copy email',
    copiedBtn: 'Copied',
    writeBtn: 'Open Email Draft',
    responseNote: 'Typical reply window: 24–48 hours (English & Russian).',
    topicsHeading: 'Pick an inquiry topic to pre-fill your email subject',
    topicsHint: 'Select one option below and click "Open Email Draft".',
    selectedPreviewLabel: 'Subject preview:',
    topics: [
      {
        id: 'correction',
        badge: 'Fact-Check',
        title: 'Report Updated Fares or Schedules',
        desc: 'Flag new Havaş/MUTTAŞ times, museum ticket changes, road closures, or guide corrections.',
        subject: '[dalaman.info] Data Correction / Update',
        body: 'Hello,\n\nPage URL:\nDetails to update:\nSource link (optional):',
      },
      {
        id: 'partnership',
        badge: 'Local Operators',
        title: 'Partnership (Yachts, Diving, Guides)',
        desc: 'Listing inquiries for TÜRSAB agencies, skippers, TSSF/PADI dive centers, and regional services.',
        subject: '[dalaman.info] Regional Partnership Inquiry',
        body: 'Hello,\n\nBusiness / Captain name:\nArea (Dalaman, Fethiye, Göcek, Marmaris, Kaş, Datça):\nLicense (TÜRSAB / TSSF):\nWebsite:',
      },
      {
        id: 'projects',
        badge: 'Editorial',
        title: 'Media & Collaborations',
        desc: 'Coastal photography, destination features, and editorial collaborations.',
        subject: '[dalaman.info] Editorial / Media Collaboration',
        body: 'Hello,\n\nProposal summary:\n',
      },
      {
        id: 'legal',
        badge: 'Legal & Privacy',
        title: 'Privacy, Copyright & Legal Notices',
        desc: 'GDPR requests, image attribution, or content removal inquiries.',
        subject: '[dalaman.info] Legal / Privacy Request',
        body: 'Hello,\n\nRelevant URL:\nRequest details:',
      },
    ],
    policyTitle: 'Editorial Standards & Transparency',
    policyBullets: [
      'Every beach guide, 3D coastal atlas, and 2026 logistics hub remains free for readers without paywalls.',
      'Partner links for flights, transfers, car rentals, hotels, and tours never add markups to checkout prices.',
      'We never list fake WhatsApp brokers or sell traveler inquiries to third parties.',
    ],
    privacyBtn: 'Privacy Policy',
    emergencyEyebrow: 'Need Local Emergency Help in Turkey?',
    emergencyTitle: '112 Emergency Numbers, 24/7 Duty Pharmacies & Consulates Live in One Directory',
    emergencyDesc:
      'For urgent medical aid, Jandarma/Police (112), live Muğla & Antalya duty pharmacy rosters (Nöbetçi Eczane), or embassy hotlines, use our dedicated Useful Contacts directory.',
    usefulContactsBtn: 'Open Useful Contacts (112 & Consulates)',
    pharmaciesBtn: 'Check 24/7 Duty Pharmacies',
  },
  de: {
    directEyebrow: 'Offizielle Redaktion',
    directTitle: 'Kontakt per E-Mail an Dalaman Guide',
    directLead:
      'Wir verzichten bewusst auf Platzhalter-Telefonnummern: Alle Redaktions-, Partner- und Rechtshinweise erreichen uns direkt über die offizielle Portal-E-Mail.',
    emailLabel: 'Redaktions- & Partner-E-Mail',
    copyBtn: 'E-Mail kopieren',
    copiedBtn: 'Kopiert',
    writeBtn: 'E-Mail-Entwurf öffnen',
    responseNote: 'Antwortzeit in der Regel 24–48 Stunden.',
    topicsHeading: 'Thema wählen – Betreff wird automatisch vorbereitet',
    topicsHint: 'Wählen Sie eine Kategorie und klicken Sie unten auf „E-Mail-Entwurf öffnen“.',
    selectedPreviewLabel: 'Betreff:',
    topics: [
      {
        id: 'correction',
        badge: 'Faktencheck',
        title: 'Preise oder Fahrpläne aktualisieren',
        desc: 'Neue Havaş/MUTTAŞ-Zeiten, Eintrittspreise oder Korrekturen im Guide melden.',
        subject: '[dalaman.info] Daten-Update / Korrektur',
        body: 'Hallo,\n\nSeiten-URL:\nÄnderungshinweis:\nQuelle:',
      },
      {
        id: 'partnership',
        badge: 'Partner',
        title: 'Kooperation (Yachten, Tauchen, Guides)',
        desc: 'Für lizenzierte TÜRSAB-Agenturen, Skipper, TSSF/PADI-Tauchbasen und lokale Anbieter.',
        subject: '[dalaman.info] Partnerschaftsanfrage',
        body: 'Hallo,\n\nFirma / Name:\nRegion:\nLizenznummer (TÜRSAB / TSSF):\nWebsite:',
      },
      {
        id: 'projects',
        badge: 'Medien',
        title: 'Redaktionelle Projekte',
        desc: 'Anfragen zu Reportagen, Fotografie und redaktionellen Kooperationen.',
        subject: '[dalaman.info] Redaktionelle Anfrage',
        body: 'Hallo,\n\nIhr Anliegen:\n',
      },
      {
        id: 'legal',
        badge: 'Recht & DSGVO',
        title: 'Datenschutz & Urheberrecht',
        desc: 'Anfragen zu Datenschutz, Bildrechten oder rechtlichen Hinweisen.',
        subject: '[dalaman.info] Rechtliches / Datenschutz',
        body: 'Hallo,\n\nBetroffene URL:\nAnliegen:',
      },
    ],
    policyTitle: 'Redaktionelle Prinzipien',
    policyBullets: [
      'Alle Küstenguides, 3D-Karten und Logistikrechner stehen kostenlos ohne Bezahlschranke bereit.',
      'Partnerlinks zu Flügen, Transfers, Mietwagen und Hotels verursachen keinerlei Preisaufschläge.',
      'Keine Weitergabe von Kontaktdaten an anonyme Vermittler.',
    ],
    privacyBtn: 'Datenschutzerklärung',
    emergencyEyebrow: 'Notruf oder Apotheke vor Ort gesucht?',
    emergencyTitle: 'Notruf 112, Notapotheken & Konsulate finden Sie gebündelt im Verzeichnis',
    emergencyDesc:
      'Für Polizei/Rettungsdienst (112), geöffnete Nachtapotheken (Nöbetçi Eczane) in Muğla & Kaş oder Botschaftsnummern nutzen Sie unser aktuelles Kontaktverzeichnis.',
    usefulContactsBtn: 'Nützliche Kontakte (112 & Konsulate)',
    pharmaciesBtn: 'Notdienst-Apotheken prüfen',
  },
  tr: {
    directEyebrow: 'Resmi Yayın Masası',
    directTitle: 'Dalaman Guide İle E-Posta İletişimi',
    directLead:
      'Sahte telefon numaraları yerine tüm editörlük, iş ortaklığı ve yasal bildirimleri doğrudan resmi e-posta adresimiz üzerinden kabul ediyoruz.',
    emailLabel: 'Editörlük ve İş Birliği E-Postası',
    copyBtn: 'E-postayı kopyala',
    copiedBtn: 'Kopyalandı',
    writeBtn: 'Seçili Konuyla E-Posta Gönder',
    responseNote: 'Genellikle 24–48 saat içinde dönüş yapıyoruz.',
    topicsHeading: 'Konu seçin, e-posta başlığını sizin için hazırlayalım',
    topicsHint: 'Aşağıdan uygun başlığı seçip e-posta düğmesine tıklayın.',
    selectedPreviewLabel: 'Konu başlığı:',
    topics: [
      {
        id: 'correction',
        badge: 'Güncelleme',
        title: 'Fiyat veya Sefer Saati Bildir',
        desc: 'Havaş/MUTTAŞ saatleri, müze ücretleri veya rehber düzeltmeleri hakkında bilgi paylaşın.',
        subject: '[dalaman.info] İçerik Güncelleme / Düzeltme',
        body: 'Merhaba,\n\nSayfa adresi:\nGüncellenecek bilgi:\nKaynak:',
      },
      {
        id: 'partnership',
        badge: 'İş Birliği',
        title: 'Partner Başvurusu (Yat, Dalış, Rehber)',
        desc: 'TÜRSAB belgeli acenteler, kaptanlar, TSSF/PADI dalış merkezleri ve yerel işletmeler için.',
        subject: '[dalaman.info] Yerel İş Ortaklığı Başvurusu',
        body: 'Merhaba,\n\nŞirket / Kişi adı:\nBölge:\nBelge no (TÜRSAB / TSSF):\nWeb sitesi:',
      },
      {
        id: 'projects',
        badge: 'Medya',
        title: 'Özel Projeler ve Basın',
        desc: 'Fotoğraf çekimleri, bölge tanıtımları ve yayın iş birlikleri.',
        subject: '[dalaman.info] Medya / Özel Proje',
        body: 'Merhaba,\n\nÖneriniz:\n',
      },
      {
        id: 'legal',
        badge: 'Hukuk ve KVKK',
        title: 'Gizlilik, Telif ve Yasal Talepler',
        desc: 'Kişisel veriler, fotoğraf hakları ve içerik bildirimleri.',
        subject: '[dalaman.info] Yasal / Gizlilik Bildirimi',
        body: 'Merhaba,\n\nİlgili adres:\nTalep detayı:',
      },
    ],
    policyTitle: 'Yayın İlkelerimiz ve Şeffaflık',
    policyBullets: [
      'Tüm kıyı rehberleri, haritalar ve 2026 lojistik hesaplayıcıları okurlar için tamamen ücretsizdir.',
      'Uçak, transfer, araç kiralama ve otel bağlantıları rezervasyon fiyatına hiçbir ek komisyon yansıtmaz.',
      'Kullanıcı bilgileri üçüncü taraflarla paylaşılmaz ve sahte aracı numaralara yönlendirilmez.',
    ],
    privacyBtn: 'Gizlilik Politikası',
    emergencyEyebrow: 'Türkiye İçi Acil Numaralar mı Lazım?',
    emergencyTitle: '112 Acil Hatları, Nöbetçi Eczaneler ve Konsolosluklar Tek Rehberde',
    emergencyDesc:
      'Ambulans, polis (112), Muğla ve Kaş güncel nöbetçi eczane listeleri ve konsolosluk telefonları için Faydalı İletişim Rehberimizi kullanın.',
    usefulContactsBtn: 'Faydalı İletişim (112 / Konsolosluklar)',
    pharmaciesBtn: 'Nöbetçi Eczane Sorgula',
  },
};

export default function ContactsPortalClient({ locale }: ContactsPortalClientProps) {
  const activeLocale = resolveContactsLocale(locale);
  const t = COPY[activeLocale];

  const [selectedTopicId, setSelectedTopicId] = useState<TopicOption['id']>('correction');
  const [copied, setCopied] = useState(false);

  const selectedTopic = useMemo(
    () => t.topics.find((item) => item.id === selectedTopicId) ?? t.topics[0],
    [t.topics, selectedTopicId],
  );

  const mailtoHref = useMemo(() => {
    const subject = encodeURIComponent(selectedTopic.subject);
    const body = encodeURIComponent(selectedTopic.body);
    return `mailto:${SITE_CONFIG.contactEmail}?subject=${subject}&body=${body}`;
  }, [selectedTopic]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.contactEmail);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback ignored if clipboard permissions are blocked
    }
  };

  return (
    <div className="space-y-10 md:space-y-12">
      {/* MAIN EMAIL CARD + TOPIC SELECTOR (LIGHT PALETTE) */}
      <section className="rounded-3xl bg-gradient-to-br from-sky-50/90 via-white to-cyan-50/70 border border-sky-200/80 shadow-sm p-6 md:p-8 space-y-7">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Official Email Box */}
          <div className="lg:col-span-5 rounded-2xl bg-white border border-cyan-200 p-6 flex flex-col justify-between gap-5 shadow-xs">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-cyan-700">
                <FaEnvelope />
                {t.directEyebrow}
              </span>
              <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">
                {t.directTitle}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{t.directLead}</p>
            </div>

            <div className="space-y-3">
              <div className="rounded-xl bg-sky-50/90 border border-sky-200 p-4 space-y-2">
                <span className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                  {t.emailLabel}
                </span>
                <div className="text-lg sm:text-xl font-black text-cyan-800 break-all">
                  {SITE_CONFIG.contactEmail}
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-slate-50 border border-slate-200 text-xs font-extrabold text-slate-700 transition-colors"
                >
                  {copied ? (
                    <>
                      <FaCheck size={11} className="text-emerald-600" />
                      <span className="text-emerald-700">{t.copiedBtn}</span>
                    </>
                  ) : (
                    <>
                      <FaCopy size={11} className="text-cyan-600" />
                      <span>{t.copyBtn}</span>
                    </>
                  )}
                </button>
              </div>

              <a
                href={mailtoHref}
                className="inline-flex items-center justify-center gap-2 w-full py-3.5 px-5 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white text-xs sm:text-sm font-extrabold transition-colors shadow-xs"
              >
                <FaEnvelope size={13} />
                <span>{t.writeBtn}</span>
              </a>

              <p className="text-[11px] text-slate-500 flex items-center gap-1.5">
                <FaInfoCircle className="text-cyan-600 shrink-0" size={12} />
                <span>{t.responseNote}</span>
              </p>
            </div>
          </div>

          {/* Right: Interactive Email Topic Selector */}
          <div className="lg:col-span-7 rounded-2xl bg-white border border-slate-200 p-6 space-y-5 shadow-xs">
            <div>
              <h3 className="text-lg font-extrabold text-slate-900">{t.topicsHeading}</h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">{t.topicsHint}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {t.topics.map((topic) => {
                const active = topic.id === selectedTopic.id;
                return (
                  <button
                    key={topic.id}
                    type="button"
                    onClick={() => setSelectedTopicId(topic.id)}
                    className={`text-left rounded-2xl p-4 border transition-all flex flex-col justify-between gap-2 ${
                      active
                        ? 'bg-cyan-50/90 border-cyan-500 ring-2 ring-cyan-500/20 shadow-xs'
                        : 'bg-slate-50/70 border-slate-200 hover:border-cyan-300 hover:bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${
                          active
                            ? 'bg-cyan-600 text-white border-cyan-600'
                            : 'bg-white text-slate-600 border-slate-200'
                        }`}
                      >
                        {topic.badge}
                      </span>
                      {topic.id === 'correction' ? (
                        <FaPenFancy size={12} className="text-cyan-600" />
                      ) : topic.id === 'partnership' ? (
                        <FaHandshake size={13} className="text-amber-600" />
                      ) : topic.id === 'projects' ? (
                        <FaEnvelope size={12} className="text-sky-600" />
                      ) : (
                        <FaFileContract size={12} className="text-emerald-600" />
                      )}
                    </div>
                    <div>
                      <h4 className="text-sm font-extrabold text-slate-900">{topic.title}</h4>
                      <p className="text-xs text-slate-600 leading-relaxed mt-1">{topic.desc}</p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="rounded-xl bg-slate-50 border border-slate-200 px-4 py-3 text-xs text-slate-700">
              <span className="font-extrabold text-slate-900">{t.selectedPreviewLabel} </span>
              <code className="font-semibold text-cyan-800">{selectedTopic.subject}</code>
            </div>
          </div>
        </div>
      </section>

      {/* DIRECT ONLINE INQUIRY FORM */}
      <LeadRequestForm locale={activeLocale} category="general" />

      {/* EDITORIAL POLICY + TOURIST EMERGENCY BRIDGE */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className="lg:col-span-6 rounded-3xl bg-white border border-slate-200 p-6 md:p-7 shadow-xs flex flex-col justify-between gap-5">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-emerald-700 text-xs font-extrabold uppercase tracking-wider">
              <FaShieldAlt />
              <span>{t.policyTitle}</span>
            </div>
            <ul className="space-y-3">
              {t.policyBullets.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                  <FaCheck className="text-emerald-600 shrink-0 mt-1" size={12} />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <Link
              href={`/${activeLocale}/privacy`}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-extrabold transition-colors"
            >
              <span>{t.privacyBtn}</span>
              <FaArrowRight size={10} />
            </Link>
          </div>
        </section>

        <section className="lg:col-span-6 rounded-3xl bg-gradient-to-br from-rose-50/70 via-white to-sky-50/80 border border-rose-200/80 p-6 md:p-7 shadow-xs flex flex-col justify-between gap-5">
          <div className="space-y-3">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-rose-700">
              <FaPhoneAlt size={11} />
              <span>{t.emergencyEyebrow}</span>
            </span>
            <h3 className="text-xl font-extrabold text-slate-900 leading-snug">
              {t.emergencyTitle}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {t.emergencyDesc}
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <Link
              href={`/${activeLocale}/articles/useful-contacts`}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white text-xs font-extrabold transition-colors"
            >
              <FaPhoneAlt size={11} />
              <span>{t.usefulContactsBtn}</span>
            </Link>
            <Link
              href={`/${activeLocale}/articles/useful-contacts#duty-pharmacies`}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-white hover:bg-rose-50 border border-rose-200 text-rose-900 text-xs font-extrabold transition-colors"
            >
              <FaMedkit size={12} className="text-rose-600" />
              <span>{t.pharmaciesBtn}</span>
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
