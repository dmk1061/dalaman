'use client';

import React from 'react';
import {
  FaEnvelope,
  FaExternalLinkAlt,
  FaGlobe,
  FaPhoneAlt,
  FaWhatsapp,
} from 'react-icons/fa';
import { SITE_CONFIG } from '@/lib/site-config';
import type { LocaleCode, PartnerContactConfig } from '@/lib/partners/types';

interface PartnerContactDeskProps {
  locale: LocaleCode;
  partnerName: string;
  leadCategory: string;
  resortSlug: string;
  contact: PartnerContactConfig;
  contextTitle?: string;
}

const CONTACT_UI: Record<
  LocaleCode,
  {
    eyebrow: string;
    title: string;
    body: string;
    emailBtn: string;
    emailSubjectPrefix: string;
    emailBodyTemplate: string;
    directNote: string;
    directTitle: string;
    directDesc: string;
    whatsappBtn: string;
    callBtn: string;
    websiteTitle: string;
    websiteBtn: string;
  }
> = {
  ru: {
    eyebrow: 'СВЯЗЬ ПО ДАТАМ И УСЛОВИЯМ',
    title: 'Хотите уточнить свободные недели или детали маршрута?',
    body: 'Напишите прямо на электронную почту редакции — письмо придёт напрямую в наш рабочий ящик (без автоматических форм и потерянных заявок). Укажите примерные даты и число гостей.',
    emailBtn: 'Написать на почту',
    emailSubjectPrefix: 'Запрос по датам:',
    emailBodyTemplate: 'Здравствуйте! Интересуют свободные даты и условия:\n- Даты:\n- Количество гостей:\n- Вопросы:',
    directNote: 'Обращение попадёт напрямую на почту редакции',
    directTitle: 'Прямая связь с капитаном / оператором',
    directDesc:
      'Напишите напрямую в WhatsApp — в сообщение автоматически добавится пометка Dalaman.info.',
    whatsappBtn: 'Написать в WhatsApp',
    callBtn: 'Позвонить',
    websiteTitle: 'Официальный сайт',
    websiteBtn: 'Открыть сайт',
  },
  en: {
    eyebrow: 'DATES & AVAILABILITY INQUIRY',
    title: 'Want to check open weeks or itinerary details?',
    body: 'Send an email directly to our editorial inbox so your inquiry never gets lost—just share your preferred dates, group size, and questions.',
    emailBtn: 'Send Email Inquiry',
    emailSubjectPrefix: 'Date inquiry:',
    emailBodyTemplate: 'Hello! I would like to check availability and details:\n- Preferred dates:\n- Group size:\n- Questions:',
    directNote: 'Messages go straight to our editorial email',
    directTitle: 'Direct Contact',
    directDesc:
      'Message directly via WhatsApp with an automatic Dalaman.info reference tag.',
    whatsappBtn: 'Message on WhatsApp',
    callBtn: 'Call',
    websiteTitle: 'Official Website',
    websiteBtn: 'Visit Website',
  },
  de: {
    eyebrow: 'ANFRAGE ZU TERMINEN & DETAILS',
    title: 'Freie Termine oder Routenwünsche klären?',
    body: 'Schreiben Sie uns direkt per E-Mail – Ihre Nachricht landet unmittelbar in unserem Postfach. Nennen Sie einfach den gewünschten Zeitraum und die Personenanzahl.',
    emailBtn: 'E-Mail senden',
    emailSubjectPrefix: 'Terminanfrage:',
    emailBodyTemplate: 'Hallo! Ich möchte gerne freie Termine und Details anfragen:\n- Wunschzeitraum:\n- Personenzahl:\n- Fragen:',
    directNote: 'Direkte Zustellung an unser Redaktions-Postfach',
    directTitle: 'Direkter Kontakt',
    directDesc:
      'Schreiben Sie direkt per WhatsApp mit automatischem Dalaman.info-Hinweis.',
    whatsappBtn: 'Per WhatsApp schreiben',
    callBtn: 'Anrufen',
    websiteTitle: 'Offizielle Website',
    websiteBtn: 'Website öffnen',
  },
  tr: {
    eyebrow: 'TARİH VE DETAY BİLGİ TALEBİ',
    title: 'Müsait haftaları ve rota detaylarını öğrenmek ister misiniz?',
    body: 'Mesajınızın kaybolmaması için doğrudan editör e-posta adresimize yazabilirsiniz. İletiniz doğrudan gelen kutumuza ulaşır — tarih aralığınızı ve kişi sayınızı paylaşmanız yeterlidir.',
    emailBtn: 'E-Posta Gönder',
    emailSubjectPrefix: 'Tarih talebi:',
    emailBodyTemplate: 'Merhaba, müsait tarihler ve detaylar hakkında bilgi almak istiyorum:\n- Tarih aralığı:\n- Kişi sayısı:\n- Sorular:',
    directNote: 'Mesajınız doğrudan e-posta kutumuza iletilir',
    directTitle: 'Doğrudan İletişim',
    directDesc:
      'WhatsApp üzerinden Dalaman.info referansıyla doğrudan mesaj gönderebilirsiniz.',
    whatsappBtn: 'WhatsApp ile Yaz',
    callBtn: 'Ara',
    websiteTitle: 'Resmî Web Sitesi',
    websiteBtn: 'Siteye Git',
  },
};

export default function PartnerContactDesk({
  locale,
  partnerName,
  contact,
  contextTitle,
}: PartnerContactDeskProps) {
  const ui = CONTACT_UI[locale];
  const displaySubject = contextTitle || partnerName;

  const showDirectWhatsapp =
    contact.mode === 'direct_whatsapp_and_form' && Boolean(contact.whatsappNumber);
  const showWebsite = Boolean(contact.websiteUrl && contact.reciprocalVerified);

  const waHref =
    showDirectWhatsapp && contact.whatsappNumber
      ? `https://wa.me/${contact.whatsappNumber.replace(/[^\d]/g, '')}?text=${encodeURIComponent(
          contact.whatsappPrefill?.[locale] ||
            `Merhaba, Dalaman.info üzerinden yazıyorum (${displaySubject}).`
        )}`
      : '';

  const mailHref = `mailto:${SITE_CONFIG.contactEmail}?subject=${encodeURIComponent(
    `${ui.emailSubjectPrefix} ${displaySubject}`
  )}&body=${encodeURIComponent(ui.emailBodyTemplate)}`;

  return (
    <section id="booking-desk" className="scroll-mt-24 space-y-5">
      {(showDirectWhatsapp || showWebsite) && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {showDirectWhatsapp && (
            <div className="rounded-2xl bg-emerald-50/80 border border-emerald-200 p-5 flex flex-col justify-between gap-4">
              <div>
                <h3 className="text-base font-extrabold text-emerald-950 mb-1">
                  {ui.directTitle}
                </h3>
                <p className="text-xs sm:text-sm text-emerald-900/80 leading-relaxed">
                  {ui.directDesc}
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5">
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold transition-colors shadow-sm"
                >
                  <FaWhatsapp size={14} />
                  <span>{ui.whatsappBtn}</span>
                </a>
                {contact.phoneDisplay && (
                  <a
                    href={`tel:${contact.phoneDisplay.replace(/[^\d+]/g, '')}`}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-emerald-100/60 border border-emerald-300 text-emerald-900 text-xs font-extrabold transition-colors"
                  >
                    <FaPhoneAlt size={11} />
                    <span>
                      {ui.callBtn}: {contact.phoneDisplay}
                    </span>
                  </a>
                )}
              </div>
            </div>
          )}

          {showWebsite && contact.websiteUrl && (
            <div className="rounded-2xl bg-white border border-slate-200 p-5 flex flex-col justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider text-cyan-700 mb-1">
                  <FaGlobe size={11} />
                  <span>{ui.websiteTitle}</span>
                </span>
                <p className="text-sm font-bold text-slate-800">{partnerName}</p>
              </div>
              <a
                href={contact.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="self-start inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-700 hover:bg-cyan-600 text-white text-xs font-extrabold transition-colors"
              >
                <span>{contact.websiteLabel || ui.websiteBtn}</span>
                <FaExternalLinkAlt size={10} />
              </a>
            </div>
          )}
        </div>
      )}

      {/* Direct Email Inquiry Box (shown only for lead_form_only operators) */}
      {!showDirectWhatsapp && (
        <div className="rounded-3xl bg-gradient-to-br from-sky-50 via-white to-cyan-50 border border-cyan-200 p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-sm">
          <div className="max-w-2xl space-y-2">
            <span className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-widest text-cyan-700">
              <FaEnvelope size={12} />
              <span>{ui.eyebrow}</span>
            </span>
            <h3 className="text-xl md:text-2xl font-extrabold text-slate-900">{ui.title}</h3>
            <p className="text-sm text-slate-700 leading-relaxed">{ui.body}</p>
          </div>

          <div className="shrink-0 space-y-2 text-left md:text-right">
            <a
              href={mailHref}
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-cyan-700 hover:bg-cyan-600 text-white text-xs sm:text-sm font-extrabold transition-colors shadow-sm"
            >
              <FaEnvelope size={13} />
              <span>{ui.emailBtn}</span>
            </a>
            <span className="block text-xs font-bold text-slate-600">
              {ui.directNote}: {SITE_CONFIG.contactEmail}
            </span>
          </div>
        </div>
      )}
    </section>
  );
}
