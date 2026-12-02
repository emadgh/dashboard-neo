'use client';
import {Alert,AlertTitle,AlertDescription} from '@/components/ui/alert';
import {Empty,EmptyHeader,EmptyTitle,EmptyDescription,EmptyContent} from '@/components/ui/empty';
import {useLocale} from '@/lib/i18n';
import {useState,type ReactNode} from 'react';
import {AlertDialog,AlertDialogContent,AlertDialogHeader,AlertDialogTitle,AlertDialogDescription,AlertDialogFooter,AlertDialogCancel,AlertDialogAction,AlertDialogTrigger} from '@/components/ui/alert-dialog';
import {Button} from '@/components/ui/button';
import {Skeleton} from '@/components/ui/skeleton';
import {Panel} from './primitives';
export function ConfirmAction({label,title,description,onConfirm}:{label:string;title:string;description:string;onConfirm:()=>void}){
 const {t,n,language,uiDir}=useLocale();
 const [open,setOpen]=useState(false);
 return <AlertDialog open={open} onOpenChange={setOpen}><AlertDialogTrigger asChild><Button variant="outline" className="min-h-11 rounded-full">{t(label)}</Button></AlertDialogTrigger><AlertDialogContent size="sm" className="neo-menu"><AlertDialogHeader><AlertDialogTitle>{t(title)}</AlertDialogTitle><AlertDialogDescription>{t(description)}</AlertDialogDescription></AlertDialogHeader><AlertDialogFooter><AlertDialogCancel>{t("انصراف")}</AlertDialogCancel><AlertDialogAction onClick={onConfirm}>{t("تأیید")}</AlertDialogAction></AlertDialogFooter></AlertDialogContent></AlertDialog>
}
export function DataState({state,children,onRetry}:{state:'loading'|'empty'|'error'|'ready';children?:ReactNode;onRetry?:()=>void}){
 const {t,n,language,uiDir}=useLocale();
 if(state==='ready')return <>{children}</>;
 if(state==='loading')return <Panel title={t('در حال دریافت اطلاعات')}><div role="status" aria-busy="true" className="flex flex-col gap-3">{[1,2,3].map(i=><Skeleton key={i} className="h-10 w-full rounded-lg"/>)}</div></Panel>;
 if(state==='error')return <Alert variant="destructive"><AlertTitle>{t('خطا در دریافت اطلاعات')}</AlertTitle><AlertDescription>{t('دریافت اطلاعات ناموفق بود.')}{onRetry&&<Button onClick={onRetry} variant="outline" className="min-h-11">{t('تلاش مجدد')}</Button>}</AlertDescription></Alert>;
 return <Empty><EmptyHeader><EmptyTitle>{t('رکوردی وجود ندارد')}</EmptyTitle><EmptyDescription>{t('پس از ثبت اولین رکورد، اطلاعات اینجا نمایش داده می‌شود.')}</EmptyDescription></EmptyHeader>{onRetry&&<EmptyContent><Button onClick={onRetry} variant="outline" className="min-h-11">{t('تلاش مجدد')}</Button></EmptyContent>}</Empty>
}
