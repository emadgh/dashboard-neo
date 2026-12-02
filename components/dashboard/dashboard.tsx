'use client';
import { useState } from 'react';
import { Bell,Search,Menu,ShoppingBag,PanelRightClose } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card,CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select,SelectContent,SelectItem,SelectTrigger,SelectValue } from '@/components/ui/select';
import { Drawer,DrawerContent,DrawerTitle,DrawerDescription,DrawerHeader,DrawerClose } from '@/components/ui/drawer';
import { Sidebar,SidebarContent,SidebarHeader,SidebarFooter,SidebarProvider } from '@/components/ui/sidebar';
import GlassSurface from '@/components/react-bits/glasssurface';
import { Branch,Change,MetricNumber,Panel,PersonAvatar,Reveal } from './primitives';
import { SummaryChart } from './summary-chart';
import { Orders,ProductList,CustomerList } from './records';
import { RecordDrawer } from './details';
import { metrics,navigation,getDetail,type Kind,type RecordDetail } from '@/lib/data';

const labels=Object.fromEntries(navigation.flatMap(g=>g.children.map(c=>[c.value,c.label])));
const periods:Record<string,{title:string;factor:number}>={year:{title:'سال گذشته',factor:1},month:{title:'ماه جاری (نمونه)',factor:.22},all:{title:'تمام دوره‌ها (نمونه)',factor:1.75}};

function Brand(){
  return <div className="flex items-center gap-3"><GlassSurface width={44} height={44} borderRadius={16} backgroundOpacity={.65} saturation={.85} distortionScale={-8} redOffset={0} greenOffset={0} blueOffset={0} refraction={false} className="shrink-0"><ShoppingBag size={21} strokeWidth={1.7}/></GlassSurface><div className="min-w-0"><p className="font-bold text-[21px] leading-tight">نقره<span className="text-[#7b817e]">.</span></p><p className="text-xs text-muted-foreground mt-1">مدیریت فروشگاه</p></div></div>;
}
function Nav({section,onSelect}:{section:string;onSelect:(s:string)=>void}){
  return <Branch key={section} items={navigation} defaultOpen={[0,1,2]} defaultActive={section} onSelect={onSelect}/>;
}
function Metrics({factor}:{factor:number}){
  return <div className="metric-grid">{metrics.map((m,i)=>{
    const value=m.unit==='٪'?Math.min(100,m.value*(factor===1?1:factor<1?.93:1.05)):m.value*factor;
    return <Reveal key={m.id} delay={i*35} className="h-full"><Card className="surface metric-card"><CardContent className="px-4 space-y-3"><p className="text-sm text-muted-foreground leading-relaxed">{m.label}</p><div className="flex flex-wrap items-baseline gap-1"><span className="metric-value"><MetricNumber key={value} value={value} digits={m.digits}/></span><span className="text-xs text-muted-foreground">{m.unit}</span></div><div className="flex flex-wrap items-center justify-between gap-2"><Change value={m.change}/>{m.comparison&&<span dir="ltr" className="text-[11px] text-muted-foreground">({m.comparison})</span>}</div></CardContent></Card></Reveal>;
  })}</div>;
}

export default function Dashboard(){
  const [section,setSection]=useState('dashboard');
  const [period,setPeriod]=useState('year');
  const [query,setQuery]=useState('');
  const [mobile,setMobile]=useState(false);
  const [detail,setDetail]=useState<RecordDetail|null>(null);
  const [notice,setNotice]=useState(false);
  const onSelect=(s:string)=>{setSection(s);setQuery('');setMobile(false)};
  const onOpen=(kind:Kind,id:string)=>setDetail(getDetail(kind,id)??null);
  const factor=periods[period].factor;
  return <SidebarProvider defaultOpen={true}><div className="scene"><div className="workspace">
    <Sidebar side="right" collapsible="none" className="desktop-sidebar side-panel !w-full px-4 py-5"><SidebarHeader className="p-2 mb-4"><Brand/></SidebarHeader><SidebarContent className="overflow-visible"><Nav section={section} onSelect={onSelect}/></SidebarContent><SidebarFooter className="mt-auto p-2 text-xs text-muted-foreground">نسخه نمایشی · ۱٫۱</SidebarFooter></Sidebar>
    <main className="main-content"><header className="header-bar">
      <Button variant="outline" size="icon" className="mobile-nav-trigger rounded-full size-11 shrink-0" onClick={()=>setMobile(true)} aria-label="باز کردن منو"><Menu size={18}/></Button>
      <div className="search-box"><Search className="size-4 text-muted-foreground"/><Input aria-label="جستجو در رکوردها" value={query} onChange={e=>setQuery(e.target.value)} placeholder="جستجوی محصول، مشتری یا سفارش…" className="rounded-full ps-10 bg-white/50 h-11 shadow-none"/></div>
      <div className="flex-1"/>
      <Button variant="outline" size="icon" className="rounded-full size-11 shrink-0" aria-label="اعلان‌ها" aria-expanded={notice} onClick={()=>setNotice(v=>!v)}><Bell size={17}/></Button>
      <PersonAvatar initials="م ف"/>
    </header>
    <div className="content-body">
      {notice&&<div className="surface px-4 py-3 text-sm" role="status">اعلان جدیدی در نسخه نمایشی وجود ندارد.</div>}
      <div className="page-heading"><div><p className="text-xs text-muted-foreground mb-1">فروشگاه / {labels[section]}</p><h1 className="text-2xl sm:text-[30px] font-semibold leading-relaxed">{section==='dashboard'?'خوش آمدید، مدیر فروشگاه!':labels[section]}</h1><p className="text-sm text-muted-foreground mt-1">{section==='dashboard'?'نگاهی به عملکرد فروشگاه شما':'مدیریت و بررسی اطلاعات فروشگاه'}</p></div>
        {section==='dashboard'&&<Select dir="rtl" value={period} onValueChange={setPeriod}><SelectTrigger aria-label="دوره گزارش فروشگاه" className="rounded-full bg-primary text-primary-foreground min-h-11 h-auto w-auto max-w-full px-4 shadow-none"><SelectValue/></SelectTrigger><SelectContent>{Object.entries(periods).map(([v,p])=><SelectItem key={v} value={v}>{p.title}</SelectItem>)}</SelectContent></Select>}
      </div>
      {section==='dashboard'&&!query.trim()&&<><Metrics factor={factor}/><div className="summary-grid"><SummaryChart factor={factor}/><ProductList onOpen={onOpen} onAll={()=>onSelect('products')}/></div><div className="summary-grid"><Orders onOpen={onOpen} onAll={()=>onSelect('orders')}/><CustomerList onOpen={onOpen} onAll={()=>onSelect('customers')}/></div></>}
      {section==='dashboard'&&query.trim()&&<><Orders query={query} onOpen={onOpen}/><ProductList query={query} full onOpen={onOpen}/><CustomerList query={query} full onOpen={onOpen}/></>}
      {section==='orders'&&<Orders query={query} onOpen={onOpen}/>}
      {(section==='products'||section==='inventory')&&<ProductList query={query} full inventory={section==='inventory'} onOpen={onOpen}/>}
      {section==='customers'&&<CustomerList query={query} full onOpen={onOpen}/>}
      {!['dashboard','orders','products','inventory','customers'].includes(section)&&<Panel title={labels[section]}><p className="text-muted-foreground">این بخش در نسخه نمایشی به سرویس واقعی متصل نیست.</p>{section==='help'&&<p className="mt-3">از منوی سمت راست برای جابه‌جایی، از جستجو برای یافتن رکورد و از دکمه مشاهده برای باز کردن جزئیات استفاده کنید.</p>}</Panel>}
    </div></main>
  </div></div>
  <Drawer direction="right" open={mobile} onOpenChange={setMobile}><DrawerContent dir="rtl" className="detail-drawer !w-[min(90vw,340px)]"><DrawerHeader className="text-start shrink-0"><DrawerTitle>منوی فروشگاه</DrawerTitle><DrawerDescription>ناوبری بخش‌ها</DrawerDescription></DrawerHeader><div className="drawer-body flex-1"><Brand/><div className="mt-6"><Nav section={section} onSelect={onSelect}/></div><DrawerClose asChild><Button variant="outline" className="rounded-full mt-6 w-full min-h-11"><PanelRightClose size={16}/>بستن</Button></DrawerClose></div></DrawerContent></Drawer>
  <RecordDrawer detail={detail} onClose={()=>setDetail(null)}/></SidebarProvider>;
}
