'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { useCatalog } from '@/lib/catalog';
import { Panel,ProductIcon,SurfaceCard } from './primitives';
import { money } from '@/lib/data';
import { CardContent } from '@/components/ui/card';

export function AccountPage({section,onSelect}:{section:string;onSelect:(s:string)=>void}){
  const catalog=useCatalog();
  const [exited,setExited]=useState(false);
  if(section==='storefront')return <Panel title="پیش‌نمایش فروشگاه" enter={false}><p className="text-sm text-muted-foreground mb-4">نمایش محلی محصولات منتشرشده؛ فروشگاه عمومی متصل نیست.</p><div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{catalog.filter(p=>p.published!==false).map(p=><SurfaceCard key={p.id} contentClassName="py-4"><CardContent className="space-y-3"><ProductIcon name={p.icon}/><p className="font-medium break-words">{p.name}</p><p>{money(p.price,2)}</p></CardContent></SurfaceCard>)}</div></Panel>;
  if(section==='logout')return <Panel title="خروج از حساب"><p role="status" className="text-muted-foreground mb-4">{exited?'خروج نمایشی انجام شد؛ این نسخه نشست احراز هویت واقعی ندارد.':'در نسخه نمایشی، خروج از حساب واقعی در دسترس نیست.'}</p><div className="flex flex-wrap gap-3"><Button onClick={()=>setExited(true)} disabled={exited} className="rounded-full">خروج نمایشی</Button><Button variant="outline" onClick={()=>onSelect('dashboard')} className="rounded-full">بازگشت</Button></div></Panel>;
  const descriptions:Record<string,string>={agents:'پنل نمایندگان هنوز به سرویس نمایندگان متصل نیست.',settings:'تنظیمات حساب به سرویس مدیریت کاربران متصل نیست.',password:'برای تغییر گذرواژه واقعی باید سرویس احراز هویت متصل شود. در این نسخه گذرواژه‌ای دریافت یا ذخیره نمی‌شود.',security:'اطلاعات نشست، احراز هویت دومرحله‌ای و مدیریت دستگاه‌ها پس از اتصال سرویس امنیت در دسترس خواهد بود.'};
  return <Panel title="وضعیت سرویس"><p className="text-muted-foreground leading-relaxed">{descriptions[section]??'این بخش به سرویس واقعی متصل نیست.'}</p><Button variant="outline" className="rounded-full min-h-11 mt-5" onClick={()=>onSelect('dashboard')}>بازگشت به داشبورد</Button></Panel>;
}
