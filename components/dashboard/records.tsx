'use client';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Panel,ProductIcon,PersonAvatar,StatusBadge,ViewButton,RecordRow,EmptyState } from './primitives';
import { DataTable,type Column } from './data-table';
import { useCatalog } from '@/lib/catalog';
import { customers,orders,productById,customerById,fa,money,statuses,type Kind,type Product } from '@/lib/data';
export type OpenRecord=(kind:Kind,id:string)=>void;
const match=(text:string,q:string)=>text.toLocaleLowerCase().includes(q.trim().toLocaleLowerCase());
type Order=typeof orders[number];
type Customer=typeof customers[number];
export function Orders({query='',onOpen,onAll}:{query?:string;onOpen:OpenRecord;onAll?:()=>void}){
  const cols:Column<Order>[]=[
    {id:'product',label:'محصول',value:o=>productById(o.productId)?.name,hideable:false,cell:o=><div className="flex items-center gap-2"><ProductIcon name={productById(o.productId)?.icon??''}/><span>{productById(o.productId)?.name}</span></div>},
    {id:'customer',label:'مشتری',value:o=>customerById(o.customerId)?.name},
    {id:'id',label:'شناسه سفارش',value:o=>o.id,align:'end',cell:o=><bdi dir="ltr">#{o.id}</bdi>},
    {id:'date',label:'تاریخ',value:o=>o.date},
    {id:'status',label:'وضعیت',value:o=>statuses[o.status].label,cell:o=><StatusBadge status={o.status}/>},
    {id:'action',label:'جزئیات',hideable:false,cell:o=><ViewButton onClick={()=>onOpen('order',o.id)}>جزئیات</ViewButton>}
  ];
  return <Panel title={onAll?'سفارش‌های اخیر':'سفارش‌ها'} action={onAll&&<ViewButton onClick={onAll}>همه سفارش‌ها</ViewButton>}><DataTable rows={orders} columns={cols} rowKey={o=>o.id} query={query} label="سفارش‌ها"/></Panel>;
}
export function ProductList({query='',onOpen,full=false,inventory=false,onAll}:{query?:string;onOpen:OpenRecord;full?:boolean;inventory?:boolean;onAll?:()=>void}){
  const catalog=useCatalog();
  const title=inventory?'موجودی محصولات':full?'محصولات':'پرفروش‌ترین محصولات';
  const cols:Column<Product>[]=[
    {id:'product',label:'محصول',value:p=>p.name,hideable:false,cell:p=><div className="flex items-center gap-2"><ProductIcon name={p.icon}/><Button variant="link" className="p-0 text-foreground min-h-11 h-auto whitespace-normal text-start break-words" onClick={()=>onOpen('product',p.id)}>{p.name}</Button></div>},
    {id:'id',label:'شناسه',value:p=>p.sku??p.id,cell:p=><bdi dir="ltr">{p.sku??p.id}</bdi>},
    {id:'category',label:'دسته‌بندی',value:p=>p.category??'—'},
    {id:'price',label:'قیمت',value:p=>p.price,align:'end',cell:p=>money(p.price,Number.isInteger(p.price)?0:2)},
    {id:'stock',label:'موجودی',value:p=>p.trackStock===false?null:p.stock,align:'end',cell:p=>p.trackStock===false?'بدون ردیابی':fa(p.stock)},
    {id:'sales',label:'فروش',value:p=>p.sales,align:'end',cell:p=>fa(p.sales)},
    {id:'status',label:'وضعیت',value:p=>p.published===false?'پیش‌نویس':'منتشرشده',cell:p=><Badge variant="secondary" className={p.published===false?'status-pending':'status-positive'}>{p.published===false?'پیش‌نویس':'منتشرشده'}</Badge>},
    {id:'action',label:'جزئیات',hideable:false,cell:p=><ViewButton onClick={()=>onOpen('product',p.id)}/>}
  ];
  const rows=[...catalog].sort((a,b)=>b.sales-a.sales).slice(0,3).filter(p=>match(p.name+' '+p.id,query));
  return <Panel title={title} action={onAll&&<ViewButton onClick={onAll}>همه</ViewButton>}>
    {full?<DataTable rows={catalog} columns={cols} rowKey={p=>p.id} query={query} label={title}/>:<div className="record-list">{rows.map(p=><RecordRow key={p.id} icon={<ProductIcon name={p.icon}/>} title={<Button variant="link" className="h-auto min-h-11 p-0 text-foreground font-medium whitespace-normal text-start break-words" onClick={()=>onOpen('product',p.id)}>{p.name}</Button>} description={<>شناسه: <bdi dir="ltr">{p.id}</bdi></>} actions={<Badge variant="secondary" className="rounded-full bg-[#dfe2e0] text-xs">{fa(p.sales)} فروش</Badge>}/>)}{!rows.length&&<EmptyState/>}</div>}
  </Panel>;
}
export function CustomerList({query='',onOpen,full=false,onAll}:{query?:string;onOpen:OpenRecord;full?:boolean;onAll?:()=>void}){
  const cols:Column<Customer>[]=[
    {id:'name',label:'مشتری',value:c=>c.name,hideable:false,cell:c=><div className="flex items-center gap-2"><PersonAvatar initials={c.initials}/>{c.name}</div>},
    {id:'id',label:'شناسه',value:c=>c.id},
    {id:'orders',label:'سفارش‌ها',value:c=>c.orders,align:'end',cell:c=>fa(c.orders)},
    {id:'action',label:'جزئیات',hideable:false,cell:c=><ViewButton onClick={()=>onOpen('customer',c.id)}/>}
  ];
  const rows=[...customers].sort((a,b)=>b.orders-a.orders).slice(0,3).filter(c=>match(c.name,query));
  return <Panel title={full?'مشتریان':'مشتریان برتر هفته'} action={onAll&&<ViewButton onClick={onAll}>همه</ViewButton>}>
    {full?<DataTable rows={customers} columns={cols} rowKey={c=>c.id} query={query} label="مشتریان"/>:<div className="record-list">{rows.map(c=><RecordRow key={c.id} icon={<PersonAvatar initials={c.initials}/>} title={c.name} description={fa(c.orders)+' سفارش'} actions={<ViewButton onClick={()=>onOpen('customer',c.id)}/>}/>)}{!rows.length&&<EmptyState/>}</div>}
  </Panel>;
}
