'use client';
import { Table,TableBody,TableCell,TableHead,TableHeader,TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Panel,ProductIcon,PersonAvatar,StatusBadge,ViewButton,RecordRow,EmptyState } from './primitives';
import { products,customers,orders,productById,customerById,fa,money,type Kind } from '@/lib/data';
export type OpenRecord=(kind:Kind,id:string)=>void;
const match=(text:string,q:string)=>text.toLocaleLowerCase().includes(q.trim().toLocaleLowerCase());

export function Orders({query='',onOpen,onAll}:{query?:string;onOpen:OpenRecord;onAll?:()=>void}){
  const rows=orders.filter(o=>match(`${o.id} ${productById(o.productId)?.name} ${customerById(o.customerId)?.name}`,query));
  return <Panel title="سفارش‌های اخیر" action={onAll&&<ViewButton onClick={onAll}>همه سفارش‌ها</ViewButton>}>
    <p className="table-hint text-xs text-muted-foreground mb-2">برای مشاهده ستون‌های بیشتر، جدول را به صورت افقی پیمایش کنید.</p>
    <div className="table-scroll [&>[data-slot=table-container]]:overflow-visible" role="region" aria-label="جدول سفارش‌ها" tabIndex={0}>
      <Table><TableHeader><TableRow>{['محصول','مشتری','شناسه سفارش','تاریخ','وضعیت','جزئیات'].map(h=><TableHead className="text-start text-xs text-muted-foreground" key={h}>{h}</TableHead>)}</TableRow></TableHeader><TableBody>
      {rows.map(o=>{const p=productById(o.productId);return <TableRow key={o.id}><TableCell><div className="flex items-center gap-2"><ProductIcon name={p?.icon??''}/><span className="whitespace-nowrap">{p?.name}</span></div></TableCell><TableCell className="whitespace-nowrap">{customerById(o.customerId)?.name}</TableCell><TableCell className="text-end text-muted-foreground numerals"><bdi dir="ltr">#{o.id}</bdi></TableCell><TableCell className="whitespace-nowrap text-muted-foreground">{o.date}</TableCell><TableCell><StatusBadge status={o.status}/></TableCell><TableCell><ViewButton onClick={()=>onOpen('order',o.id)}>جزئیات</ViewButton></TableCell></TableRow>})}
      {!rows.length&&<TableRow><TableCell colSpan={6}><EmptyState/></TableCell></TableRow>}
      </TableBody></Table>
    </div>
  </Panel>;
}
export function ProductList({query='',onOpen,full=false,inventory=false,onAll}:{query?:string;onOpen:OpenRecord;full?:boolean;inventory?:boolean;onAll?:()=>void}){
  const rows=(full?products:products.slice(0,3)).filter(p=>match(p.name+' '+p.id,query));
  return <Panel title={inventory?'موجودی محصولات':full?'محصولات':'پرفروش‌ترین محصولات'} action={onAll&&<ViewButton onClick={onAll}>همه</ViewButton>}>
    <div className="record-list">{rows.map(p=><RecordRow key={p.id} icon={<ProductIcon name={p.icon}/>} title={<Button variant="link" className="h-auto p-0 text-foreground font-medium whitespace-normal text-start underline-offset-4" onClick={()=>onOpen('product',p.id)}>{p.name}</Button>} description={<>شناسه: <bdi dir="ltr">{p.id}</bdi></>} actions={<>{full&&!inventory&&<span className="text-xs">{money(p.price)}</span>}<Badge variant="secondary" className="rounded-full bg-[#dfe2e0] text-xs">{fa(inventory?p.stock:p.sales)} {inventory?'موجود':'فروش'}</Badge>{full&&<ViewButton onClick={()=>onOpen('product',p.id)}/>}</>}/>)}{!rows.length&&<EmptyState/>}</div>
  </Panel>;
}
export function CustomerList({query='',onOpen,full=false,onAll}:{query?:string;onOpen:OpenRecord;full?:boolean;onAll?:()=>void}){
  const rows=(full?customers:customers.slice(0,3)).filter(c=>match(c.name,query));
  return <Panel title={full?'مشتریان':'مشتریان برتر هفته'} action={onAll&&<ViewButton onClick={onAll}>همه</ViewButton>}>
    <div className="record-list">{rows.map(c=><RecordRow key={c.id} icon={<PersonAvatar initials={c.initials}/>} title={c.name} description={fa(c.orders)+' سفارش'} actions={<ViewButton onClick={()=>onOpen('customer',c.id)}/>}/>)}{!rows.length&&<EmptyState/>}</div>
  </Panel>;
}
