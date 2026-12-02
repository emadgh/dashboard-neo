'use client';
import {Empty,EmptyHeader,EmptyTitle,EmptyDescription,EmptyContent} from '@/components/ui/empty';
import {useLocale} from '@/lib/i18n';
import type { ReactNode } from 'react';
import { useSyncExternalStore, useState } from 'react';
import { Card,CardHeader,CardTitle,CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar,AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { ArrowDownRight,ArrowUpRight,Backpack,Droplet,Footprints,Headphones,Smartphone,Package,ArrowLeft } from 'lucide-react';
import BranchedMenu,{type BranchedMenuProps} from '@/components/react-bits/branchedmenu';
import CountUp from '@/components/react-bits/countup';
import FadeContent from '@/components/react-bits/fadecontent';
import SpotlightCard from '@/components/react-bits/spotlightcard';
import { cn } from '@/lib/utils';
import {useAppearance,useDark} from '@/lib/appearance';
import { fa,statuses,type Status } from '@/lib/data';

const subscribe=(cb:()=>void)=>{const m=window.matchMedia('(prefers-reduced-motion: reduce)');m.addEventListener('change',cb);return()=>m.removeEventListener('change',cb)};
export const useReduced=()=>useSyncExternalStore(subscribe,()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches,()=>true);

export const ENTRY_MOTION={duration:0.72,stagger:0.16,offset:16,initialOpacity:0.04,ease:'power2.inOut'} as const;
export function Reveal({children,className,delay=0}:{children:ReactNode;className?:string;delay?:number}){
 const {t,n,language,uiDir}=useLocale();
  const appearance=useAppearance();
  const [a]=useState(()=>appearance);
  return <FadeContent className={cn('neo-reveal',className)} trigger="mount" targetSelector="[data-neo-enter]" enterY={ENTRY_MOTION.offset} duration={a.duration/1000} delay={delay} stagger={a.stagger/1000} initialOpacity={ENTRY_MOTION.initialOpacity} ease={ENTRY_MOTION.ease} blur={false}>{children}</FadeContent>;
}
export function Branch(props:BranchedMenuProps){
 const {t,n,language,uiDir}=useLocale();
  const reduced=useReduced();
  const dark=useDark();
  return <BranchedMenu color={dark?'#d2dad4':'#292e2b'} accentColor={dark?'#f4f6f4':'#101513'} lineColor={dark?'#89958e':'#8b938f'} width={260} rowHeight={44} indent={34} trunk={9} radius={8} fontSize={14} drawDuration={reduced?0:280} foldDuration={reduced?0:220} {...props} className="branch-rtl"/>;
}
export function SurfaceCard({children,className='',contentClassName='',enter=true}:{children:ReactNode;className?:string;contentClassName?:string;enter?:boolean}){
 const {t,n,language,uiDir}=useLocale();
  const a=useAppearance(),dark=useDark();
  return <SpotlightCard data-neo-enter={enter?'':undefined} theme={dark?"dark":"light"} spotlightColor={dark?"#b5c5b9":"#85938b"} intensity={a.spotlight} borderGlow={0.42} spotlightSize={220} softness={0.86} proximity={0} smoothing={0.4} flare={false} grain={0} className={cn('surface neo-card',className)}><Card className={cn('neo-card-content min-w-0 h-full bg-transparent border-0 shadow-none',contentClassName)}>{children}</Card></SpotlightCard>;
}
export function Panel({title,action,children,className='',enter=true}:{title:string;action?:ReactNode;children:ReactNode;className?:string;enter?:boolean}){
 const {t,n,language,uiDir}=useLocale();
  return <SurfaceCard enter={enter} className={cn("h-full min-w-0",className)} contentClassName="gap-4 py-5"><CardHeader className="panel-head px-4 sm:px-5"><CardTitle role="heading" aria-level={2} className="text-base font-semibold leading-relaxed">{t(title)}</CardTitle>{action}</CardHeader><CardContent className="min-w-0 px-4 sm:px-5">{children}</CardContent></SurfaceCard>;
}
export function Change({value}:{value:number}){
 const {t,n,language,uiDir}=useLocale();
  const up=value>=0;
  return <Badge variant="secondary" className={`rounded-full border-0 ${up?'status-positive':'status-negative'}`}>{up?<ArrowUpRight size={13} aria-hidden="true"/>:<ArrowDownRight size={13} aria-hidden="true"/>}<span className="sr-only">{t(up?'افزایش':'کاهش')}</span><span dir="ltr" className="numerals">{fa(Math.abs(value),Number.isInteger(value)?0:(String(value).split('.')[1]?.length??0))}٪</span></Badge>;
}
export function MetricNumber({value,digits,delay=0}:{value:number;digits:number;delay?:number}){
 const {t,n,language,uiDir}=useLocale();
  const reduced=useReduced();
  const [finished,setFinished]=useState(false);
  const formatted=n(value,digits);
  return <span dir="ltr" className="numerals"><span className="sr-only">{formatted}</span><span aria-hidden="true">{reduced||finished?formatted:<CountUp to={value} decimals={digits} separator={language==='en'?',':'٬'} duration={1.2} delay={delay} trigger="load" onEnd={()=>setFinished(true)}/>}</span></span>;
}
export function StatusBadge({status}:{status:Status}){
 const {t,n,language,uiDir}=useLocale();
  const s=statuses[status];
  return <Badge variant="secondary" className={`status-${s.tone} rounded-full border-0`}><span className="size-1.5 rounded-full bg-current"/>{t(s.label)}</Badge>;
}
const icons={foot:Footprints,backpack:Backpack,bottle:Droplet,phone:Smartphone,headphones:Headphones};
export function ProductIcon({name}:{name:string}){
 const {t,n,language,uiDir}=useLocale();
  const Icon=icons[name as keyof typeof icons]??Package;
  return <Avatar className="size-11 shrink-0 rounded-[15px]"><AvatarFallback className="rounded-[15px] bg-[#dfe2e0] text-[#414945]"><Icon size={20} strokeWidth={1.5}/></AvatarFallback></Avatar>;
}
export function PersonAvatar({initials}:{initials:string}){
 const {t,n,language,uiDir}=useLocale();
  return <Avatar className="size-11 shrink-0"><AvatarFallback className="bg-[#d6dad7] text-[#37403a] text-xs">{initials}</AvatarFallback></Avatar>;
}
export function ViewButton({onClick,children='مشاهده'}:{onClick:()=>void;children?:ReactNode}){
 const {t,n,language,uiDir}=useLocale();
  return <Button size="sm" variant="outline" className="rounded-full bg-white/45 text-xs shadow-none whitespace-normal h-auto min-h-11" onClick={onClick}>{typeof children==='string'?t(children):children}<ArrowLeft className="size-3 rtl:rotate-0 ltr:rotate-180"/></Button>;
}
export function EmptyState({onReset}:{onReset?:()=>void}={}){
 const {t,n,language,uiDir}=useLocale();return <Empty><EmptyHeader><EmptyTitle>{t("نتیجه‌ای یافت نشد.")}</EmptyTitle><EmptyDescription>{t("نتیجه‌ای یافت نشد. عبارت جستجو یا فیلترها را بررسی کنید.")}</EmptyDescription></EmptyHeader>{onReset&&<EmptyContent><Button variant="outline" className="min-h-11" onClick={onReset}>{t("پاک کردن فیلترهای جدول")}</Button></EmptyContent>}</Empty>}

export function RecordRow({icon,title,description,actions}:{icon:ReactNode;title:ReactNode;description?:ReactNode;actions:ReactNode}){
 const {t,n,language,uiDir}=useLocale();
  return <div className="record-row"><div className="record-ident">{icon}<div className="min-w-0"><div className="font-medium text-sm break-words">{title}</div>{description&&<div className="text-xs text-muted-foreground mt-1 break-words">{description}</div>}</div></div><div className="record-meta">{actions}</div></div>;
}
