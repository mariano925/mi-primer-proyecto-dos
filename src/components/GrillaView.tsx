
import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { GRILLA_CONTENT, IMAGES } from '@/data/content';
import type { GenreId } from '@/data/types';
import { useLanguage } from './LanguageContext';
import { PageHero } from './PageHero';
import { CityFactsStrip } from './CityFactsStrip';
import { ContactSection } from './ContactSection';
import { ConstructionBanner } from './ConstructionBanner';
import { Reveal, SectionHeading } from './MotionPrimitives';
import { cn } from '@/lib/utils';

export function GrillaView() {
  const { t } = useLanguage();
  const [selectedGenre, setSelectedGenre] = useState<GenreId>('all');

  const visibleGroups =
    selectedGenre === 'all'
      ? GRILLA_CONTENT.genres
      : GRILLA_CONTENT.genres.filter((g) => g.id === selectedGenre);

  return (
    <main>
      <PageHero
        chapterIndex="06"
        title={t(GRILLA_CONTENT.heroTitle)}
        description={t(GRILLA_CONTENT.heroDesc)}
        image={IMAGES.carnaval}
        imageAlt={t(GRILLA_CONTENT.heroTitle)}
      />

      <ConstructionBanner tone="dark" />

      {/* Editorial Introduction */}
      <section className="bg-[#0a0a0b] text-[#f5f4f0] pt-20 pb-12 border-t border-white/10">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <Reveal className="max-w-3xl space-y-4">
            <SectionHeading
              index="01"
              kicker="Cartelera cultural"
              title={t(GRILLA_CONTENT.mainTitle)}
              description={t(GRILLA_CONTENT.mainDesc)}
              tone="dark"
            />
          </Reveal>
        </div>
      </section>

      {/* Sticky Genre Filter Controls */}
      <div className="sticky top-16 z-30 bg-[#0a0a0b]/95 backdrop-blur-md border-y border-white/10">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-3.5 overflow-x-auto">
          <div
            role="tablist"
            aria-label="Filtrar por género musical"
            className="flex items-center gap-2 min-w-max"
          >
            {GRILLA_CONTENT.filters.map((filter) => {
              const active = selectedGenre === filter.id;
              return (
                <button
                  key={filter.id}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setSelectedGenre(filter.id)}
                  className={cn(
                    'relative px-4 py-2 text-xs font-mono-tech uppercase tracking-[0.12em] whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d95d1e]',
                    active
                      ? 'bg-[#b84a14] text-[#f5f4f0]'
                      : 'text-white/65 hover:text-[#f5f4f0] hover:bg-white/10'
                  )}
                >
                  {t(filter.label)}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Filtered Artist Lineup */}
      <section className="bg-[#0a0a0b] text-[#f5f4f0] py-16 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-20">
          <AnimatePresence mode="popLayout">
            {visibleGroups.map((group) => (
              <motion.div
                key={group.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-8"
              >
                <div className="flex items-baseline justify-between gap-4 border-b border-white/15 pb-4">
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono-tech text-xs text-[#d95d1e]">
                      {group.index}
                    </span>
                    <h3 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-wide text-[#f5f4f0]">
                      {t(group.title)}
                    </h3>
                  </div>
                  <span className="font-mono-tech text-xs text-white/45">
                    {String(group.artists.length).padStart(2, '0')}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {group.artists.map((artist) =>
                    artist.isAd ? (
                      <a
                        key={artist.id}
                        href="#contacto"
                        className="group flex flex-col justify-between min-h-[220px] p-7 border border-dashed border-[#d95d1e]/60 bg-[#b84a14]/5 hover:bg-[#b84a14]/15 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d95d1e]"
                      >
                        <div className="flex items-center justify-between font-mono-tech text-xs uppercase tracking-[0.14em] text-[#d95d1e]">
                          <span>{t(artist.date)}</span>
                          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </div>
                        <div className="space-y-2 pt-6">
                          <h4 className="font-display text-3xl font-bold uppercase tracking-wide text-[#f5f4f0]">
                            {t(artist.name)}
                          </h4>
                          <p className="text-sm text-white/75">{t(artist.category)}</p>
                          <p className="font-mono-tech text-xs text-white/50">
                            {t(artist.location)}
                          </p>
                        </div>
                      </a>
                    ) : (
                      <article
                        key={artist.id}
                        className="flex flex-col justify-between min-h-[220px] p-7 border border-white/12 bg-[#141416] hover:border-[#d95d1e]/70 transition-colors"
                      >
                        <div className="flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.12em] text-white/55">
                          <span className="text-[#d95d1e]">{t(artist.date)}</span>
                          <span aria-hidden="true">·</span>
                          <span>{t(artist.category)}</span>
                        </div>
                        <div className="space-y-2 pt-6">
                          <h4 className="font-display text-3xl font-bold uppercase tracking-wide text-[#f5f4f0]">
                            {t(artist.name)}
                          </h4>
                          <p className="font-mono-tech text-xs text-white/60">
                            {t(artist.location)}
                          </p>
                        </div>
                      </article>
                    )
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </section>

      {/* Historias de Nuestra Música */}
      <section className="bg-[#f5f4f0] text-[#111113] py-20 sm:py-24 border-t border-black/10">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <Reveal className="mb-12">
            <SectionHeading
              index="02"
              kicker="Archivo"
              title={t(GRILLA_CONTENT.storiesTitle)}
              description={t(GRILLA_CONTENT.storiesDesc)}
            />
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {GRILLA_CONTENT.stories.map((story, idx) => (
              <Reveal
                key={story.index}
                delay={idx * 0.06}
                className="border-t border-black/15 pt-6 space-y-3"
              >
                <div className="flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.14em] text-[#5c5852]">
                  <span className="text-[#b84a14]">{story.index}</span>
                  <span aria-hidden="true">·</span>
                  <span>{t(story.meta)}</span>
                </div>
                <h3 className="font-display text-3xl font-bold uppercase tracking-wide text-[#111113]">
                  {t(story.title)}
                </h3>
                <p className="text-sm italic text-[#5c5852]">{t(story.text)}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CityFactsStrip />
      <ContactSection variant="grilla" />
    </main>
  );
}
