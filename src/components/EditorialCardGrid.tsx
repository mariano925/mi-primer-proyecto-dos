
import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { InfoCard } from '@/data/types';
import { useLanguage } from './LanguageContext';
import { Reveal, SafeEditorialImage, SectionHeading } from './MotionPrimitives';
import { cn } from '@/lib/utils';

export function EditorialCardGrid({
  title,
  index,
  kicker,
  cards,
  tone = 'light',
  columns = 3,
}: {
  title: string;
  index?: string;
  kicker?: string;
  cards: InfoCard[];
  tone?: 'light' | 'dark' | 'limestone';
  columns?: 2 | 3;
}) {
  const { t } = useLanguage();

  const bgClass =
    tone === 'dark'
      ? 'bg-[#0a0a0b] text-[#f5f4f0] border-white/10'
      : tone === 'limestone'
      ? 'bg-[#eae7e0] text-[#111113] border-black/10'
      : 'bg-[#f5f4f0] text-[#111113] border-black/10';

  const ruleClass = tone === 'dark' ? 'border-white/12' : 'border-black/12';

  return (
    <section className={cn('py-20 sm:py-24 border-t', bgClass)}>
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <Reveal className="mb-12">
          <SectionHeading
            index={index}
            kicker={kicker}
            title={title}
            tone={tone === 'dark' ? 'dark' : 'light'}
          />
        </Reveal>

        <div
          className={cn(
            'grid grid-cols-1 gap-x-8 gap-y-12',
            columns === 2 ? 'md:grid-cols-2' : 'md:grid-cols-3'
          )}
        >
          {cards.map((card, idx) => (
            <Reveal
              key={`${card.index}-${idx}`}
              delay={idx * 0.06}
              className={cn('flex flex-col border-t pt-6', ruleClass)}
            >
              {card.image && (
                <div className="relative aspect-[4/3] overflow-hidden bg-[#141416] mb-6">
                  <SafeEditorialImage
                    src={card.image}
                    alt={card.imageAlt ? t(card.imageAlt) : t(card.title)}
                    fallbackTitle={t(card.title)}
                    className="transition-transform duration-700 ease-out hover:scale-105"
                  />
                </div>
              )}

              <div className="flex items-center gap-2 font-mono-tech text-xs tracking-[0.14em] mb-3">
                <span className="text-[#b84a14]">{card.index}</span>
                {card.kicker && (
                  <>
                    <span
                      aria-hidden="true"
                      className={tone === 'dark' ? 'text-white/30' : 'text-black/25'}
                    >
                      ·
                    </span>
                    <span
                      className={cn(
                        'uppercase',
                        tone === 'dark' ? 'text-white/55' : 'text-[#5c5852]'
                      )}
                    >
                      {t(card.kicker)}
                    </span>
                  </>
                )}
              </div>

              <h3
                className={cn(
                  'font-display text-2xl sm:text-3xl font-bold uppercase tracking-wide leading-tight mb-3',
                  tone === 'dark' ? 'text-[#f5f4f0]' : 'text-[#111113]'
                )}
              >
                {t(card.title)}
              </h3>

              <p
                className={cn(
                  'text-sm sm:text-base leading-relaxed flex-1',
                  tone === 'dark' ? 'text-white/70' : 'text-[#44413c]'
                )}
              >
                {t(card.text)}
              </p>

              {card.videoUrl && card.videoLabel && (
                <div className="pt-5 mt-auto">
                  <a
                    href={card.videoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      'group inline-flex items-center gap-2 border-b pb-1 text-xs font-mono-tech uppercase tracking-[0.12em] transition-colors',
                      tone === 'dark'
                        ? 'border-white/30 text-[#f5f4f0] hover:border-[#d95d1e] hover:text-[#d95d1e]'
                        : 'border-black/30 text-[#111113] hover:border-[#b84a14] hover:text-[#b84a14]'
                    )}
                  >
                    <span>{t(card.videoLabel)}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>
              )}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
