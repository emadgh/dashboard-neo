'use client';
import {useLocale} from '@/lib/i18n';
import {useState,type FormEvent} from 'react';
import Link from 'next/link';
import {Button} from '@/components/ui/button';
import {Input} from '@/components/ui/input';
import {AuthField} from './auth-form';
import {SurfaceCard} from '@/components/dashboard/primitives';
import {PageHeader} from '@/components/dashboard/page-header';
export function AuthExtra({mode}:{mode:'forgot'|'verify'|'otp'}){
 const {t,n,language,uiDir}=useLocale();
 const [value,setValue]=useState(''),[message,setMessage]=useState('');
 const email=mode==='forgot';
 const title=mode==='forgot'?'بازیابی گذرواژه':mode==='verify'?'تأیید ایمیل':'ورود دومرحله‌ای';
 const submit=(e:FormEvent)=>{e.preventDefault();if(!email&&!/^\d{6}$/.test(value)){setMessage('کد نمونه شش‌رقمی وارد کنید.');return}setMessage(email?'درخواست نمونه ثبت شد؛ هیچ ایمیلی ارسال نشده است.':'قالب کد معتبر است؛ تأیید واقعی انجام نشده است.');setValue('')};
 return <SurfaceCard className="auth-card" contentClassName="auth-card-inner"><div className="auth-heading"><PageHeader title={title} description={t("این مرحله صرفاً نمایش رابط کاربری است.")}/></div><form onSubmit={submit} className="auth-form"><AuthField id="auth-extra" label={email?'ایمیل نمونه':'کد شش‌رقمی نمونه'}><Input id="auth-extra" value={value} onChange={e=>setValue(e.target.value)} type={email?'email':'text'} inputMode={email?'email':'numeric'} autoComplete="off" maxLength={email?254:6} required dir="ltr" className="auth-input"/></AuthField><Button type="submit" className="min-h-12 rounded-full">{t("بررسی نمونه")}</Button><p role="status" className="text-sm text-muted-foreground">{t(message)}</p><Button asChild variant="outline" className="rounded-full min-h-11"><Link href="/login">{t("بازگشت به ورود")}</Link></Button></form></SurfaceCard>
}
