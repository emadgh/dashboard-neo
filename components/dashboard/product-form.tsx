'use client';
import {useLocale} from '@/lib/i18n';
import { useRef,useState,type FormEvent,type ReactNode } from 'react';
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
import {MediaGalleryPicker} from './media-library';
import {categories as categoryStore} from '@/lib/local-demo';
import { fa,money,type Product } from '@/lib/data';
import { ArrowRight,Save,Package,ClipboardList,Info } from 'lucide-react';


type FieldKey='name'|'sku'|'category';
type Errors=Partial<Record<FieldKey,string>>;
const ids:Record<FieldKey,string>={name:'product-name',sku:'product-sku',category:'product-category'};
function Field({label,id,children,wide=false,help,error}:{label:string;id:string;children:ReactNode;wide?:boolean;help?:string;error?:string}){
 const {t,n,language,uiDir}=useLocale();
  return <div className={'form-field '+(wide?'col-span-full':'')}>
    <Label htmlFor={id} className="text-sm font-medium">{t(label)}</Label>
    {children}
    {help&&<p id={id+'-help'} className="form-helper">{t(help)}</p>}
    {error&&<p id={id+'-error'} className="field-error" role="alert">{t(error)}</p>}
  </div>;
}
function CheckControl({label,checked,onChange}:{label:string;checked:boolean;onChange:(v:boolean)=>void}){
 const {t,n,language,uiDir}=useLocale();
  return <SpringCheck className="form-check" label={t(label)} checked={checked} onChange={onChange} boxSize={22} boxRadius={7} color="#28322b" fillColor="#28322b" checkColor="#fff" fontSize={14} doneOpacity={1} strike="none"/>;
}
export function ProductForm({initial,onSaved,onCancel}:{initial?:Product;onSaved:(p:Product)=>void;onCancel:()=>void}){
 const {t,n,language,uiDir}=useLocale();
  const categories=categoryStore.useValue().map(c=>({value:c.name,label:t(c.name)}));
  const [images,setImages]=useState<string[]>(initial?.images??(initial?.image?[initial.image]:[]));
  const image=images[0]??'';
  const [name,setName]=useState(initial?.name??'');
  const [sku,setSku]=useState(initial?.sku??initial?.id??'');
  const [category,setCategory]=useState(initial?.category??'');
  const [description,setDescription]=useState(initial?.description??'');
  const [price,setPrice]=useState(initial?.price??0);
  const [stock,setStock]=useState(initial?.stock??0);
  const [trackStock,setTrackStock]=useState(initial?.trackStock??true);
  const [published,setPublished]=useState(initial?initial.published!==false:false);
  const [errors,setErrors]=useState<Errors>({});
  const [error,setError]=useState('');
  const [submitted,setSubmitted]=useState(false);
  const summary=useRef<HTMLDivElement>(null);
  const validate=(key:FieldKey,value:string):string|undefined=>!value.trim()?({name:'نام محصول را وارد کنید.',sku:'کد کالا را وارد کنید.',category:'دسته‌بندی محصول را انتخاب کنید.'})[key]:undefined;
  const check=(key:FieldKey,value:string)=>{if(submitted)setErrors(prev=>({...prev,[key]:validate(key,value)??prev[key]}))};
  const clear=(key:FieldKey)=>setErrors(prev=>({...prev,[key]:undefined}));
  const focusSummary=()=>requestAnimationFrame(()=>summary.current?.focus());
  const submit=(e:FormEvent<HTMLFormElement>)=>{
    e.preventDefault();setSubmitted(true);setError('');
    const next:Errors={name:validate('name',name),sku:validate('sku',sku),category:validate('category',category)};
    setErrors(next);
    if(Object.values(next).some(Boolean)){focusSummary();return}
    if(!Number.isFinite(price)||price<0||!Number.isInteger(stock)||stock<0){setError('قیمت و موجودی معتبر وارد کنید.');focusSummary();return}
    const p:Product={id:initial?.id??globalThis.crypto?.randomUUID?.()??'p-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,10),name:name.trim(),sku:sku.trim(),category,description:description.trim(),price:Math.round(price*100)/100,stock:trackStock?stock:0,sales:initial?.sales??0,icon:initial?.icon??'',published,trackStock,image,images};
    try{saveProduct(p);onSaved(p)}catch(err){const message=err instanceof Error?err.message:'ذخیره محصول ناموفق بود.';if(message==='کد کالا تکراری است.')setErrors(prev=>({...prev,sku:message}));else setError(message);focusSummary()}
  };
  const errorEntries=(Object.entries(errors) as [FieldKey,string|undefined][]).filter(([,v])=>!!v);
  return <form id="product-create-form" noValidate className="product-section product-form-grid" onSubmit={submit}>
    {submitted&&(error||errorEntries.length>0)&&<div ref={summary} tabIndex={-1} role="alert" className="col-span-full rounded-2xl bg-[#f3e5e5] px-4 py-3 text-[#962c2c]"><p className="font-medium">{t("اطلاعات نیاز به بررسی دارد.")}</p>{error&&<p className="text-sm mt-1">{error}</p>}{errorEntries.map(([key,message])=><button type="button" className="block text-start underline text-sm mt-1" key={key} onClick={()=>{const el=document.getElementById(ids[key]);(el?.matches('input')?el:el?.querySelector<HTMLElement>('button'))?.focus()}}>{t(message??'')}</button>)}</div>}
    <div className="product-form-main">
      <Panel title={t("اطلاعات محصول")} action={<ClipboardList size={18} className="text-muted-foreground" aria-hidden="true"/>}><div className="form-fields">
        <Field label={t("نام محصول *")} id={ids.name} wide error={errors.name} help={t("نامی واضح و قابل جستجو انتخاب کنید.")}><Input id={ids.name} required aria-invalid={!!errors.name} aria-describedby={ids.name+'-help'+(errors.name?' '+ids.name+'-error':'')} value={name} onChange={e=>{setName(e.target.value);clear('name')}} onBlur={()=>check('name',name)} placeholder={t("مثلاً هدفون بی‌سیم")} maxLength={100} className="h-11"/></Field>
        <Field label={t("کد کالا (SKU) *")} id={ids.sku} error={errors.sku} help={t("شناسه یکتا برای مدیریت موجودی.")}><Input id={ids.sku} dir="ltr" required aria-invalid={!!errors.sku} aria-describedby={ids.sku+'-help'+(errors.sku?' '+ids.sku+'-error':'')} value={sku} onChange={e=>{setSku(e.target.value);clear('sku')}} onBlur={()=>check('sku',sku)} placeholder="SKU-001" maxLength={40} className="h-11 text-start"/></Field>
        <div className="form-field"><span id="product-category-label" className="text-sm font-medium">{t("دسته‌بندی *")}</span><div id={ids.category} className="form-micro-select" role="group" aria-labelledby="product-category-label" aria-invalid={!!errors.category} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))check('category',category)}}><GlideSelect options={categories} value={category} onChange={v=>{setCategory(v);clear('category')}} placeholder={t("انتخاب دسته‌بندی")} align={uiDir==='rtl'?'right':'left'} size="lg" radius={12} menuWidth={205} accentColor="#1c2a22" surfaceColor="#f4f6f4" highlightColor="#dce2de" textColor="#26342b" ariaLabel="دسته‌بندی محصول (الزامی)" ariaInvalid={!!errors.category} ariaRequired ariaDescribedBy={"product-category-help"+(errors.category?" product-category-error":"")}/></div><p id="product-category-help" className="form-helper">{t("گروه اصلی محصول را مشخص کنید.")}</p>{errors.category&&<p id="product-category-error" className="field-error" role="alert">{errors.category}</p>}</div>
        <Field label={t("توضیحات محصول")} id="product-description" wide help={language==='en'?n(description.length)+' of 1,500 characters':fa(description.length)+' از '+fa(1500)+' نویسه'}><Textarea id="product-description" aria-describedby="product-description-help" value={description} onChange={e=>setDescription(e.target.value)} placeholder={t("ویژگی‌ها، کاربرد و مشخصات محصول را وارد کنید…")} maxLength={1500} rows={5} className="resize-y min-h-28"/></Field>
      </div></Panel>
      <Panel title={t("قیمت و موجودی")} action={<Package size={18} className="text-muted-foreground" aria-hidden="true"/>}><div className="form-fields">
        <div className="form-field"><ScrubField className="form-scrub" label={t("قیمت فروش (دلار)")} suffix="$" value={price} onChange={v=>setPrice(Math.round(v*100)/100)} min={0} max={1000000} step={0.01} size="lg" accent="#26342b" chipColor="#dce2de" showDelta={false}/><p className="form-helper">{t("مقدار را تایپ کنید یا با ماوس تغییر دهید.")}</p></div>
        <div className="form-field"><ScrubField className="form-scrub" label={t("تعداد موجودی")} suffix="" value={stock} onChange={v=>setStock(Math.round(v))} min={0} max={1000000} step={1} size="lg" accent="#26342b" chipColor="#dce2de" disabled={!trackStock} showDelta={false}/><p className="form-helper">{t(trackStock?'تعداد قابل فروش در انبار.':'ردیابی موجودی غیرفعال است.')}</p></div>
        <div className="col-span-full border-t border-black/10 pt-3"><CheckControl label={t("موجودی این محصول ردیابی شود")} checked={trackStock} onChange={setTrackStock}/></div>
      </div></Panel>
    </div>
    <div className="product-form-aside">
      <Panel title={t("وضعیت انتشار")}><div className="space-y-3"><div className="flex items-center justify-between flex-wrap gap-3"><StatusMark status={published?'done':'pending'} strike={false} color="#686b69" doneColor="#176449" label={t(published?'آماده انتشار':'پیش‌نویس')}/></div><CheckControl label={t("محصول منتشر شود")} checked={published} onChange={setPublished}/><p className="form-helper">{t("محصول پیش‌نویس در پیش‌نمایش فروشگاه نمایش داده نمی‌شود.")}</p></div></Panel>
      <Panel title={t("تصاویر محصول")}><MediaGalleryPicker images={images} onChange={setImages}/></Panel><Panel title={t("پیش‌نمایش زنده")}><div className="space-y-3"><div className="product-preview-art">{image?<img src={image} alt={t("پیش‌نمایش")} className="h-full w-full object-contain rounded-xl"/>:<ProductIcon name=""/>}</div><p className="text-xs text-muted-foreground">{t(category||'بدون دسته‌بندی')}</p><p className="font-semibold text-lg leading-relaxed break-words">{t(name.trim()||'نام محصول')}</p><p className="text-xs text-muted-foreground break-all">{sku||t('کد کالا')}</p><div className="flex flex-wrap justify-between items-center gap-2"><p className="font-semibold text-lg">{language==='en'?'$'+n(price,2):money(price,2)}</p><p className="text-xs text-muted-foreground">{trackStock?(language==='en'?n(stock)+' in stock':fa(stock)+' عدد موجود'):t('بدون ردیابی موجودی')}</p></div>{description&&<p className="text-sm break-words whitespace-pre-wrap border-t border-black/10 pt-3">{description}</p>}</div></Panel>
      <Panel title={t("محل ذخیره")} action={<Info size={16} aria-hidden="true" className="text-muted-foreground"/>}><p className="form-helper">{t("اطلاعات این نسخه فقط در همین مرورگر ذخیره می‌شود.")}</p></Panel>
    </div>
    <div data-neo-enter className="col-span-full form-actions"><Button type="button" variant="outline" className="rounded-full min-h-11" onClick={onCancel}><ArrowRight size={16}/>{t("انصراف")}</Button><Button type="submit" className="rounded-full min-h-11"><Save size={16}/>{t("ذخیره محصول")}</Button></div>
  </form>;
}
+n(price,2):money(price,2)}</p><p className="text-xs text-muted-foreground">{trackStock?fa(stock)+' عدد موجود':'بدون ردیابی موجودی'}</p></div>{description&&<p className="text-sm break-words whitespace-pre-wrap border-t border-black/10 pt-3">{description}</p>}</div></Panel>
      <Panel title={t("محل ذخیره")} action={<Info size={16} aria-hidden="true" className="text-muted-foreground"/>}><p className="form-helper">{t("اطلاعات این نسخه فقط در همین مرورگر ذخیره می‌شود.")}</p></Panel>
    </div>
    <div data-neo-enter className="col-span-full form-actions"><Button type="button" variant="outline" className="rounded-full min-h-11" onClick={onCancel}><ArrowRight size={16}/>{t("انصراف")}</Button><Button type="submit" className="rounded-full min-h-11"><Save size={16}/>{t("ذخیره محصول")}</Button></div>
  </form>;
}
