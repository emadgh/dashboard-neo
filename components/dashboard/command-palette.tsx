'use client';
import {useLocale} from '@/lib/i18n';
import {useEffect,useState} from 'react';
import {useRouter} from 'next/navigation';
import {Command,CommandInput,CommandList,CommandEmpty,CommandGroup,CommandItem} from '@/components/ui/command';
import {Dialog,DialogContent,DialogTitle,DialogDescription} from '@/components/ui/dialog';
import {Button} from '@/components/ui/button';
import {Search} from 'lucide-react';
import {useCatalog} from '@/lib/catalog';
import {customers,orders,type Kind} from '@/lib/data';
export function CommandPalette({labels,onSelect,onOpen}:{labels:Record<string,string>;onSelect:(s:string)=>void;onOpen:(kind:Kind,id:string)=>void}){
 const {t,n,language,uiDir}=useLocale();
 const [open,setOpen]=useState(false);const router=useRouter();const products=useCatalog();
 useEffect(()=>{const handler=(e:KeyboardEvent)=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();setOpen(v=>!v)}};window.addEventListener('keydown',handler);return()=>window.removeEventListener('keydown',handler)},[]);
 const run=(fn:()=>void)=>{setOpen(false);requestAnimationFrame(fn)};
 return <><Button variant="outline" className="rounded-full min-h-11" onClick={()=>setOpen(true)} aria-label={t("جستجوی سراسری")}><Search size={16}/><span className="hidden sm:inline">{t("دسترسی سریع")}</span><kbd dir="ltr" className="text-xs opacity-70 hidden lg:inline">Ctrl K</kbd></Button><Dialog open={open} onOpenChange={setOpen}><DialogContent size="lg" className="neo-menu p-3"><DialogTitle className="sr-only">{t("دسترسی سریع")}</DialogTitle><DialogDescription className="sr-only">{t("جستجوی صفحات و رکوردهای فروشگاه")}</DialogDescription><Command dir={uiDir}><CommandInput placeholder={t("جستجوی صفحات و رکوردها…")}/><CommandList className="max-h-[55vh]"><CommandEmpty>{t("نتیجه‌ای یافت نشد.")}</CommandEmpty><CommandGroup heading={t("صفحات")}>{Object.entries(labels).map(([id,label])=><CommandItem key={id} value={'page '+label+' '+id} onSelect={()=>run(()=>onSelect(id))}>{t(label)}</CommandItem>)}{Object.entries({'login':'ورود','register':'ثبت نام','components':'کامپوننت‌ها','forgot-password':'بازیابی گذرواژه','verify-email':'تأیید ایمیل','two-factor':'ورود دومرحله‌ای'}).map(([id,label])=><CommandItem key={id} value={id+' '+label} onSelect={()=>run(()=>router.push('/'+id))}>{label}</CommandItem>)}</CommandGroup><CommandGroup heading={t("محصولات")}>{products.map(p=><CommandItem key={p.id} value={'product '+p.name+' '+t(p.name)+' '+p.id} onSelect={()=>run(()=>onOpen('product',p.id))}>{t(p.name)}</CommandItem>)}</CommandGroup><CommandGroup heading={t("مشتریان")}>{customers.map(c=><CommandItem key={c.id} value={'customer '+c.name+' '+c.id} onSelect={()=>run(()=>onOpen('customer',c.id))}>{c.name}</CommandItem>)}</CommandGroup><CommandGroup heading={t("سفارش‌ها")}>{orders.map(o=><CommandItem key={o.id} value={'order '+o.id} onSelect={()=>run(()=>onOpen('order',o.id))}>{t("سفارش")} {o.id}</CommandItem>)}</CommandGroup></CommandList></Command></DialogContent></Dialog></>
}
