import { Construction } from 'lucide-react';
import { UI_COPY } from '@/data/content';
import { useLanguage } from './LanguageContext';
import { Reveal } from './MotionPrimitives';
import { cn } from '@/lib/utils';

export function ConstructionBanner({
  tone = 'light',
}: {
  tone?: 'light' | 'dark';
}) {
  const { t } = useLanguage();
  const isDark = tone === 'dark';

  return (
    <section
      role="status"
      className={cn(
        'border-t border-b py-8 sm:py-10',
        isDark
          ? 'bg-[#141416] border-white/12 text-[#f5f4f0]'
          : 'bg-[#eae7e0] border-black/12 text-[#111113]'
      )}
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div
            className={cn(
              'flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 p-5 sm:p-6 border',
              isDark
                ? 'bg-[#0a0a0b] border-[#d95d1e]/60'
                : 'bg-[#f5f4f0] border-[#b84a14]/60'
            )}
          >
            <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center bg-[#b84a14] text-[#f5f4f0]">
              <Construction className="h-5 w-5" strokeWidth={1.75} />
            </div>

            <div className="space-y-1.5 min-w-0">
              <p
                className={cn(
                  'font-mono-tech text-xs font-medium uppercase tracking-[0.16em]',
                  isDark ? 'text-[#d95d1e]' : 'text-[#b84a14]'
                )}
              >
                {t(UI_COPY.underConstruction.title)}
              </p>
              <p
                className={cn(
                  'text-sm sm:text-base leading-relaxed max-w-3xl',
                  isDark ? 'text-white/80' : 'text-[#33302c]'
                )}
              >
                {t(UI_COPY.underConstruction.body)}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
