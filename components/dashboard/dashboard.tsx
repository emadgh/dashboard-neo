'use client';
import {useLocale} from '@/lib/i18n';
import { useEffect,useState,useRef,useSyncExternalStore } from 'react';
import {toast} from 'sonner';
import {logAction,noticeHistory} from '@/lib/local-demo';
import {CommandPalette} from './command-palette';
import {ExtraPage} from './extra-pages';
import { PanelRightClose,LayoutDashboard,ShoppingCart,Package,PackagePlus,Boxes,Users,Star,CreditCard,Plug,Settings,CircleHelp,UserCog,Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { CardContent } from '@/components/ui/card';
import { Select,SelectContent,SelectGroup,SelectItem,SelectTrigger,SelectValue } from '@/components/ui/select';
import { Drawer,DrawerContent,DrawerTitle,DrawerDescription,DrawerHeader,DrawerClose } from '@/components/ui/drawer';
import { Sidebar,SidebarContent,SidebarHeader,SidebarFooter,SidebarProvider } from '@/components/ui/sidebar';
import { Brand } from './brand';
import { Branch,Change,MetricNumber,Reveal,SurfaceCard,ENTRY_MOTION } from './primitives';
import { SummaryChart } from './summary-chart';
import { Orders,ProductList,CustomerList } from './records';
import { RecordDrawer } from './details';
import { metrics,navigation,getDetail,type Kind,type RecordDetail,type Product } from '@/lib/data';
import { useCatalog } from '@/lib/catalog';
import { Navbar,initialNotices,type Notice } from './navbar';
import { PageHeader } from './page-header';
import { ProductForm } from './product-form';
import { AccountPage } from './account-pages';
import { AdminRecords,HelpPage } from './demo-pages';
import type { DemoSection } from '@/lib/demo-admin';

const labels={...Object.fromEntries(navigation.flatMap(g=>g.children.map(c=>[c.value,c.label]))),storefront:'نمایش سایت',agents:'پنل نمایندگان',password:'تغییر گذرواژه',security:'امنیت',logout:'خروج'};
const navIcons={reports:LayoutDashboard,calendar:LayoutDashboard,categories:Boxes,coupons:CreditCard,media:Package,notifications:Star,activity:LayoutDashboard,appearance:Settings,profile:UserCog,playground:Plug,dashboard:LayoutDashboard,orders:ShoppingCart,products:Package,'product-new':PackagePlus,inventory:Boxes,customers:Users,reviews:Star,payments:CreditCard,integrations:Plug,settings:Settings,help:CircleHelp,users:UserCog};
const navItems=navigation.map(g=>({...g,children:g.children.map(c=>{const Icon=navIcons[c.value as keyof typeof navIcons]??Package;return {...c,icon:<Icon size={17}/>}})}));
const accountSections=['storefront','settings','password','security','logout'];
const adminSections=new Set(['reviews','payments','integrations','users','agents']);
const extraSections=new Set(['profile','appearance','reports','calendar','categories','coupons','media','notifications','activity','playground']);
const validSections=new Set(Object.keys(labels));
const sectionSnapshot=()=>{const value=window.location.hash.slice(1);return validSections.has(value)?value:'dashboard'};
const subscribeSection=(notify:()=>void)=>{window.addEventListener('popstate',notify);window.addEventListener('hashchange',notify);window.addEventListener('neo:section',notify);return()=>{window.removeEventListener('popstate',notify);window.removeEventListener('hashchange',notify);window.removeEventListener('neo:section',notify)}};
const recordSections=new Set(['dashboard','orders','products','inventory','customers']);
const periods:Record<string,{title:string;factor:number}>={year:{title:'سال گذشته (نمونه)',factor:1},month:{title:'ماه جاری (نمونه)',factor:.22},all:{title:'تمام دوره‌ها (نمونه)',factor:1.75}};

function Nav({section,onSelect}:{section:string;onSelect:(s:string)=>void}){
 const {t,n,language,uiDir}=useLocale();
  return <Branch items={navItems.map(g=>({...g,label:t(g.label),children:g.children.map(c=>({...c,label:t(c.label)}))}))} defaultOpen={[0,1,2,3]} defaultActive="dashboard" activeValue={section} onSelect={onSelect}/>;
}
function Metrics({factor}:{factor:number}){
 const {t,n,language,uiDir}=useLocale();
  return <div className="metric-grid">{metrics.map((m,i)=>{
    const value=m.unit==='٪'?Math.min(100,m.value*(factor===1?1:factor<1?.93:1.05)):m.value*factor;
    return <SurfaceCard key={m.id} className="metric-card h-full" contentClassName="gap-3 py-4"><CardContent className="px-4 space-y-3"><p className="text-sm text-muted-foreground leading-relaxed">{t(m.label)}</p><div className="flex flex-wrap items-baseline gap-1"><span className="metric-value"><MetricNumber key={value} value={value} digits={m.digits} delay={(i+1)*ENTRY_MOTION.stagger}/></span><span className="text-xs text-muted-foreground">{t(m.unit)}</span></div><div className="flex flex-wrap items-center justify-between gap-2"><Change value={m.change}/>{m.comparison&&<span dir="ltr" className="text-[11px] text-muted-foreground">({m.comparison})</span>}</div></CardContent></SurfaceCard>;
  })}</div>;
}

export default function Dashboard(){
 const {t,n,language,uiDir}=useLocale();
  const section=useSyncExternalStore(subscribeSection,sectionSnapshot,()=>'dashboard');
  const previousSection=useRef(section);
  const opener=useRef<HTMLElement|null>(null);
  const [editing,setEditing]=useState<Product|null>(null);
  const [period,setPeriod]=useState('year');
  const [query,setQuery]=useState('');
  const [mobile,setMobile]=useState(false);
  const [detail,setDetail]=useState<RecordDetail|null>(null);
  const storedNotices=noticeHistory.useValue();
  const events:Notice[]=storedNotices??initialNotices;
  const setEvents=(fn:(prev:Notice[])=>Notice[])=>{try{noticeHistory.write(fn(noticeHistory.read()??initialNotices))}catch{toast.error(t("ذخیره اعلان‌ها ناموفق بود."))}};
  const catalog=useCatalog();
  const onSelect=(s:string)=>{
    if(!validSections.has(s))return;
    if(s!=='product-new')setEditing(null);
    if(s!==section){window.history.pushState(null,'',s==='dashboard'?window.location.pathname+window.location.search:'#'+s);window.dispatchEvent(new Event('neo:section'))}
    setQuery('');setMobile(false);
  };
  useEffect(()=>{
    if(previousSection.current===section)return;
    previousSection.current=section;
    if(section!=='product-new')setEditing(null);
    setQuery('');setMobile(false);
    const frame=requestAnimationFrame(()=>{document.getElementById('neo-page-title')?.focus({preventScroll:true});window.scrollTo({top:0,behavior:'auto'})});
    return()=>cancelAnimationFrame(frame);
  },[section]);
  const onOpen=(kind:Kind,id:string)=>{opener.current=document.activeElement instanceof HTMLElement?document.activeElement:null;setDetail(getDetail(kind,id,catalog)??null)};
  const closeDetail=()=>{setDetail(null);requestAnimationFrame(()=>{if(opener.current?.isConnected)opener.current.focus({preventScroll:true})})};
  const onEdit=(p:Product)=>{setEditing(p);onSelect('product-new')};
  const onSaved=(p:Product)=>{
    setEvents(prev=>[{id:'product-'+p.id,type:'inventory',title:'محصول جدید ثبت شد',description:p.name,time:'همین حالا',read:false,section:'products'},...prev]);
    logAction(editing?'ویرایش محصول':'ثبت محصول',p.name);setEditing(null);toast.success(language==='en'?'Product saved: '+p.name:'محصول «'+p.name+'» ذخیره شد.');
    onSelect('products');
  };
  const factor=periods[period].factor;
  return <SidebarProvider defaultOpen={true}><div className="scene"><div className="workspace">
    <Sidebar side={uiDir==="rtl"?"right":"left"} collapsible="none" className="desktop-sidebar side-panel !w-full px-4 py-5"><SidebarHeader className="p-2 mb-4"><Brand/></SidebarHeader><SidebarContent className="overflow-visible"><Nav section={section} onSelect={onSelect}/></SidebarContent><SidebarFooter className="mt-auto p-2 text-xs text-muted-foreground">{t("نسخه نمایشی · ۱٫۷")}</SidebarFooter></Sidebar>
    <main id="main-content" tabIndex={-1} className="main-content"><Navbar quickAction={<CommandPalette labels={Object.fromEntries(Object.entries(labels).map(([k,v])=>[k,t(v)]))} onSelect={onSelect} onOpen={onOpen}/>} searchEnabled={recordSections.has(section)} query={query} onQuery={setQuery} onMenu={()=>setMobile(true)} onSelect={onSelect} events={events} onRead={id=>setEvents(prev=>prev.map(n=>n.id===id?{...n,read:true}:n))} onAllRead={()=>setEvents(prev=>prev.map(n=>({...n,read:true})))}/>
    <Reveal key={section+(section==='dashboard'&&query.trim()?'-search':'')} className="content-body">
      <PageHeader title={section==='product-new'&&editing?'ویرایش محصول':section==='dashboard'?'خوش آمدید، مدیر فروشگاه!':labels[section as keyof typeof labels]??'فروشگاه'} breadcrumb={t('فروشگاه')+' / '+t(labels[section as keyof typeof labels]??'مدیریت')} description={section==='dashboard'?'نمای کلی فروشگاه · داده‌های نمایشی':section==='product-new'?'اطلاعات محصول، قیمت و وضعیت انتشار را وارد کنید.':'مدیریت و بررسی اطلاعات فروشگاه'} actions={section==='dashboard'?<>
        <Select dir={uiDir} value={period} onValueChange={setPeriod}><SelectTrigger aria-label={t("دوره گزارش فروشگاه")} className="rounded-full bg-primary text-primary-foreground min-h-11 h-auto w-auto max-w-full px-4 shadow-none"><SelectValue/></SelectTrigger><SelectContent className="neo-menu"><SelectGroup>{Object.entries(periods).map(([v,p])=><SelectItem key={v} value={v}>{t(p.title)}</SelectItem>)}</SelectGroup></SelectContent></Select>
      </>:section==='products'||section==='inventory'?<Button onClick={()=>{setEditing(null);onSelect('product-new')}} className="rounded-full min-h-11"><Plus size={17}/>{t("ثبت محصول")}</Button>:section==='product-new'?<Button variant="outline" onClick={()=>onSelect('products')} className="rounded-full min-h-11">{t("بازگشت به محصولات")}</Button>:undefined}/>
      {section==='dashboard'&&!query.trim()&&<><Metrics factor={factor}/><div className="summary-grid"><SummaryChart factor={factor}/><ProductList onOpen={onOpen} onAll={()=>onSelect('products')}/></div><div className="summary-grid"><Orders onOpen={onOpen} onAll={()=>onSelect('orders')}/><CustomerList onOpen={onOpen} onAll={()=>onSelect('customers')}/></div></>}
      {section==='dashboard'&&query.trim()&&<><Orders query={query} onOpen={onOpen}/><ProductList query={query} full onOpen={onOpen}/><CustomerList query={query} full onOpen={onOpen}/></>}
      {section==='orders'&&<Orders query={query} onOpen={onOpen}/>}
      {(section==='products'||section==='inventory')&&<ProductList query={query} full inventory={section==='inventory'} onOpen={onOpen} onEdit={onEdit}/>}
      {section==='customers'&&<CustomerList query={query} full onOpen={onOpen}/>}
      {section==='product-new'&&<ProductForm key={editing?.id??'new'} initial={editing??undefined} onSaved={onSaved} onCancel={()=>{setEditing(null);onSelect('products')}}/>}
      {accountSections.includes(section)&&<AccountPage key={section} section={section} onSelect={onSelect}/>}
      {adminSections.has(section)&&<AdminRecords key={section} section={section as DemoSection}/>}
      {section==='help'&&<HelpPage onSelect={onSelect}/>}
      {extraSections.has(section)&&<ExtraPage key={section} section={section} events={events} onReadAll={()=>setEvents(prev=>prev.map(n=>({...n,read:true})))} onRead={id=>setEvents(prev=>prev.map(n=>n.id===id?{...n,read:true}:n))}/>}

    </Reveal></main>
  </div></div>
  <Drawer direction={uiDir==="rtl"?"right":"left"} open={mobile} onOpenChange={setMobile}><DrawerContent dir={uiDir} className="detail-drawer !w-[min(90vw,340px)]"><DrawerHeader className="text-start shrink-0"><DrawerTitle>{t("منوی فروشگاه")}</DrawerTitle><DrawerDescription>{t("ناوبری بخش‌ها")}</DrawerDescription></DrawerHeader><div className="drawer-body flex-1"><Brand/><div className="mt-6"><Nav section={section} onSelect={onSelect}/></div><DrawerClose asChild><Button variant="outline" className="rounded-full mt-6 w-full min-h-11"><PanelRightClose size={16}/>{t("بستن")}</Button></DrawerClose></div></DrawerContent></Drawer>
  <RecordDrawer detail={detail} onClose={closeDetail}/></SidebarProvider>;
}
