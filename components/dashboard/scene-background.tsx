'use client';
import GradientBlinds from '@/components/react-bits/gradientblinds';
import { useReduced } from './primitives';

const palette=['#f5f5f4','#686b69'];
export function SceneBackground(){
  const reduced=useReduced();
  return <div className="neo-background" aria-hidden="true">
    {!reduced&&<GradientBlinds gradientColors={palette} angle={-14} spotlightRadius={0.62} lightColor="#f5f5f4" noise={0.4} blindCount={18} blindMinWidth={12} shine={0.8} relief={0.63} spotlightSoftness={1.05} gradientSpeed={0.35} perspective={-0.27} spotlightOpacity={0.5} hoverTilt={0.32} mixBlendMode="normal" dpr={1.5} clickEffect="none" />}
  </div>;
}
