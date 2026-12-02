'use client';
import {useEffect,useState} from 'react';
import {useRouter} from 'next/navigation';
import {Command,CommandInput,CommandList,CommandEmpty,CommandGroup,CommandItem} from '@/components/ui/command';
import {Dialog,DialogContent,DialogTitle,DialogDescription} from '@/components/ui/dialog';
import {Button} from '@/components/ui/button';
import {Search} from 'lucide-react';
import {useCatalog} from '@/lib/catalog';
import {customers,orders,type Kind} from '@/lib/data';
export function CommandPalette({labels,onSelect,onOpen}:{labels:Record<string,string>;onSelect:(s:string)=>void;onOpen:(kind:Kind,id:string)=>void}){
 const [open,setOpen]=useState(false);const router=useRouter();const products=useCatalog();
 useEffect(()=>{const handler=(e:KeyboardEvent)=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();setOpen(v=>!v)}};window.addEventListener('keydown',handler);return()=>window.removeEventListener('keydown',handler)},[]);
 const run=(fn:()=>void)=>{setOpen(false);requestAnimationFrame(fn)};
 return <><Button variant="outline" className="rounded-full min-h-11" onClick={()=>setOpen(true)} aria-label="جستجوی سراسری"><Search size={16}/><span className="hidden sm:inline">دسترسی سریع</span><kbd dir="ltr" className="text-xs opacity-70 hidden lg:inline">Ctrl K</kbd></Button><Dialog open={open} onOpenChange={setOpen}><DialogContent className="neo-menu max-w-xl p-3"><DialogTitle className="sr-only">دسترسی سریع</DialogTitle><DialogDescription className="sr-only">جستجوی صفحات و رکوردهای فروشگاه</DialogDescription><Command dir="rtl"><CommandInput placeholder="جستجوی صفحات و رکوردها…"/><CommandList className="max-h-[55vh]"><CommandEmpty>نتیجه‌ای یافت نشد.</CommandEmpty><CommandGroup heading="صفحات">{Object.entries(labels).map(([id,label])=><CommandItem key={id} value={'page '+label+' '+id} onSelect={()=>run(()=>onSelect(id))}>{label}</CommandItem>)}{(['login','register','components','forgot-password','verify-email','two-factor'] as const).map(id=><CommandItem key={id} value={id+' '+({login:'ورود',register:'ثبت نام',components:'کامپوننت‌ها','forgot-password':'بازیابی گذرواژه','verify-email':'تأیید ایمیل','two-factor':'ورود دومرحله‌ای'}[id])} onSelect={()=>run(()=>router.push('/'+id))}>{{login:'ورود',register:'ثبت نام',components:'کامپوننت‌ها'}[id]}</CommandItem>)}</CommandGroup><CommandGroup heading="محصولات">{products.map(p=><CommandItem key={p.id} value={'product '+p.name+' '+p.id} onSelect={()=>run(()=>onOpen('product',p.id))}>{p.name}</CommandItem>)}</CommandGroup><CommandGroup heading="مشتریان">{customers.map(c=><CommandItem key={c.id} value={'customer '+c.name+' '+c.id} onSelect={()=>run(()=>onOpen('customer',c.id))}>{c.name}</CommandItem>)}</CommandGroup><CommandGroup heading="سفارش‌ها">{orders.map(o=><CommandItem key={o.id} value={'order '+o.id} onSelect={()=>run(()=>onOpen('order',o.id))}>سفارش {o.id}</CommandItem>)}</CommandGroup></CommandList></Command></DialogContent></Dialog></>
}
