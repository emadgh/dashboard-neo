'use client';
import {useLocale} from '@/lib/i18n';
import {useState,type ReactNode} from 'react';
import {AlertDialog,AlertDialogContent,AlertDialogHeader,AlertDialogTitle,AlertDialogDescription,AlertDialogFooter,AlertDialogCancel,AlertDialogAction,AlertDialogTrigger} from '@/components/ui/alert-dialog';
import {Button} from '@/components/ui/button';
import {Skeleton} from '@/components/ui/skeleton';
import {Panel} from './primitives';
export function ConfirmAction({label,title,description,onConfirm}:{label:string;title:string;description:string;onConfirm:()=>void}){
 const {t,n,language,uiDir}=useLocale();
 const [open,setOpen]=useState(false);
 return <AlertDialog open={open} onOpenChange={setOpen}><AlertDialogTrigger asChild><Button variant="outline" className="min-h-11 rounded-full">{t(label)}</Button></AlertDialogTrigger><AlertDialogContent className="neo-menu"><AlertDialogHeader><AlertDialogTitle>{t(title)}</AlertDialogTitle><AlertDialogDescription>{t(description)}</AlertDialogDescription></AlertDialogHeader><AlertDialogFooter><AlertDialogCancel>{t("انصراف")}</AlertDialogCancel><AlertDialogAction onClick={onConfirm}>{t("تأیید")}</AlertDialogAction></AlertDialogFooter></AlertDialogContent></AlertDialog>
}
export function DataState({state,children,onRetry}:{state:'loading'|'empty'|'error'|'ready';children?:ReactNode;onRetry?:()=>void}){
 const {t,n,language,uiDir}=useLocale();
 if(state==='ready')return <>{children}</>;
 return <Panel title={state==='loading'?'در حال دریافت اطلاعات':state==='error'?'خطا در دریافت اطلاعات':'رکوردی وجود ندارد'}>{state==='loading'?<div role="status" aria-busy="true" className="space-y-3">{[1,2,3].map(i=><Skeleton key={i} className="h-10 w-full rounded-lg"/>)}</div>:<div className="space-y-3"><p className="text-sm text-muted-foreground">{t(state==='error'?'دریافت اطلاعات ناموفق بود.':'پس از ثبت اولین رکورد، اطلاعات اینجا نمایش داده می‌شود.')}</p>{onRetry&&<Button onClick={onRetry} variant="outline" className="min-h-11">{t("تلاش مجدد")}</Button>}</div>}</Panel>
}
