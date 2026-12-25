
import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { UI_COPY } from '@/data/content';
import { useLanguage } from './LanguageContext';
import { SafeEditorialImage } from './MotionPrimitives';

export function PageHero({
  title,
  description,
  image,
  imageAlt,
  chapterIndex,
  coordinates = '33°08′30″S 59°19′05″W',
}: {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  chapterIndex: string;
  coordinates?: string;
}) {
  const { t } = useLanguage();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);

  return (
    <section
      ref={ref}
      className="relative h-[66svh] min-h-[440px] max-h-[680px] w-full overflow-hidden bg-[#0a0a0b] text-[#f5f4f0]"
    >
      <motion.div style={{ y }} className="absolute inset-0 scale-105">
        <SafeEditorialImage
          src={image}
          alt={imageAlt}
          fallbackTitle={title}
          priority
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0a0a0b] via-[#0a0a0b]/55 to-[#0a0a0b]/50"
        />
      </motion.div>

      <div className="relative z-10 mx-auto flex h-full max-w-[1440px] flex-col justify-end px-5 sm:px-8 lg:px-12 pb-12 sm:pb-16 pt-28">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-4 max-w-4xl"
        >
          <div className="flex flex-wrap items-center gap-2.5 font-mono-tech text-xs uppercase tracking-[0.16em] text-white/70">
            <span className="text-[#d95d1e]">{chapterIndex}</span>
            <span aria-hidden="true">·</span>
            <span>{t(UI_COPY.heroBadge)}</span>
            <span aria-hidden="true" className="hidden sm:inline">·</span>
            <span className="hidden sm:inline text-white/50">{coordinates}</span>
          </div>

          <h1 className="font-display text-5xl sm:text-6xl lg:text-8xl font-bold uppercase leading-[0.9] tracking-[-0.01em] text-[#f5f4f0] text-balance">
            {title}
          </h1>

          <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-white/80">
            {description}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
