'use client';
import {useLocale} from '@/lib/i18n';
import Link from 'next/link';
import {Button} from '@/components/ui/button';
import {SurfaceCard} from '@/components/dashboard/primitives';
import {Brand} from '@/components/dashboard/brand';
export function ErrorScreen({code,title,description,retry}:{code:string;title:string;description:string;retry?:()=>void}){
 const {t,n,language,uiDir}=useLocale();
 return <main id="main-content" tabIndex={-1} className="neo-error-screen"><div className="grid gap-5 w-full max-w-md"><Brand centered/><SurfaceCard contentClassName="p-8 gap-4 text-center"><p className="text-6xl font-semibold numerals" dir="ltr">{code}</p><h1 className="text-xl font-semibold">{t(title)}</h1><p className="text-muted-foreground">{t(description)}</p>{retry&&<Button onClick={retry} className="rounded-full min-h-11">{t("تلاش مجدد")}</Button>}<Button asChild variant="outline" className="rounded-full min-h-11"><Link href="/">{t("بازگشت به داشبورد")}</Link></Button></SurfaceCard></div></main>
}
