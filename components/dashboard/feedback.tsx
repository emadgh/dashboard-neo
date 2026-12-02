'use client';
import {useState,type ReactNode} from 'react';
import {AlertDialog,AlertDialogContent,AlertDialogHeader,AlertDialogTitle,AlertDialogDescription,AlertDialogFooter,AlertDialogCancel,AlertDialogAction,AlertDialogTrigger} from '@/components/ui/alert-dialog';
import {Button} from '@/components/ui/button';
import {Skeleton} from '@/components/ui/skeleton';
import {Panel} from './primitives';
export function ConfirmAction({label,title,description,onConfirm}:{label:string;title:string;description:string;onConfirm:()=>void}){
 const [open,setOpen]=useState(false);
 return <AlertDialog open={open} onOpenChange={setOpen}><AlertDialogTrigger asChild><Button variant="outline" className="min-h-11 rounded-full">{label}</Button></AlertDialogTrigger><AlertDialogContent className="neo-menu"><AlertDialogHeader><AlertDialogTitle>{title}</AlertDialogTitle><AlertDialogDescription>{description}</AlertDialogDescription></AlertDialogHeader><AlertDialogFooter><AlertDialogCancel>انصراف</AlertDialogCancel><AlertDialogAction onClick={onConfirm}>تأیید</AlertDialogAction></AlertDialogFooter></AlertDialogContent></AlertDialog>
}
export function DataState({state,children,onRetry}:{state:'loading'|'empty'|'error'|'ready';children?:ReactNode;onRetry?:()=>void}){
 if(state==='ready')return <>{children}</>;
 return <Panel title={state==='loading'?'در حال دریافت اطلاعات':state==='error'?'خطا در دریافت اطلاعات':'رکوردی وجود ندارد'}>{state==='loading'?<div role="status" aria-busy="true" className="space-y-3">{[1,2,3].map(i=><Skeleton key={i} className="h-10 w-full rounded-lg"/>)}</div>:<div className="space-y-3"><p className="text-sm text-muted-foreground">{state==='error'?'دریافت اطلاعات ناموفق بود.':'پس از ثبت اولین رکورد، اطلاعات اینجا نمایش داده می‌شود.'}</p>{onRetry&&<Button onClick={onRetry} variant="outline" className="min-h-11">تلاش مجدد</Button>}</div>}</Panel>
}
