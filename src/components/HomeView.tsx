
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, X } from 'lucide-react';
import { HOME_CONTENT, UI_COPY } from '@/data/content';
import { useLanguage } from './LanguageContext';
import { HeroCarousel } from './HeroCarousel';
import { EditorialGallery } from './EditorialGallery';
import { EditorialCardGrid } from './EditorialCardGrid';
import { CityFactsStrip } from './CityFactsStrip';
import { ContactSection } from './ContactSection';
import { Reveal, SafeEditorialImage } from './MotionPrimitives';
import { cn } from '@/lib/utils';

export function HomeView() {
  const { t } = useLanguage();
  const [welcomeOpen, setWelcomeOpen] = useState(true);

  return (
    <main>
      <HeroCarousel />

      {/* Dismissible Editorial Welcome Strip */}
      <AnimatePresence initial={false}>
        {welcomeOpen && (
          <motion.section
            id="bienvenida"
            initial={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden bg-[#141416] text-[#f5f4f0] border-b border-white/10"
          >
            <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-5 flex items-start sm:items-center justify-between gap-6">
              <p className="text-sm leading-relaxed text-white/80">
                <strong className="font-semibold text-[#f5f4f0]">
                  {t(HOME_CONTENT.welcomeTitle)}
                </strong>{' '}
                {t(HOME_CONTENT.welcomeBody)}
              </p>
              <button
                type="button"
                onClick={() => setWelcomeOpen(false)}
                aria-label={t(UI_COPY.close)}
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center text-white/60 hover:text-[#f5f4f0] transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Editorial Marquee Ribbon */}
      <div
        aria-hidden="true"
        className="overflow-hidden bg-[#0a0a0b] border-b border-white/10 py-4 select-none"
      >
        <div className="animate-marquee font-display text-lg sm:text-xl uppercase tracking-[0.2em] text-white/45 whitespace-nowrap">
          <span className="pr-8">{t(HOME_CONTENT.marquee)}</span>
          <span className="pr-8">{t(HOME_CONTENT.marquee)}</span>
          <span className="pr-8">{t(HOME_CONTENT.marquee)}</span>
          <span className="pr-8">{t(HOME_CONTENT.marquee)}</span>
        </div>
      </div>

      {/* Alternating Asymmetric Editorial Chapters */}
      <section className="bg-[#f5f4f0] py-16 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-24 sm:space-y-32">
          {HOME_CONTENT.chapters.map((chapter, idx) => {
            const imageFirst = idx % 2 === 0;
            return (
              <div
                key={chapter.index}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-stretch"
              >
                <Reveal
                  className={cn(
                    'lg:col-span-7',
                    imageFirst ? 'lg:order-1' : 'lg:order-2'
                  )}
                >
                  <Link
                    to={chapter.href}
                    className="group block h-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b84a14]"
                  >
                    <figure className="h-full flex flex-col">
                      <div className="relative aspect-[16/10] lg:flex-1 overflow-hidden bg-[#141416]">
                        <SafeEditorialImage
                          src={chapter.image}
                          alt={t(chapter.alt)}
                          fallbackTitle={t(chapter.title)}
                          className="transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                      </div>
                      <figcaption className="mt-3 flex items-center justify-between font-mono-tech text-xs text-[#5c5852]">
                        <span>{t(chapter.caption)}</span>
                        <span>FIG. {chapter.index}</span>
                      </figcaption>
                    </figure>
                  </Link>
                </Reveal>

                <Reveal
                  delay={0.08}
                  className={cn(
                    'lg:col-span-5 flex flex-col justify-between border-t border-black/15 pt-8',
                    imageFirst ? 'lg:order-2' : 'lg:order-1'
                  )}
                >
                  <div className="space-y-5">
                    <div className="flex items-center gap-2.5 font-mono-tech text-xs uppercase tracking-[0.14em] text-[#5c5852]">
                      <span className="text-[#b84a14]">{chapter.index}</span>
                      <span aria-hidden="true">·</span>
                      <span>{t(chapter.kicker)}</span>
                    </div>

                    <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase leading-[0.94] tracking-[-0.01em] text-[#111113] text-balance">
                      {t(chapter.title)}
                    </h2>

                    <p className="text-base sm:text-lg leading-relaxed text-[#44413c] max-w-md">
                      {t(chapter.text)}
                    </p>
                  </div>

                  <div className="pt-8">
                    <Link
                      to={chapter.href}
                      className="group inline-flex items-center gap-3 border border-[#111113] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#111113] hover:bg-[#111113] hover:text-[#f5f4f0] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b84a14]"
                    >
                      <span>{t(chapter.cta)}</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </Reveal>
              </div>
            );
          })}
        </div>
      </section>

      {/* Gallery with Fullscreen Lightbox */}
      <EditorialGallery
        index="04"
        kicker="Gualeguay"
        title={t(HOME_CONTENT.galleryTitle)}
        items={HOME_CONTENT.gallery}
      />

      {/* High-Contrast Services Spotlight Band */}
      <section className="bg-[#0a0a0b] text-[#f5f4f0] py-20 sm:py-28 border-t border-white/10">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8 space-y-5">
              <p className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#d95d1e]">
                05 · {t(UI_COPY.footerAddress)}
              </p>
              <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold uppercase leading-[0.92] text-balance">
                {t(HOME_CONTENT.servicesTitle)}
              </h2>
              <p className="max-w-xl text-base sm:text-lg leading-relaxed text-white/75">
                {t(HOME_CONTENT.servicesText)}
              </p>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <Link
                to="/servicios"
                className="group inline-flex items-center gap-3 bg-[#b84a14] hover:bg-[#d95d1e] px-7 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#f5f4f0] transition-colors whitespace-nowrap"
              >
                <span>{t(UI_COPY.viewServices)}</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Curiosities */}
      <EditorialCardGrid
        index="06"
        kicker="Gualeguay"
        title={t(HOME_CONTENT.curiousTitle)}
        cards={HOME_CONTENT.curiousCards}
        tone="light"
      />

      <CityFactsStrip />
      <ContactSection />
    </main>
  );
}
