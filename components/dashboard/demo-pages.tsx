'use client';
import {Alert,AlertDescription} from '@/components/ui/alert';
import {Accordion,AccordionItem,AccordionTrigger,AccordionContent} from '@/components/ui/accordion';
import {Info} from 'lucide-react';
import {useLocale} from '@/lib/i18n';
import { useState } from 'react';
import { CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Select,SelectContent,SelectGroup,SelectItem,SelectTrigger,SelectValue } from '@/components/ui/select';
import { Drawer,DrawerContent,DrawerHeader,DrawerTitle,DrawerDescription,DrawerClose,DrawerFooter } from '@/components/ui/drawer';
import { DataTable,type Column } from './data-table';
import { Panel,SurfaceCard,ViewButton,Reveal } from './primitives';
import { fa,money } from '@/lib/data';
import { demoAdmin,faq,type DemoSection,type DemoRow } from '@/lib/demo-admin';

const tone=(status:string)=>['فعال','موفق','تأییدشده'].includes(status)?'status-positive':['ناموفق','ردشده','غیرفعال','پایان‌یافته'].includes(status)?'status-negative':'status-pending';
function DemoStatus({status}:{status:string}){
 const {t,n,language,uiDir}=useLocale();return <Badge variant="secondary" className={'rounded-full '+tone(status)}>{t(status)}</Badge>}
export function DemoNote({children='داده‌ها و عملیات این بخش نمونه هستند و به سرویس بیرونی متصل نمی‌شوند.'}:{children?:string}){
 const {t,n,language,uiDir}=useLocale();return <Alert role="note"><Info/><AlertDescription>{t(children)}</AlertDescription></Alert>}
export function AdminRecords({section}:{section:DemoSection}){
 const {t,n,language,uiDir}=useLocale();
 const config=demoAdmin[section];
 const [rows,setRows]=useState<DemoRow[]>(()=>config.rows.map(r=>({...r})));
 const [selected,setSelected]=useState<string|null>(null);
 const [message,setMessage]=useState('');
 const item=rows.find(r=>r.id===selected);
 const update=(id:string,status:string)=>{setRows(prev=>prev.map(r=>r.id===id?{...r,status}:r));setMessage(language==='en'?'Demo status changed to '+t(status)+'.':'وضعیت نمونه به «'+status+'» تغییر کرد.')};
 const cols:Column<DemoRow>[]=[
 {id:'name',label:config.nameLabel,value:r=>r.name,hideable:false},
 {id:'id',label:'شناسه',value:r=>r.id,cell:r=><bdi dir="ltr">{r.id}</bdi>},
 {id:'detail',label:config.detailLabel,value:r=>r.detail,cell:r=><span className="demo-table-text">{r.detail}</span>},
 ...(config.rating?[{id:'rating',label:'امتیاز',value:(r:DemoRow)=>r.rating,cell:(r:DemoRow)=><span>{fa(r.rating??0)} از ۵</span>}]:[]),
 ...(config.amountLabel?[{id:'amount',label:config.amountLabel,value:(r:DemoRow)=>r.amount,cell:(r:DemoRow)=>money(r.amount??0)}]:[]),
 {id:'date',label:config.dateLabel,value:r=>r.date},
 {id:'status',label:'وضعیت',value:r=>r.status,cell:r=><DemoStatus status={r.status}/>},
 {id:'action',label:'جزئیات',hideable:false,cell:r=><ViewButton onClick={()=>setSelected(r.id)}/>}
 ];
 const active=rows.filter(r=>tone(r.status)==='status-positive').length;
 const pending=rows.filter(r=>tone(r.status)==='status-pending').length;
 const summary=[{label:'کل رکوردها',value:fa(rows.length)},{label:'موفق / فعال',value:fa(active)},{label:section==='payments'?'مبلغ موفق':section==='agents'?'مجموع فروش':'سایر وضعیت‌ها',value:section==='payments'?money(rows.filter(r=>r.status==='موفق').reduce((s,r)=>s+(r.amount??0),0)):section==='agents'?money(rows.reduce((s,r)=>s+(r.amount??0),0)):fa(rows.length-active),note:pending?fa(pending)+' در انتظار بررسی':undefined}];
 return <>
 <DemoNote/>
 <div className="demo-summary-grid">{summary.map(m=><SurfaceCard key={t(m.label)} contentClassName="py-5"><CardContent className="space-y-2"><p className="text-sm text-muted-foreground">{m.label}</p><p className="text-2xl font-semibold numerals">{t(m.value)}</p>{m.note&&<p className="text-xs text-muted-foreground">{t(m.note)}</p>}</CardContent></SurfaceCard>)}</div>
 <p role="status" className={message?'demo-note':'sr-only'}>{t(message)}</p>
 <Panel title={config.title}><DataTable rows={rows} columns={cols} rowKey={r=>r.id} label={config.title}/></Panel>
 <Drawer direction={uiDir==='rtl'?'left':'right'} open={!!item} onOpenChange={open=>{if(!open)setSelected(null)}}><DrawerContent className="detail-drawer neo-detail-drawer" dir={uiDir}><DrawerHeader className="text-start shrink-0"><DrawerTitle>{t(item?.name??'جزئیات')}</DrawerTitle><DrawerDescription>{t("جزئیات رکورد نمونه")}</DrawerDescription></DrawerHeader>{item&&<div className="drawer-body flex-1"><Reveal key={item.id}><Panel title={t("مشخصات")}><dl className="detail-fields detail-fields-all">{[{label:'شناسه',value:item.id},{label:config.detailLabel,value:item.detail},{label:config.dateLabel,value:item.date},{label:'وضعیت',value:item.status},...(config.amountLabel?[{label:config.amountLabel,value:money(item.amount??0)}]:[]),...(config.rating?[{label:'امتیاز',value:fa(item.rating??0)+' از ۵'}]:[])].map(f=><div key={f.label} className="detail-field"><dt className="text-muted-foreground">{t(f.label)}</dt><dd>{t(f.value)}</dd></div>)}</dl></Panel>{config.states&&<div className="mt-4"><Panel title={t("تغییر وضعیت نمونه")}><Select dir={uiDir} value={item.status} onValueChange={v=>update(item.id,v)}><SelectTrigger className="min-h-11 w-full" aria-label={t("وضعیت رکورد")}><SelectValue/></SelectTrigger><SelectContent className="neo-menu"><SelectGroup>{config.states.map(s=><SelectItem key={s} value={s}>{t(s)}</SelectItem>)}</SelectGroup></SelectContent></Select><p role="status" className="mt-2 text-sm text-muted-foreground">{message}</p></Panel></div>}</Reveal></div>}<DrawerFooter><DrawerClose asChild><Button variant="outline" className="rounded-full min-h-11">{t("بستن")}</Button></DrawerClose></DrawerFooter></DrawerContent></Drawer>
 </>
}
export function HelpPage({onSelect}:{onSelect:(s:string)=>void}){
 const {t,n,language,uiDir}=useLocale();
 return <><DemoNote>{t("راهنمای کار با امکانات فعلی محیط نمایشی نقره.")}</DemoNote><div className="demo-summary-grid">{[{title:'ثبت محصول',description:'مدیریت کاتالوگ و موجودی',section:'product-new'},{title:'سفارش‌ها',description:'فیلتر و بررسی جزئیات',section:'orders'},{title:'تنظیمات',description:'ترجیحات محیط نمونه',section:'settings'}].map(x=><Panel key={x.section} title={x.title}><p className="text-sm text-muted-foreground mb-4">{t(x.description)}</p><ViewButton onClick={()=>onSelect(x.section)}>{t("رفتن به بخش")}</ViewButton></Panel>)}</div><Panel title={t("پرسش‌های متداول")}><Accordion type="multiple">{faq.map(x=><AccordionItem key={x.q} value={x.q}><AccordionTrigger className="min-h-11 text-start">{t(x.q)}</AccordionTrigger><AccordionContent>{t(x.a)}</AccordionContent></AccordionItem>)}</Accordion></Panel></>
}
