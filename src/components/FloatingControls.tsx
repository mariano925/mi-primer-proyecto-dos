
import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUp, BookOpen, CloudSun, Globe } from 'lucide-react';
import { UI_COPY } from '@/data/content';
import { useLanguage } from './LanguageContext';

const LEFT_BTN_CLASS =
  'inline-flex h-9 sm:h-10 items-center gap-2 px-3 sm:px-3.5 bg-[#0a0a0b]/90 text-[#f5f4f0] border border-white/20 backdrop-blur-md text-[11px] sm:text-xs font-mono-tech uppercase tracking-[0.12em] hover:bg-[#b84a14] hover:border-[#b84a14] hover:-translate-y-0.5 transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d95d1e]';

export function FloatingControls() {
  const { toggleLang, t } = useLanguage();
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 360);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <div className="fixed bottom-4 left-4 sm:bottom-5 sm:left-5 z-40 flex flex-col items-stretch gap-2">
        <a
          href="https://react-profesional-app-mu.vercel.app"
          target="_blank"
          rel="noopener noreferrer"
          title="Clima en vivo — Cielovivo"
          aria-label="Cielovivo — Clima en vivo"
          className={LEFT_BTN_CLASS}
        >
          <CloudSun className="h-3.5 w-3.5 shrink-0" />
          <span>Cielovivo</span>
        </a>

        <a
          href="https://es.wikipedia.org/wiki/Gualeguay"
          target="_blank"
          rel="noopener noreferrer"
          title="Gualeguay en Wikipedia"
          aria-label="Wikipedia — Historia de Gualeguay"
          className={LEFT_BTN_CLASS}
        >
          <BookOpen className="h-3.5 w-3.5 shrink-0" />
          <span>Wikipedia</span>
        </a>
      </div>

      <div className="fixed bottom-5 right-5 z-40 flex items-center gap-2">
        <button
          type="button"
          onClick={toggleLang}
          className="inline-flex h-10 items-center gap-2 px-3.5 bg-[#0a0a0b]/90 text-[#f5f4f0] border border-white/20 backdrop-blur-md text-xs font-mono-tech uppercase tracking-[0.12em] hover:bg-[#b84a14] hover:border-[#b84a14] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d95d1e]"
          aria-label={t(UI_COPY.langSwitchTo)}
        >
          <Globe className="h-3.5 w-3.5" />
          <span>{t(UI_COPY.langSwitchTo)}</span>
        </button>

        <AnimatePresence>
          {showTop && (
            <motion.button
              type="button"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.2 }}
              onClick={scrollToTop}
              aria-label={t(UI_COPY.backToTop)}
              className="inline-flex h-10 w-10 items-center justify-center bg-[#b84a14] text-[#f5f4f0] hover:bg-[#d95d1e] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d95d1e]"
            >
              <ArrowUp className="h-4 w-4" />
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
