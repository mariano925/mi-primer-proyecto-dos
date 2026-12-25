
import React, { useState } from 'react';
import { Maximize2 } from 'lucide-react';
import type { GalleryItem } from '@/data/types';
import { useLanguage } from './LanguageContext';
import { Reveal, SafeEditorialImage, SectionHeading } from './MotionPrimitives';
import { LightboxModal } from './LightboxModal';
import { cn } from '@/lib/utils';

export function EditorialGallery({
  title,
  index,
  kicker,
  items,
  columns = 3,
}: {
  title: string;
  index?: string;
  kicker?: string;
  items: GalleryItem[];
  columns?: 3 | 5;
}) {
  const { t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section className="py-20 sm:py-24 bg-[#f5f4f0] border-t border-black/10">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <Reveal className="mb-12">
          <SectionHeading index={index} kicker={kicker} title={title} />
        </Reveal>

        <div
          className={cn(
            'grid gap-6',
            columns === 5
              ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
              : 'grid-cols-1 md:grid-cols-3'
          )}
        >
          {items.map((item, idx) => (
            <Reveal
              key={item.id}
              delay={idx * 0.06}
              className={cn(
                columns === 5 && idx === 0 ? 'lg:col-span-2' : ''
              )}
            >
              <button
                type="button"
                onClick={() => setActiveIndex(idx)}
                className="group block w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b84a14]"
              >
                <div
                  className={cn(
                    'relative overflow-hidden bg-[#141416]',
                    columns === 5 && idx === 0 ? 'aspect-[16/9]' : 'aspect-[4/3]'
                  )}
                >
                  <SafeEditorialImage
                    src={item.src}
                    alt={t(item.alt)}
                    fallbackTitle={t(item.caption)}
                    className="transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-[#0a0a0b]/0 group-hover:bg-[#0a0a0b]/25 transition-colors duration-300"
                  />
                  <span className="absolute right-3 bottom-3 inline-flex h-9 w-9 items-center justify-center bg-[#0a0a0b]/80 text-[#f5f4f0] opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <Maximize2 className="h-4 w-4" />
                  </span>
                </div>
                <div className="mt-3 flex items-baseline justify-between gap-4 border-b border-black/10 pb-3">
                  <div>
                    <p className="font-display text-xl font-bold uppercase tracking-wide text-[#111113] group-hover:text-[#b84a14] transition-colors">
                      {t(item.caption)}
                    </p>
                    <p className="text-xs text-[#5c5852] mt-0.5">
                      {t(item.meta)}
                    </p>
                  </div>
                  <span className="font-mono-tech text-[11px] text-[#5c5852] shrink-0">
                    {item.fig}
                  </span>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <LightboxModal
        items={items}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onChangeIndex={setActiveIndex}
      />
    </section>
  );
}
