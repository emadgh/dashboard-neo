'use client';
import GradientBlinds from '@/components/react-bits/gradientblinds';
import { useReduced } from './primitives';
import { useBackgroundPaused } from '@/lib/ui-preferences';

const palette=['#969b98','#424744'];
export function SceneBackground(){
  const reduced=useReduced();
  const paused=useBackgroundPaused();
  return <div className="neo-background" aria-hidden="true">
    {!reduced&&<GradientBlinds paused={paused} gradientColors={palette} angle={-14} spotlightRadius={0.62} lightColor="#a1a6a2" noise={0.12} blindCount={18} blindMinWidth={12} shine={0.32} relief={0.32} spotlightSoftness={1.05} gradientSpeed={0.10} perspective={-0.27} spotlightOpacity={0.16} hoverTilt={0.14} mixBlendMode="normal" glow={0.12} sway={0.10} dpr={1.5} clickEffect="none" />}
  </div>;
}
