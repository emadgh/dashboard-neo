'use client';
import {useLocale} from '@/lib/i18n';
import { useState,type FormEvent } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { CardContent } from '@/components/ui/card';
import { useCatalog } from '@/lib/catalog';
import { Panel,ProductIcon,SurfaceCard } from './primitives';
import { money } from '@/lib/data';
import { DemoNote,AdminRecords } from './demo-pages';
import { AuthField,PasswordInput } from '@/components/auth/auth-form';
import SpringCheck from '@/components/react-bits/springcheck';

function DemoCheck({label,checked,onChange}:{label:string;checked:boolean;onChange:(b:boolean)=>void}){
 const {t,n,language,uiDir}=useLocale();
 return <SpringCheck className="form-check min-h-11" label={t(label)} checked={checked} onChange={onChange} boxSize={22} boxRadius={7} color="#28322b" fillColor="#28322b" checkColor="#fff" fontSize={14} doneOpacity={1} strike="none"/>
}
function SettingsPage(){
 const {t,n,language,uiDir}=useLocale();
 const [store,setStore]=useState('فروشگاه نقره');
 const [email,setEmail]=useState('demo@example.com');
 const [orders,setOrders]=useState(true);
 const [inventory,setInventory]=useState(true);
 const [newsletter,setNewsletter]=useState(false);
 const [message,setMessage]=useState('');
 const submit=(e:FormEvent<HTMLFormElement>)=>{e.preventDefault();setMessage('تنظیمات نمونه اعمال شد؛ تغییرات فقط تا خروج از این بخش باقی می‌مانند.')};
 return <><DemoNote/><form className="demo-settings-grid" onSubmit={submit}><Panel title={t("مشخصات فروشگاه")}><div className="form-fields"><div className="form-field"><Label htmlFor="demo-store">{t("نام فروشگاه")}</Label><Input id="demo-store" required value={store} onChange={e=>{setStore(e.target.value);setMessage('')}} maxLength={100} className="min-h-11"/></div><div className="form-field"><Label htmlFor="demo-email">{t("ایمیل نمونه")}</Label><Input id="demo-email" required type="email" dir="ltr" value={email} onChange={e=>{setEmail(e.target.value);setMessage('')}} className="min-h-11"/></div><div className="form-field"><Label htmlFor="demo-lang">{t("زبان")}</Label><Input id="demo-lang" value={language==="en"?"English (LTR)":"فارسی (RTL)"} readOnly className="min-h-11"/></div><div className="form-field"><Label htmlFor="demo-currency">{t("واحد پول")}</Label><Input id="demo-currency" value={t("دلار آمریکا (USD)")} readOnly className="min-h-11"/></div></div></Panel><Panel title={t("ترجیحات اعلان")}><div className="grid gap-3"><DemoCheck label={t("اعلان سفارش جدید")} checked={orders} onChange={setOrders}/><DemoCheck label={t("هشدار موجودی")} checked={inventory} onChange={setInventory}/><DemoCheck label={t("خبرنامه نمونه")} checked={newsletter} onChange={setNewsletter}/></div></Panel><div className="col-span-full flex flex-wrap items-center gap-3"><Button type="submit" className="rounded-full min-h-11">{t("اعمال تنظیمات نمونه")}</Button><p role="status" className="text-sm text-muted-foreground">{t(message)}</p></div></form></>
}
function PasswordPage(){
 const {t,n,language,uiDir}=useLocale();
 const [old,setOld]=useState(''),[next,setNext]=useState(''),[confirm,setConfirm]=useState('');
 const [message,setMessage]=useState(''),[success,setSuccess]=useState(false);
 const submit=(e:FormEvent<HTMLFormElement>)=>{e.preventDefault();setSuccess(false);if(old.length<8||next.length<8){setMessage('گذرواژه نمونه باید حداقل ۸ نویسه داشته باشد.');return}if(next!==confirm){setMessage('تکرار گذرواژه یکسان نیست.');return}if(old===next){setMessage('گذرواژه جدید باید متفاوت باشد.');return}setOld('');setNext('');setConfirm('');setSuccess(true);setMessage('اعتبارسنجی نمونه موفق بود؛ هیچ گذرواژه واقعی تغییر نکرد.')};
 return <><DemoNote>{t("فقط از گذرواژه‌های ساختگی استفاده کنید. هیچ گذرواژه‌ای ذخیره یا ارسال نمی‌شود.")}</DemoNote><Panel title={t("تغییر گذرواژه نمونه")} className="max-w-2xl"><form noValidate onSubmit={submit} className="grid gap-4"><AuthField id="old-pass" label={t("گذرواژه فعلی نمونه")}><PasswordInput id="old-pass" value={old} onChange={setOld} autoComplete="current-password"/></AuthField><AuthField id="new-pass" label={t("گذرواژه جدید نمونه")}><PasswordInput id="new-pass" value={next} onChange={setNext} autoComplete="new-password"/></AuthField><AuthField id="confirm-pass" label={t("تکرار گذرواژه جدید")}><PasswordInput id="confirm-pass" value={confirm} onChange={setConfirm} autoComplete="new-password"/></AuthField><p role="status" className={success?'text-sm text-[#176449]':'field-error'}>{message}</p><Button type="submit" className="rounded-full min-h-11 justify-self-start">{t("بررسی تغییر گذرواژه")}</Button></form></Panel></>
}
function SecurityPage(){
 const {t,n,language,uiDir}=useLocale();
 const [twoFactor,setTwoFactor]=useState(false),[alerts,setAlerts]=useState(true);
 return <><Panel title={t("تنظیمات امنیتی نمونه")}><div className="grid gap-3"><DemoCheck label={t("احراز هویت دومرحله‌ای (نمایشی)")} checked={twoFactor} onChange={setTwoFactor}/><DemoCheck label={t("هشدار ورود جدید (نمایشی)")} checked={alerts} onChange={setAlerts}/><p className="text-sm text-muted-foreground">{t("این گزینه‌ها فقط وضعیت رابط نمونه را تغییر می‌دهند و حفاظت واقعی ایجاد نمی‌کنند.")}</p></div></Panel><AdminRecords section="security"/></>
}
export function AccountPage({section,onSelect}:{section:string;onSelect:(s:string)=>void}){
 const {t,n,language,uiDir}=useLocale();
 const catalog=useCatalog();
 if(section==='settings')return <SettingsPage/>;
 if(section==='password')return <PasswordPage/>;
 if(section==='security')return <SecurityPage/>;
 if(section==='storefront')return <><DemoNote>{t("پیش‌نمایش محلی محصولات منتشرشده؛ فروشگاه عمومی نیست.")}</DemoNote><div className="demo-summary-grid">{catalog.filter(p=>p.published!==false).map(p=><SurfaceCard key={p.id} contentClassName="py-4"><CardContent className="space-y-3"><ProductIcon name={p.icon}/><p className="font-medium break-words">{t(p.name)}</p><p>{language==='en'?'$'+n(p.price,2):money(p.price,2)}</p></CardContent></SurfaceCard>)}</div></>;
 return <Panel title={t("خروج از محیط نمونه")}><p className="text-muted-foreground mb-4">{t("با انتخاب خروج به صفحه ورود منتقل می‌شوید. این نسخه نشست احراز هویت واقعی ندارد.")}</p><div className="flex flex-wrap gap-3"><Button asChild className="rounded-full min-h-11"><Link href="/login">{t("خروج و رفتن به صفحه ورود")}</Link></Button><Button variant="outline" onClick={()=>onSelect('dashboard')} className="rounded-full min-h-11">{t("انصراف")}</Button></div></Panel>;
}
+n(p.price,2):money(p.price,2)}</p></CardContent></SurfaceCard>)}</div></>;
 return <Panel title={t("خروج از محیط نمونه")}><p className="text-muted-foreground mb-4">{t("با انتخاب خروج به صفحه ورود منتقل می‌شوید. این نسخه نشست احراز هویت واقعی ندارد.")}</p><div className="flex flex-wrap gap-3"><Button asChild className="rounded-full min-h-11"><Link href="/login">{t("خروج و رفتن به صفحه ورود")}</Link></Button><Button variant="outline" onClick={()=>onSelect('dashboard')} className="rounded-full min-h-11">{t("انصراف")}</Button></div></Panel>;
}
