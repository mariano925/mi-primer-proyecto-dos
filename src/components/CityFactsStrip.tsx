
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { SITE_NAV, UI_COPY } from '@/data/content';
import { useLanguage } from './LanguageContext';
import { Reveal } from './MotionPrimitives';

export function CityFactsStrip() {
  const { t } = useLanguage();

  return (
    <section className="bg-[#f5f4f0] border-t border-black/10 py-16">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-0 md:divide-x md:divide-black/10">
            <div className="md:pr-10 space-y-3">
              <h3 className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[#b84a14]">
                {t(UI_COPY.sidebarNavTitle)}
              </h3>
              <ul className="grid grid-cols-2 gap-x-4 gap-y-2">
                {SITE_NAV.map((item) => (
                  <li key={item.id}>
                    <Link
                      to={item.href}
                      className="group inline-flex items-center gap-1 text-sm text-[#111113] hover:text-[#b84a14] transition-colors whitespace-nowrap"
                    >
                      <span>{t(item.label)}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-40 group-hover:opacity-100 transition-opacity" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:px-10 space-y-3">
              <h3 className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[#b84a14]">
                {t(UI_COPY.sidebarDidYouKnowTitle)}
              </h3>
              <p className="text-sm leading-relaxed text-[#44413c]">
                {t(UI_COPY.sidebarDidYouKnowText)}
              </p>
            </div>

            <div className="md:pl-10 space-y-3">
              <h3 className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[#b84a14]">
                {t(UI_COPY.sidebarWeatherTitle)}
              </h3>
              <p className="text-sm leading-relaxed text-[#44413c]">
                {t(UI_COPY.sidebarWeatherText)}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
