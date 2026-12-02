'use client';
import {useLocale} from '@/lib/i18n';
import Link from 'next/link';
import { ArrowRight,ExternalLink,ClipboardList,Activity,Package } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Drawer,DrawerContent,DrawerHeader,DrawerTitle,DrawerDescription,DrawerFooter,DrawerClose } from '@/components/ui/drawer';
import { Panel,Reveal,SurfaceCard } from './primitives';
import type { RecordDetail } from '@/lib/data';
import { PageHeader } from './page-header';
import { BackgroundMotionButton } from './navbar';

export function DetailBody({detail}:{detail:RecordDetail}){
 const {t,n,language,uiDir}=useLocale();
  return <div className="detail-sections">
    <Panel title={detail.kind==='product'?'تمام مشخصات محصول':'مشخصات رکورد'} action={<ClipboardList size={18} className="text-muted-foreground" aria-hidden="true"/>}>
      {detail.images?.length?<div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-4">{detail.images.map((src,i)=><img key={i} src={src} alt={t("تصویر محصول")+" "+(i+1)} className="neo-media-image"/>)}</div>:null}<dl className="detail-fields detail-fields-all">{detail.fields.map(f=><div key={f.label} className={'detail-field '+(f.label==='توضیحات'?'detail-field-wide':'')}><dt className="text-muted-foreground">{t(f.label)}</dt><dd className="font-medium">{t(f.value)}</dd></div>)}</dl>
    </Panel>
    <Panel title={t("فعالیت‌ها")} action={<Activity size={18} className="text-muted-foreground" aria-hidden="true"/>}>
      <ol className="detail-activity">{detail.activity.map((a,i)=><li key={i} className="flex items-start gap-3"><span aria-hidden="true" className="mt-2 size-2 shrink-0 rounded-full bg-[#718077]"/><span className="text-sm leading-relaxed">{t(a)}</span></li>)}</ol>
    </Panel>
  </div>;
}
export function RecordDrawer({detail,onClose}:{detail:RecordDetail|null;onClose:()=>void}){
 const {t,n,language,uiDir}=useLocale();
  return <Drawer direction={uiDir==='rtl'?'left':'right'} open={!!detail} onOpenChange={open=>{if(!open)onClose()}}><DrawerContent dir={uiDir} className="detail-drawer neo-detail-drawer"><DrawerHeader className="text-start px-5 shrink-0"><div className="flex items-center gap-3">{detail?.kind==='product'&&<div className="grid size-12 shrink-0 place-items-center rounded-2xl bg-[#dce2dd]"><Package size={23} aria-hidden="true"/></div>}<div className="min-w-0"><DrawerTitle className="break-words text-xl">{t(detail?.title??'جزئیات')}</DrawerTitle><DrawerDescription className="mt-1">{t(detail?.subtitle??'اطلاعات رکورد')}</DrawerDescription></div></div></DrawerHeader>
    {detail&&<div className="drawer-body flex-1"><Reveal key={detail.kind+'-'+detail.id} delay={0.16}><DetailBody detail={detail}/></Reveal></div>}
    <DrawerFooter className="px-5 flex flex-row flex-wrap gap-3 shrink-0 border-t border-black/5"><DrawerClose asChild><Button variant="outline" className="rounded-full min-h-11">{t("بستن")}</Button></DrawerClose>{detail&&<Button asChild className="rounded-full min-h-11"><Link href={`/details/${detail.kind}/${detail.id}`}>{t("صفحه کامل")} <ExternalLink size={15}/></Link></Button>}</DrawerFooter>
  </DrawerContent></Drawer>;
}
export function FullDetail({detail}:{detail:RecordDetail}){
 const {t,n,language,uiDir}=useLocale();
  return <main id="main-content" tabIndex={-1} className="scene"><Reveal className="mx-auto max-w-4xl"><SurfaceCard enter={false} contentClassName="p-4 sm:p-8 gap-6"><PageHeader title={detail.title} description={detail.subtitle} breadcrumb={t('فروشگاه')+' / '+t('جزئیات')} actions={<><BackgroundMotionButton/><Button asChild variant="outline" className="rounded-full min-h-11"><Link href="/"><ArrowRight size={15}/>{t("بازگشت به داشبورد")}</Link></Button></>}/><DetailBody detail={detail}/></SurfaceCard></Reveal></main>;
}
