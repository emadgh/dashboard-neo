'use client';
import type { ReactNode } from 'react';
import { useSyncExternalStore, useState } from 'react';
import { Card,CardHeader,CardTitle,CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar,AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { ArrowDownRight,ArrowUpRight,Backpack,BottleWine,Footprints,Headphones,Smartphone,Package,ArrowLeft } from 'lucide-react';
import BranchedMenu,{type BranchedMenuProps} from '@/components/react-bits/branchedmenu';
import CountUp from '@/components/react-bits/countup';
import FadeContent from '@/components/react-bits/fadecontent';
import { fa,statuses,type Status } from '@/lib/data';

const subscribe=(cb:()=>void)=>{const m=window.matchMedia('(prefers-reduced-motion: reduce)');m.addEventListener('change',cb);return()=>m.removeEventListener('change',cb)};
export const useReduced=()=>useSyncExternalStore(subscribe,()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches,()=>true);

export function Reveal({children,className,delay=0}:{children:ReactNode;className?:string;delay?:number}){
  const reduced=useReduced();
  return reduced?<div className={className}>{children}</div>:<FadeContent className={className} trigger="mount" duration={320} delay={delay} blur={false}>{children}</FadeContent>;
}
export function Branch(props:BranchedMenuProps){
  const reduced=useReduced();
  return <BranchedMenu color="#343836" accentColor="#0a0a0a" lineColor="#a7ada9" width={240} rowHeight={42} indent={32} trunk={8} radius={8} fontSize={14} drawDuration={reduced?0:280} foldDuration={reduced?0:220} {...props} className="branch-rtl"/>;
}
export function Panel({title,action,children,className=''}:{title:string;action?:ReactNode;children:ReactNode;className?:string}){
  return <Card className={`surface h-full min-w-0 gap-4 py-5 ${className}`}><CardHeader className="panel-head px-4 sm:px-5"><CardTitle className="text-base font-semibold leading-relaxed">{title}</CardTitle>{action}</CardHeader><CardContent className="min-w-0 px-4 sm:px-5">{children}</CardContent></Card>;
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
const icons={foot:Footprints,backpack:Backpack,bottle:BottleWine,phone:Smartphone,headphones:Headphones};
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
