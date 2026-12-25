
import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { GalleryItem } from '@/data/types';
import { UI_COPY } from '@/data/content';
import { useLanguage } from './LanguageContext';
import { SafeEditorialImage } from './MotionPrimitives';

export function LightboxModal({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}: {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}) {
  const { t } = useLanguage();

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChangeIndex((activeIndex + 1) % items.length);
      if (e.key === 'ArrowLeft')
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [activeIndex, items.length, onClose, onChangeIndex]);

  const current = activeIndex !== null ? items[activeIndex] : null;

  return (
    <AnimatePresence>
      {current && activeIndex !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={t(current.caption)}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-[70] bg-[#0a0a0b]/96 backdrop-blur-sm flex flex-col justify-between p-5 sm:p-8"
          onClick={onClose}
        >
          <div
            className="flex items-center justify-between text-[#f5f4f0]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 font-mono-tech text-xs tracking-[0.14em] text-white/70">
              <span>{current.fig}</span>
              <span aria-hidden="true">·</span>
              <span>
                {String(activeIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
              </span>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label={t(UI_COPY.close)}
              className="inline-flex h-10 w-10 items-center justify-center border border-white/25 text-[#f5f4f0] hover:bg-[#f5f4f0] hover:text-[#0a0a0b] transition-colors cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div
            className="relative my-6 flex-1 min-h-0 flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <motion.div
              key={current.id}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="relative w-full max-w-5xl max-h-full aspect-[16/10] overflow-hidden bg-[#141416]"
            >
              <SafeEditorialImage
                src={current.src}
                alt={t(current.alt)}
                fallbackTitle={t(current.caption)}
              />
            </motion.div>

            {items.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    onChangeIndex((activeIndex - 1 + items.length) % items.length)
                  }
                  aria-label={t(UI_COPY.previous)}
                  className="absolute left-0 sm:left-4 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center bg-[#0a0a0b]/80 border border-white/25 text-[#f5f4f0] hover:bg-[#b84a14] hover:border-[#b84a14] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
                  aria-label={t(UI_COPY.next)}
                  className="absolute right-0 sm:right-4 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center bg-[#0a0a0b]/80 border border-white/25 text-[#f5f4f0] hover:bg-[#b84a14] hover:border-[#b84a14] transition-colors cursor-pointer"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}
          </div>

          <div
            className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-t border-white/15 pt-4 text-[#f5f4f0]"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="font-display text-2xl font-bold uppercase tracking-wide">
              {t(current.caption)}
            </p>
            <p className="font-mono-tech text-xs text-white/60 uppercase tracking-[0.12em]">
              {t(current.meta)}
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
