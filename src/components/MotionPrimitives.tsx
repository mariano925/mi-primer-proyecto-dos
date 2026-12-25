
import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Compass } from 'lucide-react';
import { cn } from '@/lib/utils';

const EASE_EDITORIAL = [0.16, 1, 0.3, 1] as const;

export function Reveal({
  children,
  className,
  delay = 0,
  y = 20,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, delay, ease: EASE_EDITORIAL }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function EditorialDivider({
  tone = 'light',
  className,
}: {
  tone?: 'light' | 'dark';
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'h-px w-full',
        tone === 'light' ? 'bg-black/10' : 'bg-white/15',
        className
      )}
    />
  );
}

export function SectionHeading({
  index,
  kicker,
  title,
  description,
  tone = 'light',
  className,
}: {
  index?: string;
  kicker?: string;
  title: string;
  description?: string;
  tone?: 'light' | 'dark';
  className?: string;
}) {
  return (
    <div className={cn('space-y-3', className)}>
      {(index || kicker) && (
        <div
          className={cn(
            'flex items-center gap-2.5 text-xs font-mono-tech tracking-[0.14em]',
            tone === 'light' ? 'text-[#5c5852]' : 'text-white/60'
          )}
        >
          {index && <span>{index}</span>}
          {index && kicker && <span aria-hidden="true">·</span>}
          {kicker && <span className="uppercase">{kicker}</span>}
        </div>
      )}
      <h2
        className={cn(
          'font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-[-0.01em] leading-[0.95] text-balance',
          tone === 'light' ? 'text-[#111113]' : 'text-[#f5f4f0]'
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            'max-w-2xl text-base leading-relaxed pt-1',
            tone === 'light' ? 'text-[#44413c]' : 'text-white/75'
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}

export function SafeEditorialImage({
  src,
  alt,
  className,
  fallbackTitle,
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  priority?: boolean;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={cn(
          'absolute inset-0 flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#1b1a18] via-[#121213] to-[#2c1910] text-white/70 p-6 text-center',
          className
        )}
      >
        <Compass className="h-7 w-7 text-[#d95d1e]" strokeWidth={1.5} />
        <span className="font-display uppercase tracking-wider text-lg text-white/85">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={cn('absolute inset-0 h-full w-full object-cover', className)}
    />
  );
}
