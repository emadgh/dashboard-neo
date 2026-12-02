'use client';
import {InputGroup,InputGroupAddon,InputGroupInput,InputGroupButton} from '@/components/ui/input-group';
import {useLocale} from '@/lib/i18n';
import { useState,type ReactNode } from 'react';
import {profile} from '@/lib/local-demo';
import Link from 'next/link';
import { Bell,ChevronDown,ShoppingCart,Package,Users,Shield,CreditCard,Settings,KeyRound,Globe,Building2,LogOut,LogIn,UserPlus,Check,Search,Menu,Pause,Play,X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Popover,PopoverContent,PopoverTrigger } from '@/components/ui/popover';
import { DropdownMenu,DropdownMenuContent,DropdownMenuGroup,DropdownMenuItem,DropdownMenuLabel,DropdownMenuSeparator,DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { PersonAvatar,useReduced } from './primitives';
import { useBackgroundPaused,setBackgroundPaused } from '@/lib/ui-preferences';
import { fa } from '@/lib/data';
import { LanguageToggle } from './language-toggle';

const eventTypes={
  order:{label:'سفارش',icon:ShoppingCart,tone:'bg-[#dce9df] text-[#23573b]'},
  inventory:{label:'موجودی',icon:Package,tone:'bg-[#f1e7d4] text-[#77520b]'},
  customer:{label:'مشتری',icon:Users,tone:'bg-[#e0e5e9] text-[#3d505e]'},
  payment:{label:'پرداخت',icon:CreditCard,tone:'bg-[#e0ebe3] text-[#23573b]'},
  security:{label:'امنیت',icon:Shield,tone:'bg-[#e9e1eb] text-[#644d68]'}
};
export type Notice={id:string;type:keyof typeof eventTypes;title:string;description:string;time:string;read:boolean;section:string};
export const initialNotices:Notice[]=[
  {id:'n1',type:'order',title:'سفارش جدید ثبت شد',description:'سفارش #8441573 در انتظار بررسی است.',time:'۵ دقیقه پیش',read:false,section:'orders'},
  {id:'n2',type:'inventory',title:'موجودی نیاز به بررسی دارد',description:'موجودی آیفون ۱۵ پرو را بررسی کنید.',time:'۲۵ دقیقه پیش',read:false,section:'inventory'},
  {id:'n3',type:'payment',title:'پرداخت موفق',description:'یک تراکنش در گزارش مالی ثبت شده است.',time:'۱ ساعت پیش',read:false,section:'payments'},
  {id:'n4',type:'customer',title:'مشتری جدید',description:'یک پروفایل جدید به فروشگاه اضافه شد.',time:'۲ ساعت پیش',read:true,section:'customers'},
  {id:'n5',type:'security',title:'ورود به حساب',description:'نشست نمایشی مدیریت فروشگاه فعال شد.',time:'امروز',read:true,section:'security'}
];
export function Notifications({events,onRead,onAllRead,onSelect}:{events:Notice[];onRead:(id:string)=>void;onAllRead:()=>void;onSelect:(s:string)=>void}){
 const {t,n,language,uiDir}=useLocale();
  const [open,setOpen]=useState(false);
  const unread=events.filter(e=>!e.read).length;
  return <Popover open={open} onOpenChange={setOpen}><PopoverTrigger asChild><Button variant="outline" size="icon" className="relative rounded-full size-11 shrink-0 bg-white/45" aria-label={language==='en'?`Notifications, ${n(unread)} unread`:`اعلان‌ها، ${fa(unread)} خوانده‌نشده`}><Bell size={18}/>{unread>0&&<span className="absolute -top-1 -end-1 min-w-5 h-5 px-1 rounded-full bg-[#39483f] border border-white text-white text-[10px] grid place-items-center">{n(Math.min(unread,99))}{unread>99?"+":""}</span>}</Button></PopoverTrigger>
    <PopoverContent dir={uiDir} side="bottom" align="end" sideOffset={10} className="neo-menu w-[min(360px,calc(100vw-24px))] p-0 gap-0">
      <div className="flex items-center justify-between flex-wrap gap-2 p-4 border-b border-black/5"><div><p className="font-semibold">{t("آخرین رویدادها")}</p><p className="text-xs text-muted-foreground mt-1"><span role="status" aria-atomic="true">{language==='en'?`${n(unread)} unread notifications`:`${fa(unread)} اعلان خوانده‌نشده`}</span></p></div><Button size="sm" variant="ghost" disabled={!unread} onClick={onAllRead} className="text-xs rounded-full min-h-11"><Check size={14}/>{t("خواندن همه")}</Button></div>
      <div className="max-h-[min(440px,65dvh)] overflow-y-auto p-2" role="list">{events.map(e=>{const tEvent=eventTypes[e.type];const Icon=tEvent.icon;return <div role="listitem" key={e.id}><button type="button" className="w-full text-start rounded-xl flex items-start gap-3 p-3 hover:bg-white/70 focus-visible:bg-white/70" onClick={()=>{onRead(e.id);setOpen(false);onSelect(e.section)}}><span className={'shrink-0 size-9 rounded-xl grid place-items-center '+tEvent.tone}><Icon size={17}/></span><span className="min-w-0 flex-1"><span className="flex items-center flex-wrap gap-2"><span className="font-medium">{t(e.title)}</span>{!e.read&&<span className="size-1.5 rounded-full bg-[#39483f]" aria-label={t("خوانده نشده")}/>}</span><span className="block text-xs text-muted-foreground mt-1 break-words leading-relaxed">{t(e.description)}</span><span className="block text-xs text-muted-foreground mt-2">{t(tEvent.label)} · {t(e.time)}</span></span></button></div>})}</div>
    </PopoverContent>
  </Popover>;
}
const accountItems=[{value:'storefront',label:'نمایش سایت',icon:Globe},{value:'agents',label:'پنل نمایندگان',icon:Building2},{value:'settings',label:'تنظیمات',icon:Settings},{value:'password',label:'تغییر گذرواژه',icon:KeyRound},{value:'security',label:'امنیت',icon:Shield}];
export function AccountMenu({onSelect}:{onSelect:(s:string)=>void}){
 const {t,n,language,uiDir}=useLocale();
  const user=profile.useValue();
  return <DropdownMenu dir={uiDir}><DropdownMenuTrigger asChild><Button variant="ghost" className="rounded-full h-auto min-h-11 px-2 gap-2 hover:bg-white/60" aria-label={t("منوی حساب مدیر فروشگاه")}>{user.avatar?<img src={user.avatar} alt="" className="size-11 rounded-full object-cover"/>:<PersonAvatar initials={user.name.slice(0,2)}/>}<span className="header-account-name text-start min-w-0"><span className="block font-medium text-sm">{t(user.name)}</span><span className="block text-xs text-muted-foreground">{t("حساب مدیریت")}</span></span><ChevronDown size={14} className="text-muted-foreground"/></Button></DropdownMenuTrigger>
    <DropdownMenuContent align="end" sideOffset={10} className="neo-menu min-w-52 p-2"><DropdownMenuLabel className="px-3 py-2">{t("حساب کاربری")}</DropdownMenuLabel><DropdownMenuSeparator/><DropdownMenuGroup>{accountItems.map(({value,label,icon:Icon})=><DropdownMenuItem key={value} onSelect={()=>onSelect(value)} className="rounded-lg gap-3 min-h-11"><Icon size={17}/>{t(label)}</DropdownMenuItem>)}</DropdownMenuGroup><DropdownMenuSeparator/><DropdownMenuLabel className="px-3 py-2 text-xs text-muted-foreground">{t("صفحات ورود و ثبت‌نام (نمونه)")}</DropdownMenuLabel><DropdownMenuGroup><DropdownMenuItem asChild className="rounded-lg gap-3 min-h-11"><Link href="/login"><LogIn size={17}/>{t("ورود به حساب")}</Link></DropdownMenuItem><DropdownMenuItem asChild className="rounded-lg gap-3 min-h-11"><Link href="/register"><UserPlus size={17}/>{t("ثبت‌نام")}</Link></DropdownMenuItem></DropdownMenuGroup><DropdownMenuSeparator/><DropdownMenuItem onSelect={()=>onSelect('logout')} className="rounded-lg min-h-11 gap-3 text-destructive focus:text-destructive"><LogOut size={17}/>{t("خروج")}</DropdownMenuItem></DropdownMenuContent>
  </DropdownMenu>;
}
export function BackgroundMotionButton(){
 const {t,n,language,uiDir}=useLocale();
  const paused=useBackgroundPaused();
  const reduced=useReduced();
  return reduced?null:<Button variant="ghost" size="icon" className="rounded-full size-11 shrink-0" aria-label={t("توقف حرکت پس‌زمینه")} aria-pressed={paused} title={t(paused?'ادامه حرکت پس‌زمینه':'توقف حرکت پس‌زمینه')} onClick={()=>setBackgroundPaused(!paused)}>{paused?<Play size={17} aria-hidden="true"/>:<Pause size={17} aria-hidden="true"/>}</Button>;
}
export function Navbar({quickAction,searchEnabled=true,query,onQuery,onMenu,onSelect,events,onRead,onAllRead}:{quickAction?:ReactNode;searchEnabled?:boolean;query:string;onQuery:(q:string)=>void;onMenu:()=>void;onSelect:(s:string)=>void;events:Notice[];onRead:(id:string)=>void;onAllRead:()=>void}){
 const {t,n,language,uiDir}=useLocale();
  return <header className="header-bar">
    <Button variant="outline" size="icon" className="mobile-nav-trigger rounded-full size-11 shrink-0" onClick={onMenu} aria-label={t("باز کردن منو")}><Menu size={18}/></Button>
    {searchEnabled&&<InputGroup className="search-box min-h-11"><InputGroupAddon><Search aria-hidden="true"/></InputGroupAddon><InputGroupInput aria-label={t("جستجو در رکوردهای این بخش")} value={query} onChange={e=>onQuery(e.target.value)} placeholder={t("جستجو در رکوردها…")} className="min-h-11"/>{query&&<InputGroupAddon align="inline-end"><InputGroupButton variant="ghost" size="icon-sm" aria-label={t("پاک کردن جستجو")} onClick={()=>onQuery('')}><X aria-hidden="true"/></InputGroupButton></InputGroupAddon>}</InputGroup>}
    <div className="flex-1"/>
    {quickAction}<LanguageToggle/><BackgroundMotionButton/>
    <Notifications events={events} onRead={onRead} onAllRead={onAllRead} onSelect={onSelect}/>
    <AccountMenu onSelect={onSelect}/>
  </header>;
}
