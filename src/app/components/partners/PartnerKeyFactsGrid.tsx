import React from 'react';
import {
  FaAnchor,
  FaBed,
  FaClock,
  FaCompass,
  FaRulerHorizontal,
  FaShieldAlt,
  FaShip,
  FaTools,
  FaUsers,
  FaUserTie,
  FaUtensils,
} from 'react-icons/fa';
import type { LocaleCode, PartnerFactIcon, PartnerKeyFact } from '@/lib/partners/types';

function renderFactIcon(icon: PartnerFactIcon) {
  switch (icon) {
    case 'length':
      return <FaRulerHorizontal size={15} className="text-cyan-700" />;
    case 'cabins':
      return <FaBed size={15} className="text-cyan-700" />;
    case 'guests':
      return <FaUsers size={15} className="text-emerald-700" />;
    case 'crew':
      return <FaUserTie size={15} className="text-sky-700" />;
    case 'port':
      return <FaAnchor size={15} className="text-indigo-700" />;
    case 'refit':
      return <FaTools size={15} className="text-amber-700" />;
    case 'clock':
      return <FaClock size={15} className="text-cyan-700" />;
    case 'shield':
      return <FaShieldAlt size={15} className="text-emerald-700" />;
    case 'area':
      return <FaCompass size={15} className="text-cyan-700" />;
    case 'vessel':
      return <FaShip size={15} className="text-sky-700" />;
    case 'meals':
      return <FaUtensils size={14} className="text-amber-700" />;
  }
}

export default function PartnerKeyFactsGrid({
  locale,
  facts,
}: {
  locale: LocaleCode;
  facts: PartnerKeyFact[];
}) {
  const colsClass =
    facts.length <= 4
      ? 'grid-cols-2 lg:grid-cols-4'
      : facts.length === 5
        ? 'grid-cols-2 md:grid-cols-3 lg:grid-cols-5'
        : 'grid-cols-2 md:grid-cols-3 lg:grid-cols-6';

  return (
    <section id="specs" className={`scroll-mt-24 grid ${colsClass} gap-3.5`}>
      {facts.map((fact, idx) => (
        <div
          key={`${fact.icon}-${idx}`}
          className="rounded-2xl bg-white border border-slate-200 p-4 shadow-sm flex flex-col justify-between gap-2"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500">
              {fact.label[locale]}
            </span>
            {renderFactIcon(fact.icon)}
          </div>
          <p className="text-sm font-extrabold text-slate-900 leading-snug">
            {fact.value[locale]}
          </p>
        </div>
      ))}
    </section>
  );
}
