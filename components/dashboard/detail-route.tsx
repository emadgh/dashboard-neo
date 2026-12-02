'use client';
import {useLocale} from '@/lib/i18n';
import Link from 'next/link';
import { useCatalog } from '@/lib/catalog';
import { getDetail } from '@/lib/data';
import { FullDetail } from './details';
import { Panel } from './primitives';
import { Button } from '@/components/ui/button';
import { BackgroundMotionButton } from './navbar';
export function DetailRoute({kind,id}:{kind:string;id:string}){
 const {t,n,language,uiDir}=useLocale();
  const catalog=useCatalog();
  const detail=getDetail(kind,id,catalog);
  return detail?<FullDetail detail={detail}/>:<main id="main-content" tabIndex={-1} className="scene"><Panel title={t("رکورد یافت نشد")} action={<BackgroundMotionButton/>}><p className="mb-4 text-muted-foreground">{t("این رکورد در داده‌های فعلی این مرورگر وجود ندارد.")}</p><Button asChild><Link href="/">{t("بازگشت به داشبورد")}</Link></Button></Panel></main>;
}
