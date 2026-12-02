'use client';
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
import { fa,statuses,type Status } from '@/lib/data';

const subscribe=(cb:()=>void)=>{const m=window.matchMedia('(prefers-reduced-motion: reduce)');m.addEventListener('change',cb);return()=>m.removeEventListener('change',cb)};
export const useReduced=()=>useSyncExternalStore(subscribe,()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches,()=>true);

export function Reveal({children,className,delay=0,stagger=0}:{children:ReactNode;className?:string;delay?:number;stagger?:number}){
  return <FadeContent className={cn('neo-reveal',className)} trigger="mount" duration={0.36} delay={delay} stagger={stagger} initialOpacity={0.35} ease="power2.out" blur={false}>{children}</FadeContent>;
}
export function Branch(props:BranchedMenuProps){
  const reduced=useReduced();
  return <BranchedMenu color="#292e2b" accentColor="#101513" lineColor="#8b938f" width={260} rowHeight={42} indent={34} trunk={9} radius={8} fontSize={14} drawDuration={reduced?0:280} foldDuration={reduced?0:220} {...props} className="branch-rtl"/>;
}
export function SurfaceCard({children,className='',contentClassName=''}:{children:ReactNode;className?:string;contentClassName?:string}){
  return <SpotlightCard theme="light" spotlightColor="#66776e" intensity={1} borderGlow={0.95} spotlightSize={310} softness={0.58} proximity={36} smoothing={0.25} flare={true} grain={0} className={cn('surface neo-card',className)}><Card className={cn('neo-card-content min-w-0 h-full bg-transparent border-0 shadow-none',contentClassName)}>{children}</Card></SpotlightCard>;
}
export function Panel({title,action,children,className=''}:{title:string;action?:ReactNode;children:ReactNode;className?:string}){
  return <SurfaceCard className={cn("h-full min-w-0",className)} contentClassName="gap-4 py-5"><CardHeader className="panel-head px-4 sm:px-5"><CardTitle className="text-base font-semibold leading-relaxed">{title}</CardTitle>{action}</CardHeader><CardContent className="min-w-0 px-4 sm:px-5">{children}</CardContent></SurfaceCard>;
}
export function Change({value}:{value:number}){
  const up=value>=0;
  return <Badge variant="secondary" className={`rounded-full border-0 ${up?'status-positive':'status-negative'}`}>{up?<ArrowUpRight size={13}/>:<ArrowDownRight size={13}/>}<span dir="ltr" className="numerals">{fa(Math.abs(value),Number.isInteger(value)?0:(String(value).split('.')[1]?.length??0))}٪</span></Badge>;
}
export function MetricNumber({value,digits}:{value:number;digits:number}){
  const reduced=useReduced();
  const [finished,setFinished]=useState(false);
  const formatted=fa(value,digits);
  return <span dir="ltr" className="numerals"><span className="sr-only">{formatted}</span><span aria-hidden="true">{reduced||finished?formatted:<CountUp to={value} decimals={digits} separator="٬" duration={0.65} trigger="load" onEnd={()=>setFinished(true)}/>}</span></span>;
}
export function StatusBadge({status}:{status:Status}){
  const s=statuses[status];
  return <Badge variant="secondary" className={`status-${s.tone} rounded-full border-0`}><span className="size-1.5 rounded-full bg-current"/>{s.label}</Badge>;
}
const icons={foot:Footprints,backpack:Backpack,bottle:Droplet,phone:Smartphone,headphones:Headphones};
export function ProductIcon({name}:{name:string}){
  const Icon=icons[name as keyof typeof icons]??Package;
  return <Avatar className="size-11 shrink-0 rounded-[15px]"><AvatarFallback className="rounded-[15px] bg-[#dfe2e0] text-[#414945]"><Icon size={20} strokeWidth={1.5}/></AvatarFallback></Avatar>;
}
export function PersonAvatar({initials}:{initials:string}){
  return <Avatar className="size-11 shrink-0"><AvatarFallback className="bg-[#d6dad7] text-[#37403a] text-xs">{initials}</AvatarFallback></Avatar>;
}
export function ViewButton({onClick,children='مشاهده'}:{onClick:()=>void;children?:ReactNode}){
  return <Button size="sm" variant="outline" className="rounded-full bg-white/45 text-xs shadow-none whitespace-normal h-auto min-h-9" onClick={onClick}>{children}<ArrowLeft className="size-3 rtl:rotate-0 ltr:rotate-180"/></Button>;
}
export function EmptyState(){return <p className="text-muted-foreground text-center py-6" role="status">نتیجه‌ای یافت نشد.</p>}

export function RecordRow({icon,title,description,actions}:{icon:ReactNode;title:ReactNode;description?:ReactNode;actions:ReactNode}){
  return <div className="record-row"><div className="record-ident">{icon}<div className="min-w-0"><div className="font-medium text-sm break-words">{title}</div>{description&&<div className="text-xs text-muted-foreground mt-1 break-words">{description}</div>}</div></div><div className="record-meta">{actions}</div></div>;
}
