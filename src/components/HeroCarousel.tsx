
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { HERO_SLIDES, UI_COPY } from '@/data/content';
import { useLanguage } from './LanguageContext';
import { SafeEditorialImage } from './MotionPrimitives';

const AUTO_INTERVAL_MS = 6500;

export function HeroCarousel() {
  const { t } = useLanguage();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const slideCount = HERO_SLIDES.length;

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActive((prev) => (prev + 1) % slideCount);
    }, AUTO_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [paused, slideCount]);

  const goPrev = () => setActive((prev) => (prev - 1 + slideCount) % slideCount);
  const goNext = () => setActive((prev) => (prev + 1) % slideCount);

  const current = HERO_SLIDES[active];

  return (
    <section
      aria-label={t(current.title)}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative h-[92svh] min-h-[600px] max-h-[960px] w-full overflow-hidden bg-[#0a0a0b] text-[#f5f4f0]"
    >
      {/* Background slides */}
      <AnimatePresence mode="sync">
        <motion.div
          key={current.id}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0"
        >
          <SafeEditorialImage
            src={current.image}
            alt={t(current.alt)}
            fallbackTitle={t(current.title)}
            priority={active === 0}
            className="object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0a0a0b] via-[#0a0a0b]/40 to-[#0a0a0b]/45"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0a0a0b]/75 via-transparent to-transparent"
          />
        </motion.div>
      </AnimatePresence>

      {/* Foreground editorial composition */}
      <div className="relative z-10 mx-auto flex h-full max-w-[1440px] flex-col justify-end px-5 sm:px-8 lg:px-12 pb-10 sm:pb-14 pt-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-9 space-y-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={`copy-${current.id}`}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-4"
              >
                <div className="flex flex-wrap items-center gap-3 font-mono-tech text-xs uppercase tracking-[0.16em] text-white/70">
                  <span>{current.indexLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{t(current.kicker)}</span>
                  <span aria-hidden="true" className="hidden sm:inline">·</span>
                  <span className="hidden sm:inline text-white/55">{current.coordinates}</span>
                </div>

                <h1 className="font-display text-5xl sm:text-7xl lg:text-[6.25rem] font-bold uppercase leading-[0.88] tracking-[-0.01em] text-[#f5f4f0] text-balance max-w-4xl">
                  {t(current.title)}
                </h1>

                <p className="max-w-xl text-base sm:text-lg leading-relaxed text-white/80">
                  {t(current.description)}
                </p>

                <div className="pt-2">
                  {current.ctaHref.startsWith('#') ? (
                    <a
                      href={current.ctaHref}
                      className="group inline-flex items-center gap-3 bg-[#b84a14] hover:bg-[#d95d1e] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#f5f4f0] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d95d1e]"
                    >
                      <span>{t(current.ctaLabel)}</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </a>
                  ) : (
                    <Link
                      to={current.ctaHref}
                      className="group inline-flex items-center gap-3 bg-[#b84a14] hover:bg-[#d95d1e] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#f5f4f0] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d95d1e]"
                    >
                      <span>{t(current.ctaLabel)}</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Slide controls */}
          <div className="lg:col-span-3 flex items-center lg:justify-end gap-2">
            <button
              type="button"
              onClick={goPrev}
              aria-label={t(UI_COPY.previous)}
              className="inline-flex h-11 w-11 items-center justify-center border border-white/25 text-[#f5f4f0] hover:bg-[#f5f4f0] hover:text-[#0a0a0b] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d95d1e]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label={t(UI_COPY.next)}
              className="inline-flex h-11 w-11 items-center justify-center border border-white/25 text-[#f5f4f0] hover:bg-[#f5f4f0] hover:text-[#0a0a0b] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d95d1e]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Hairline slide selectors */}
        <div className="mt-8 grid grid-cols-3 gap-4 border-t border-white/15 pt-4">
          {HERO_SLIDES.map((slide, idx) => {
            const isActive = idx === active;
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => setActive(idx)}
                className="group text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d95d1e]"
              >
                <div className="relative h-[2px] w-full bg-white/20 mb-2.5 overflow-hidden">
                  {isActive && (
                    <motion.div
                      key={`bar-${active}-${paused}`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{
                        duration: paused ? 0.3 : AUTO_INTERVAL_MS / 1000,
                        ease: 'linear',
                      }}
                      className="h-full w-full origin-left bg-[#d95d1e]"
                    />
                  )}
                </div>
                <div className="flex items-baseline gap-2">
                  <span
                    className={`font-mono-tech text-[11px] ${
                      isActive ? 'text-[#d95d1e]' : 'text-white/45 group-hover:text-white/75'
                    }`}
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span
                    className={`text-xs uppercase tracking-[0.1em] truncate transition-colors ${
                      isActive ? 'text-[#f5f4f0] font-semibold' : 'text-white/55 group-hover:text-white/85'
                    }`}
                  >
                    {t(slide.title)}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
