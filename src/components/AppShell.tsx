
import React from 'react';
import { MotionConfig } from 'motion/react';
import { LanguageProvider } from './LanguageContext';
import { SiteHeader } from './SiteHeader';
import { SiteFooter } from './SiteFooter';
import { FloatingControls } from './FloatingControls';

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <div className="min-h-screen flex flex-col bg-[#f5f4f0] text-[#111113]">
          <SiteHeader />
          <div className="flex-1">{children}</div>
          <SiteFooter />
          <FloatingControls />
        </div>
      </LanguageProvider>
    </MotionConfig>
  );
}
