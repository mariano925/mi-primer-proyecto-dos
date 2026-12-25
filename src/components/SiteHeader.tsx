
import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { HEADER_NAV_LINKS, SITE_NAV, UI_COPY } from '@/data/content';
import { useLanguage } from './LanguageContext';
import { cn } from '@/lib/utils';

export function SiteHeader() {
  const { pathname } = useLocation();
  const { t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          scrolled
            ? 'bg-[#0a0a0b]/95 backdrop-blur-md border-b border-white/10'
            : 'bg-gradient-to-b from-[#0a0a0b]/75 to-transparent border-b border-transparent'
        )}
      >
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-8 px-5 sm:px-8 lg:px-12">
          {/* Zone 1: Single-line brand wordmark */}
          <Link
            to="/"
            className="font-display text-2xl font-bold uppercase tracking-[0.14em] text-[#f5f4f0] hover:text-[#d95d1e] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d95d1e]"
          >
            {UI_COPY.brandWordmark}
          </Link>

          {/* Zone 2: Clean single-line nav links */}
          <nav
            aria-label="Principal"
            className="hidden lg:flex items-center gap-7"
          >
            {HEADER_NAV_LINKS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.id}
                  to={item.href}
                  className={cn(
                    'relative py-1 text-xs font-medium uppercase tracking-[0.12em] whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d95d1e]',
                    active
                      ? 'text-[#f5f4f0]'
                      : 'text-white/65 hover:text-[#f5f4f0]'
                  )}
                >
                  {t(item.label)}
                  {active && (
                    <motion.span
                      layoutId="nav-active-underline"
                      className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#d95d1e]"
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: Single primary action */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="mailto:moremanu570@gmail.com"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium uppercase tracking-[0.12em] text-[#0a0a0b] bg-[#f5f4f0] hover:bg-[#d95d1e] hover:text-[#f5f4f0] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d95d1e]"
            >
              {t(UI_COPY.headerCta)}
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? t(UI_COPY.menuClose) : t(UI_COPY.menuOpen)}
              aria-expanded={mobileOpen}
              className="inline-flex lg:hidden h-10 w-10 items-center justify-center text-[#f5f4f0] hover:text-[#d95d1e] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d95d1e]"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-[#0a0a0b] pt-24 pb-10 px-6 flex flex-col justify-between overflow-y-auto lg:hidden"
          >
            <nav aria-label="Menú móvil" className="flex flex-col divide-y divide-white/10">
              {SITE_NAV.map((item, idx) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.id}
                    to={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      'flex items-center justify-between py-4 transition-colors',
                      active ? 'text-[#d95d1e]' : 'text-[#f5f4f0] hover:text-[#d95d1e]'
                    )}
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="font-mono-tech text-xs text-white/40">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="font-display text-4xl font-bold uppercase tracking-wide">
                        {t(item.label)}
                      </span>
                    </div>
                    <ArrowUpRight className="h-5 w-5 opacity-50" />
                  </Link>
                );
              })}
            </nav>

            <div className="pt-8 border-t border-white/10 space-y-4">
              <a
                href="mailto:moremanu570@gmail.com"
                onClick={() => setMobileOpen(false)}
                className="inline-flex w-full items-center justify-center px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] bg-[#f5f4f0] text-[#0a0a0b] hover:bg-[#d95d1e] hover:text-[#f5f4f0] transition-colors"
              >
                {t(UI_COPY.headerCta)}
              </a>
              <p className="font-mono-tech text-xs text-white/50 text-center">
                {t(UI_COPY.footerAddress)} · 33°08′S 59°19′W
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
