'use client';
import { useState,type FormEvent,type ReactNode } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Panel,ProductIcon } from './primitives';
import GlideSelect from '@/components/react-bits/glideselect';
import ScrubField from '@/components/react-bits/scrubfield';
import SpringCheck from '@/components/react-bits/springcheck';
import StatusMark from '@/components/react-bits/statusmark';
import { saveProduct } from '@/lib/catalog';
import { fa,money,type Product } from '@/lib/data';
import { ArrowRight,Save } from 'lucide-react';

const categories=[{value:'دیجیتال',label:'کالای دیجیتال'},{value:'پوشاک',label:'پوشاک'},{value:'ورزشی',label:'ورزشی'},{value:'خانه',label:'خانه و زندگی'},{value:'سایر',label:'سایر'}];
function Field({label,id,children,wide=false}:{label:string;id?:string;children:ReactNode;wide?:boolean}){
  return <div className={'form-field '+(wide?'col-span-full':'')}><Label htmlFor={id} className="text-sm">{label}</Label>{children}</div>;
}

export function ProductForm({onSaved,onCancel}:{onSaved:(p:Product)=>void;onCancel:()=>void}){
  const [name,setName]=useState('');
  const [sku,setSku]=useState('');
  const [category,setCategory]=useState('');
  const [description,setDescription]=useState('');
  const [price,setPrice]=useState(0);
  const [stock,setStock]=useState(0);
  const [trackStock,setTrackStock]=useState(true);
  const [published,setPublished]=useState(false);
  const [error,setError]=useState('');
  const submit=(e:FormEvent<HTMLFormElement>)=>{
    e.preventDefault();setError('');
    if(!name.trim()||!sku.trim()||!category){setError('نام محصول، کد کالا و دسته‌بندی الزامی است.');return}
    if(!Number.isFinite(price)||price<0||!Number.isInteger(stock)||stock<0){setError('قیمت و موجودی معتبر وارد کنید.');return}
    const p:Product={id:globalThis.crypto?.randomUUID?.()??'p-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,10),name:name.trim(),sku:sku.trim(),category,description:description.trim(),price,stock:trackStock?stock:0,sales:0,icon:'',published,trackStock};
    try{saveProduct(p);onSaved(p)}catch(err){setError(err instanceof Error?err.message:'ذخیره محصول ناموفق بود.')}
  };
  return <form id="product-create-form" className="product-section product-form-grid" onSubmit={submit}>
    <div className="space-y-5 min-w-0">
      <Panel title="اطلاعات پایه"><div className="form-fields">
        <Field label="نام محصول *" id="product-name"><Input id="product-name" required value={name} onChange={e=>setName(e.target.value)} placeholder="مثلاً هدفون بی‌سیم" maxLength={100} className="h-11"/></Field>
        <Field label="کد کالا *" id="product-sku"><Input id="product-sku" dir="ltr" required value={sku} onChange={e=>setSku(e.target.value)} placeholder="SKU-001" maxLength={40} className="h-11 text-start"/></Field>
        <Field label="دسته‌بندی *"><div className="form-micro-select"><GlideSelect options={categories} value={category} onChange={setCategory} placeholder="انتخاب دسته‌بندی" align="right" size="lg" radius={12} menuWidth={205} accentColor="#1c2a22" surfaceColor="#f4f6f4" highlightColor="#dce2de" textColor="#26342b" ariaLabel="دسته‌بندی محصول"/></div></Field>
        <Field label="توضیحات محصول" id="product-description" wide><Textarea id="product-description" value={description} onChange={e=>setDescription(e.target.value)} placeholder="ویژگی‌ها و مشخصات محصول…" maxLength={1500} rows={5}/></Field>
      </div></Panel>
      <Panel title="قیمت و موجودی"><div className="form-fields">
        <Field label="قیمت فروش (دلار)"><ScrubField label="قیمت" suffix="$" value={price} onChange={setPrice} min={0} max={1000000} step={0.01} size="lg" accent="#26342b" chipColor="#dce2de" showDelta={false}/></Field>
        <Field label="تعداد موجودی"><ScrubField label="تعداد" suffix="" value={stock} onChange={v=>setStock(Math.round(v))} min={0} max={1000000} step={1} size="lg" accent="#26342b" chipColor="#dce2de" disabled={!trackStock} showDelta={false}/></Field>
        <Field label="مدیریت موجودی" wide><SpringCheck label="موجودی این محصول ردیابی شود" checked={trackStock} onChange={setTrackStock} boxSize={22} boxRadius={7} color="#28322b" fillColor="#28322b" checkColor="#fff" fontSize={14} doneOpacity={1} strike="none"/></Field>
      </div></Panel>
      {error&&<p role="alert" className="rounded-xl bg-[#f3e5e5] px-4 py-3 text-[#9b3030]">{error}</p>}
      <div className="flex gap-3 flex-wrap items-center"><Button type="submit" className="rounded-full min-h-11 sm:hidden"><Save size={16}/>ذخیره محصول</Button><Button type="button" variant="outline" className="rounded-full min-h-11" onClick={onCancel}><ArrowRight size={16}/>انصراف</Button></div>
    </div>
    <div className="space-y-5 min-w-0">
      <Panel title="انتشار و وضعیت"><div className="space-y-4"><SpringCheck label="محصول منتشر شود" checked={published} onChange={setPublished} boxSize={22} boxRadius={7} color="#28322b" fillColor="#28322b" checkColor="#fff" fontSize={14} doneOpacity={1} strike="none"/><StatusMark status={published?'done':'pending'} strike={false} color="#686b69" doneColor="#176449" label={published?'آماده انتشار':'پیش‌نویس'}/><p className="text-xs text-muted-foreground">اطلاعات در این نسخه به‌صورت محلی در مرورگر ذخیره می‌شود.</p></div></Panel>
      <Panel title="پیش‌نمایش محصول"><div className="space-y-4"><ProductIcon name=""/><p className="font-semibold text-lg break-words">{name.trim()||'نام محصول'}</p><p className="text-sm text-muted-foreground">{category||'بدون دسته‌بندی'}</p><p className="font-semibold">{money(price,2)}</p><p className="text-xs text-muted-foreground">{trackStock?fa(stock)+' عدد موجود':'بدون ردیابی موجودی'}</p>{description&&<p className="text-sm break-words">{description}</p>}</div></Panel>
    </div>
  </form>;
}
