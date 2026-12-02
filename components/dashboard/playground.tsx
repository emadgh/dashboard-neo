'use client';
import {useLocale} from '@/lib/i18n';
import {useState} from 'react';
import Link from 'next/link';
import {Button} from '@/components/ui/button';
import {Input} from '@/components/ui/input';
import {Badge} from '@/components/ui/badge';
import {Panel,Reveal,SurfaceCard} from './primitives';
import {PageHeader} from './page-header';
import {DataTable} from './data-table';
import {DataState,ConfirmAction} from './feedback';
import {AppearancePage} from './extra-pages';
import SpringCheck from '@/components/react-bits/springcheck';
import {toast} from 'sonner';
export function Playground(){
 const {t,n,language,uiDir}=useLocale();
 const [checked,setChecked]=useState(false),[value,setValue]=useState('');
 const [state,setState]=useState<'loading'|'empty'|'error'|'ready'>('loading');
 const rows=[{id:'a',name:'محصول نمونه',price:120},{id:'b',name:'هدفون',price:149},{id:'c',name:'کوله',price:59}];
 return <main id="main-content" tabIndex={-1} className="scene"><Reveal className="grid gap-6 max-w-6xl mx-auto"><SurfaceCard contentClassName="p-6"><PageHeader title={t("کتابخانه کامپوننت‌ها")} description={t("نمونه زنده Design System نقره")} actions={<Button asChild variant="outline"><Link href="/">{t("داشبورد")}</Link></Button>}/></SurfaceCard><div className="demo-summary-grid"><Panel title={t("رنگ و تایپوگرافی")}><div className="flex flex-wrap gap-2">{['#0a0a0a','#686b69','#bfc1c0','#dedfdd','#f5f5f4'].map(c=><div key={c}><div style={{background:c}} className="size-12 rounded-lg border"/><small dir="ltr">{c}</small></div>)}</div><h2 className="text-2xl mt-4">{t("عنوان صفحه")}</h2><p className="text-sm text-muted-foreground">{t("فونت Yekan و مقیاس متن")}</p></Panel><Panel title={t("دکمه‌ها و وضعیت‌ها")}><div className="flex flex-wrap gap-2"><Button>{t("عملیات اصلی")}</Button><Button variant="outline">{t("ثانویه")}</Button><Button disabled>{t("غیرفعال")}</Button><Badge className="status-positive">{t("موفق")}</Badge><Badge className="status-pending">{t("در انتظار")}</Badge></div></Panel><Panel title={t("فرم و Micro Components")}><div className="grid gap-4"><Input aria-label={t("ورودی نمونه")} value={value} onChange={e=>setValue(e.target.value)} placeholder={t("ورودی نمونه")}/><SpringCheck label={t("گزینه نمونه")} checked={checked} onChange={setChecked} strike="none" color="#85938b" fillColor="#85938b" doneOpacity={1}/></div></Panel><Panel title={t("Toast و تأیید عملیات")}><div className="flex flex-wrap gap-2"><Button onClick={()=>toast.success(t("عملیات نمونه موفق بود."))}>{t("موفقیت")}</Button><Button variant="outline" onClick={()=>toast.error(t("خطای نمونه"))}>{t("خطا")}</Button><Button variant="outline" onClick={()=>toast.warning(t("هشدار نمونه"))}>{t("هشدار")}</Button><ConfirmAction label={t("تأیید")} title={t("انجام عملیات نمونه؟")} description={t("هیچ داده‌ای تغییر نمی‌کند.")} onConfirm={()=>toast.info(t("تأیید شد."))}/></div></Panel></div><Panel title="DataTable"><DataTable label={t("جدول Playground")} rows={rows} rowKey={r=>r.id} columns={[{id:'name',label:'نام',value:r=>r.name},{id:'price',label:'قیمت',value:r=>r.price}]}/></Panel><Panel title={t("وضعیت‌های داده")}><div className="flex flex-wrap gap-2 mb-4">{(['loading','empty','error','ready'] as const).map(s=><Button variant={state===s?'default':'outline'} key={s} onClick={()=>setState(s)}>{s}</Button>)}</div><DataState state={state} onRetry={()=>setState('ready')}><p>{t("داده نمونه آماده است.")}</p></DataState></Panel><AppearancePage/><Panel title={t("Layoutها")}><div className="flex flex-wrap gap-2">{['/login','/register','/forgot-password','/verify-email','/two-factor','/403','/500','/maintenance','/missing'].map(path=><Button key={path} variant="outline" asChild><Link href={path}>{path}</Link></Button>)}</div></Panel></Reveal></main>
}
