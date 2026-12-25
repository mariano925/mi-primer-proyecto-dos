
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { SITE_NAV, UI_COPY } from '@/data/content';
import { useLanguage } from './LanguageContext';

export function SiteFooter() {
  const { t } = useLanguage();

  return (
    <footer className="bg-[#0a0a0b] text-[#f5f4f0] border-t border-white/10">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14 border-b border-white/10">
          <div className="md:col-span-5 space-y-4">
            <Link
              to="/"
              className="inline-block font-display text-4xl sm:text-5xl font-bold uppercase tracking-[0.08em] text-[#f5f4f0] hover:text-[#d95d1e] transition-colors"
            >
              {UI_COPY.brandWordmark}
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-white/65">
              {t(UI_COPY.sidebarDidYouKnowText)}
            </p>
          </div>

          <div className="md:col-span-4 space-y-4">
            <h3 className="font-mono-tech text-xs uppercase tracking-[0.14em] text-white/45">
              {t(UI_COPY.sidebarNavTitle)}
            </h3>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5">
              {SITE_NAV.map((item) => (
                <li key={item.id}>
                  <Link
                    to={item.href}
                    className="group inline-flex items-center gap-1 text-sm text-white/75 hover:text-[#f5f4f0] transition-colors whitespace-nowrap"
                  >
                    <span>{t(item.label)}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-[#d95d1e]" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 space-y-4">
            <h3 className="font-mono-tech text-xs uppercase tracking-[0.14em] text-white/45">
              {t(UI_COPY.sidebarWeatherTitle)}
            </h3>
            <p className="text-sm leading-relaxed text-white/70">
              {t(UI_COPY.sidebarWeatherText)}
            </p>
            <p className="font-mono-tech text-xs text-white/45">
              33°08′30″S · 59°19′05″W
            </p>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/50">
          <p>{t(UI_COPY.footerRights)}</p>
          <address className="not-italic font-mono-tech">
            {t(UI_COPY.footerAddress)}
          </address>
        </div>
      </div>
    </footer>
  );
}
