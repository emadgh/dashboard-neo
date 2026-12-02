'use client';
import { ShoppingBag } from 'lucide-react';
import GlassSurface from '@/components/react-bits/glasssurface';
export function Brand({centered=false}:{centered?:boolean}){
  return <div className={centered?"flex flex-col items-center text-center gap-3":"flex items-center gap-3"}><GlassSurface width={centered?64:44} height={centered?64:44} borderRadius={16} backgroundOpacity={.65} saturation={.85} distortionScale={-8} redOffset={0} greenOffset={0} blueOffset={0} refraction={false} className="shrink-0"><ShoppingBag size={21} strokeWidth={1.7}/></GlassSurface><div className="min-w-0"><p className="font-bold text-[21px] leading-tight">نقره<span className="text-[#7b817e]">.</span></p><p className={centered?"text-xs auth-brand-caption mt-1":"text-xs text-muted-foreground mt-1"}>مدیریت فروشگاه</p></div></div>;
}
