'use client';
import {useLocale} from '@/lib/i18n';
import type { ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import LineWaves from '@/components/react-bits/linewaves';
import { Brand } from '@/components/dashboard/brand';
import { Reveal,useReduced } from '@/components/dashboard/primitives';
import { BackgroundMotionButton } from '@/components/dashboard/navbar';
import { LanguageToggle } from '@/components/dashboard/language-toggle';
import { useBackgroundPaused } from '@/lib/ui-preferences';

export function AuthLayout({children}:{children:ReactNode}){
 const {t,n,language,uiDir}=useLocale();
  const pathname=usePathname();
  const reduced=useReduced();
  const paused=useBackgroundPaused();
  return <main id="main-content" tabIndex={-1} className="auth-layout">
    <div className="auth-background" aria-hidden="true">
      {!reduced&&<LineWaves color1="#68736d" color2="#c1c8c3" color3="#89958e" colorCycleSpeed={0} speed={paused?0:0.22} lineCount={46} lineWidth={1.15} glow={0.12} brightness={0.58} highlight={0.38} highlightWidth={1.2} warpIntensity={1.1} warpScale={1.15} rotation={-12} edgeFade={0.12} enableMouseInteraction={!paused} mouseInfluence={0.18} clickRipple={false} intro={!paused} opacity={0.78} maxDevicePixelRatio={1.5}/>}
    </div>
    <div className="auth-topbar"><Link href="/" className="auth-back">{t("بازگشت به داشبورد نمونه")}</Link><div className="auth-motion flex gap-2"><LanguageToggle/><BackgroundMotionButton/></div></div>
    <div className="auth-center"><Reveal key={pathname} className="auth-stack">
      <div data-neo-enter className="auth-brand"><Brand centered/></div>
      {children}
    </Reveal></div>
    <footer className="auth-footer">{t("نقره · محیط نمایشی مدیریت فروشگاه")}</footer>
  </main>
}
