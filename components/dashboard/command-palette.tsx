'use client';
import {useLocale} from '@/lib/i18n';
import {useEffect,useRef,useState} from 'react';
import {useRouter} from 'next/navigation';
import {Command,CommandInput,CommandList,CommandEmpty,CommandGroup,CommandItem} from '@/components/ui/command';
import {Dialog,DialogContent,DialogHeader,DialogTitle,DialogDescription,DialogFooter,DialogClose,DialogTrigger} from '@/components/ui/dialog';
import {Button} from '@/components/ui/button';
import {Search,X,ArrowUp,ArrowDown,CornerDownLeft,LayoutDashboard,Package,Users,ShoppingCart} from 'lucide-react';
import {useCatalog} from '@/lib/catalog';
import {customers,orders,type Kind} from '@/lib/data';

const authRoutes={'login':'ورود','register':'ثبت نام','components':'کامپوننت‌ها','forgot-password':'بازیابی گذرواژه','verify-email':'تأیید ایمیل','two-factor':'ورود دومرحله‌ای'};

export function CommandPalette({labels,onSelect,onOpen}:{labels:Record<string,string>;onSelect:(s:string)=>void;onOpen:(kind:Kind,id:string)=>void}){
 const {t,language,uiDir}=useLocale();
 const [open,setOpen]=useState(false);
 const input=useRef<HTMLInputElement>(null);
 const router=useRouter();
 const products=useCatalog();
 useEffect(()=>{
   const handler=(e:KeyboardEvent)=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();setOpen(v=>!v)}};
   window.addEventListener('keydown',handler);
   return()=>window.removeEventListener('keydown',handler);
 },[]);
 const run=(fn:()=>void)=>{setOpen(false);requestAnimationFrame(fn)};
 return <Dialog open={open} onOpenChange={setOpen}>
   <DialogTrigger asChild>
     <Button variant="outline" className="rounded-full min-h-11" aria-label={t("جستجوی سراسری")}>
       <Search size={16} aria-hidden="true"/><span className="hidden sm:inline">{t("دسترسی سریع")}</span><kbd dir="ltr" className="text-xs opacity-70 hidden lg:inline">Ctrl K</kbd>
     </Button>
   </DialogTrigger>
   <DialogContent size="lg" showCloseButton={false} className="neo-menu neo-command-dialog" dir={uiDir} onOpenAutoFocus={e=>{if(input.current){e.preventDefault();input.current.focus()}}}>
     <DialogHeader className="neo-command-header">
       <div className="min-w-0 flex-1">
         <DialogTitle>{t("دسترسی سریع")}</DialogTitle>
         <DialogDescription>{t("جستجوی صفحات و رکوردهای فروشگاه")}</DialogDescription>
       </div>
       <DialogClose asChild><Button type="button" variant="ghost" size="icon" className="neo-command-close shrink-0 rounded-xl" aria-label={t("بستن")}><X aria-hidden="true"/></Button></DialogClose>
     </DialogHeader>
     <Command dir={uiDir} className="neo-command-body">
       <CommandInput ref={input} aria-label={t("جستجوی صفحات و رکوردهای فروشگاه")} placeholder={t("جستجوی صفحات و رکوردها…")}/>
       <CommandList className="neo-command-list">
         <CommandEmpty>{t("نتیجه‌ای یافت نشد.")}</CommandEmpty>
         <CommandGroup heading={t("صفحات")}>
           {Object.entries(labels).map(([id,label])=><CommandItem key={id} value={'page '+label+' '+id} onSelect={()=>run(()=>onSelect(id))}><LayoutDashboard aria-hidden="true"/><span>{t(label)}</span></CommandItem>)}
           {Object.entries(authRoutes).map(([id,label])=><CommandItem key={id} value={id+' '+label+' '+t(label)} onSelect={()=>run(()=>router.push('/'+id))}><LayoutDashboard aria-hidden="true"/><span>{t(label)}</span></CommandItem>)}
         </CommandGroup>
         <CommandGroup heading={t("محصولات")}>{products.map(p=><CommandItem key={p.id} value={'product '+p.name+' '+t(p.name)+' '+p.id} onSelect={()=>run(()=>onOpen('product',p.id))}><Package aria-hidden="true"/><span>{t(p.name)}</span></CommandItem>)}</CommandGroup>
         <CommandGroup heading={t("مشتریان")}>{customers.map(c=><CommandItem key={c.id} value={'customer '+c.name+' '+c.id} onSelect={()=>run(()=>onOpen('customer',c.id))}><Users aria-hidden="true"/><span>{c.name}</span></CommandItem>)}</CommandGroup>
         <CommandGroup heading={t("سفارش‌ها")}>{orders.map(o=><CommandItem key={o.id} value={'order '+o.id} onSelect={()=>run(()=>onOpen('order',o.id))}><ShoppingCart aria-hidden="true"/><span>{t("سفارش")} {o.id}</span></CommandItem>)}</CommandGroup>
       </CommandList>
     </Command>
     <DialogFooter className="neo-command-footer">
       <div className="neo-command-hints" aria-hidden="true">
         <span><kbd><ArrowUp/><ArrowDown/></kbd>{language==='en'?'Navigate':'انتخاب'}</span>
         <span><kbd><CornerDownLeft/></kbd>{language==='en'?'Open':'اجرا'}</span>
       </div>
       <DialogClose asChild><Button type="button" variant="outline" size="sm" className="neo-command-dismiss rounded-lg">{t("بستن")}<kbd aria-hidden="true" dir="ltr">Esc</kbd></Button></DialogClose>
     </DialogFooter>
   </DialogContent>
 </Dialog>
}
