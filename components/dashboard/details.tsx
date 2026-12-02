'use client';
import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight,ExternalLink,ClipboardList,Info,Activity } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Drawer,DrawerContent,DrawerHeader,DrawerTitle,DrawerDescription,DrawerFooter,DrawerClose } from '@/components/ui/drawer';
import { Branch,Panel,Reveal,SurfaceCard } from './primitives';
import type { RecordDetail } from '@/lib/data';
import { PageHeader } from './page-header';
const sections=[{label:'اطلاعات رکورد',children:[{value:'overview',label:'نمای کلی',icon:<Info size={16}/>},{value:'fields',label:'مشخصات',icon:<ClipboardList size={16}/>},{value:'activity',label:'فعالیت‌ها',icon:<Activity size={16}/>}]}];

export function DetailBody({detail}:{detail:RecordDetail}){
  const [tab,setTab]=useState('overview');
  return <div className="detail-container"><div className="detail-layout"><SurfaceCard contentClassName="p-4"><Branch items={sections} activeValue={tab} defaultActive="overview" defaultOpen={0} onSelect={setTab}/></SurfaceCard><Reveal key={tab} className="min-w-0"><Panel title={tab==='activity'?'فعالیت‌ها':tab==='fields'?'مشخصات':'نمای کلی'}>
    {tab!=='activity'&&<dl className="detail-fields">{detail.fields.map(f=><div key={f.label} className="detail-field"><dt className="text-muted-foreground">{f.label}</dt><dd className="font-medium text-end">{f.value}</dd></div>)}</dl>}
    {tab!=='fields'&&<div className={tab==='overview'?'space-y-2 mt-6':'space-y-2'}>{detail.activity.map(a=><p key={a} className="text-sm text-muted-foreground">• {a}</p>)}</div>}
  </Panel></Reveal></div></div>;
}
export function RecordDrawer({detail,onClose}:{detail:RecordDetail|null;onClose:()=>void}){
  return <Drawer direction="left" open={!!detail} onOpenChange={open=>{if(!open)onClose()}}><DrawerContent dir="rtl" className="detail-drawer"><DrawerHeader className="text-start px-5 shrink-0"><DrawerTitle>{detail?.title??'جزئیات'}</DrawerTitle><DrawerDescription>{detail?.subtitle??'اطلاعات رکورد'}</DrawerDescription></DrawerHeader>
    {detail&&<div className="drawer-body flex-1"><DetailBody key={detail.kind+'-'+detail.id} detail={detail}/></div>}
    <DrawerFooter className="px-5 flex flex-row flex-wrap gap-3 shrink-0"><DrawerClose asChild><Button variant="outline" className="rounded-full min-h-10">بستن</Button></DrawerClose>{detail&&<Button asChild className="rounded-full min-h-10"><Link href={`/details/${detail.kind}/${detail.id}`}>صفحه کامل <ExternalLink size={15}/></Link></Button>}</DrawerFooter>
  </DrawerContent></Drawer>;
}
export function FullDetail({detail}:{detail:RecordDetail}){
  return <main className="scene"><SurfaceCard className="mx-auto max-w-4xl" contentClassName="p-4 sm:p-8 gap-6"><PageHeader title={detail.title} description={detail.subtitle} breadcrumb="فروشگاه / جزئیات" actions={<Button asChild variant="outline" className="rounded-full min-h-10"><Link href="/"><ArrowRight size={15}/>بازگشت به داشبورد</Link></Button>}/><DetailBody detail={detail}/></SurfaceCard></main>;
}
