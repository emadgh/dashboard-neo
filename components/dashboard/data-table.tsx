'use client';
import { useMemo,useState,type ReactNode } from 'react';
import { ArrowDown,ArrowUp,ArrowUpDown,Columns3,ListFilter,Search,X } from 'lucide-react';
import { Table,TableBody,TableCell,TableHead,TableHeader,TableRow,TableCaption } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { DropdownMenu,DropdownMenuCheckboxItem,DropdownMenuContent,DropdownMenuLabel,DropdownMenuSeparator,DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Select,SelectContent,SelectItem,SelectTrigger,SelectValue } from '@/components/ui/select';
import { EmptyState } from './primitives';
import { fa } from '@/lib/data';
import { cn } from '@/lib/utils';

type Value=string|number|boolean|null|undefined;
export type Column<T>={id:string;label:string;value?:(row:T)=>Value;cell?:(row:T)=>ReactNode;sortable?:boolean;hideable?:boolean;filterable?:boolean;align?:'start'|'end'};
const normalize=(value:Value)=>String(value??'').normalize('NFKC').replace(/[يى]/g,'ی').replace(/ك/g,'ک').replace(/[۰-۹]/g,c=>String('۰۱۲۳۴۵۶۷۸۹'.indexOf(c))).replace(/[٠-٩]/g,c=>String('٠١٢٣٤٥٦٧٨٩'.indexOf(c))).toLocaleLowerCase('fa');
const collator=new Intl.Collator('fa',{numeric:true,sensitivity:'base'});
const compare=(a:Value,b:Value)=>typeof a==='number'&&typeof b==='number'?a-b:collator.compare(normalize(a),normalize(b));

export function DataTable<T>({rows,columns,rowKey,query='',label}:{rows:readonly T[];columns:readonly Column<T>[];rowKey:(row:T)=>string;query?:string;label:string}){
  const [sort,setSort]=useState<{id:string;direction:'asc'|'desc'}|null>(null);
  const [hidden,setHidden]=useState<string[]>([]);
  const [search,setSearch]=useState('');
  const [filterColumn,setFilterColumn]=useState('all');
  const [filterValue,setFilterValue]=useState('all');
  const [page,setPage]=useState(0);
  const pageSize=10;
  const visible=columns.filter(c=>!hidden.includes(c.id));
  const searchable=columns.filter(c=>c.value&&c.filterable!==false);
  const chosen=searchable.find(c=>c.id===filterColumn);
  const filterOptions=useMemo(()=>chosen?.value?[...new Map(rows.map(r=>{const v=chosen.value!(r);return [normalize(v),v] as const})).entries()].filter(([k])=>k!=='').sort((a,b)=>compare(a[1],b[1])):[],[rows,chosen]);
  const filtered=useMemo(()=>{
    const q=normalize(query).trim(),local=normalize(search).trim();
    const matching=(row:T,term:string)=>!term||searchable.some(c=>normalize(c.value!(row)).includes(term));
    const result=rows.filter(r=>matching(r,q)&&matching(r,local)&&(!chosen||filterValue==='all'||normalize(chosen.value!(r))===filterValue.slice(2)));
    const sorted=columns.find(c=>c.id===sort?.id);
    if(sorted?.value&&sort)result.sort((a,b)=>compare(sorted.value!(a),sorted.value!(b))*(sort.direction==='asc'?1:-1));
    return result;
  },[rows,columns,searchable,query,search,chosen,filterValue,sort]);
  const pageCount=Math.max(1,Math.ceil(filtered.length/pageSize));
  const currentPage=Math.min(page,pageCount-1);
  const pageRows=filtered.slice(currentPage*pageSize,(currentPage+1)*pageSize);
  const cycle=(id:string)=>{setPage(0);setSort(prev=>prev?.id===id?prev.direction==='asc'?{id,direction:'desc'}:null:{id,direction:'asc'})};
  const reset=()=>{setPage(0);setSearch('');setFilterColumn('all');setFilterValue('all');setSort(null);setHidden([])};
  return <div className="min-w-0">
    <div className="table-toolbar">
      <div className="table-search relative"><Search className="absolute start-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground"/><Input aria-label={'جستجو در '+label} placeholder="جستجو در جدول…" value={search} onChange={e=>{setSearch(e.target.value);setPage(0)}} className="rounded-full bg-white/50 ps-9 h-11 shadow-none"/></div>
      <Select dir="rtl" value={filterColumn} onValueChange={v=>{setFilterColumn(v);setFilterValue('all');setPage(0)}}><SelectTrigger className="rounded-full bg-white/45 h-11 min-w-0 max-w-full w-auto" aria-label="انتخاب ستون فیلتر"><ListFilter className="size-4"/><SelectValue/></SelectTrigger><SelectContent className="neo-menu"><SelectItem value="all">فیلتر ستون</SelectItem>{searchable.map(c=><SelectItem key={c.id} value={c.id}>{c.label}</SelectItem>)}</SelectContent></Select>
      {chosen&&<Select dir="rtl" value={filterValue} onValueChange={v=>{setFilterValue(v);setPage(0)}}><SelectTrigger aria-label="مقدار فیلتر" className="rounded-full bg-white/45 min-h-11 max-w-full w-auto"><SelectValue/></SelectTrigger><SelectContent className="neo-menu"><SelectItem value="all">همه مقادیر</SelectItem>{filterOptions.map(([k,v])=><SelectItem key={k} value={'v:'+k}>{String(v)}</SelectItem>)}</SelectContent></Select>}
      <DropdownMenu dir="rtl"><DropdownMenuTrigger asChild><Button variant="outline" className="rounded-full bg-white/45 h-11 shadow-none"><Columns3 size={15}/>ستون‌ها</Button></DropdownMenuTrigger><DropdownMenuContent className="neo-menu" align="end"><DropdownMenuLabel>نمایش ستون‌ها</DropdownMenuLabel><DropdownMenuSeparator/>{columns.filter(c=>c.hideable!==false).map(c=><DropdownMenuCheckboxItem key={c.id} checked={!hidden.includes(c.id)} disabled={!hidden.includes(c.id)&&visible.length===1} onSelect={e=>e.preventDefault()} onCheckedChange={v=>setHidden(prev=>v?prev.filter(id=>id!==c.id):[...prev,c.id])}>{c.label}</DropdownMenuCheckboxItem>)}</DropdownMenuContent></DropdownMenu>
      {(search||filterColumn!=='all'||sort||hidden.length>0)&&<Button size="icon" variant="outline" aria-label="پاک کردن تنظیمات جدول" className="rounded-full h-11 w-11" onClick={reset}><X size={15}/></Button>}
    </div>
    <div className="flex items-center justify-between flex-wrap gap-2 text-xs text-muted-foreground mb-2"><span role="status">{fa(filtered.length)} از {fa(rows.length)} رکورد</span><span className="table-hint">برای ستون‌های بیشتر، جدول را افقی پیمایش کنید.</span></div>
    <div className="table-scroll" role="region" aria-label={label} tabIndex={0}>
      <Table><TableCaption className="sr-only">{label}</TableCaption><TableHeader><TableRow>{visible.map(c=>{const selected=sort?.id===c.id;const sortable=!!c.value&&c.sortable!==false;const Icon=selected?(sort.direction==='asc'?ArrowUp:ArrowDown):ArrowUpDown;return <TableHead key={c.id} scope="col" aria-sort={sortable?(selected?(sort.direction==='asc'?'ascending':'descending'):'none'):undefined} className={cn(c.align==='end'?'text-end':'text-start','text-xs')}>{sortable?<Button variant="ghost" size="sm" onClick={()=>cycle(c.id)} className="h-11 px-1 -mx-1 font-medium hover:bg-white/60 rounded-md">{c.label}<Icon size={13} className={selected?'opacity-100':'opacity-50'}/></Button>:c.label}</TableHead>})}</TableRow></TableHeader>
      <TableBody>{pageRows.map(row=><TableRow key={rowKey(row)}>{visible.map(c=><TableCell key={c.id} className={cn(c.align==='end'?'text-end numerals':'text-start')}>{c.cell?c.cell(row):String(c.value?.(row)??'—')}</TableCell>)}</TableRow>)}{!filtered.length&&<TableRow><TableCell colSpan={Math.max(1,visible.length)}><EmptyState onReset={search||filterColumn!=='all'?reset:undefined}/></TableCell></TableRow>}</TableBody></Table>
    </div>
    {pageCount>1&&<div className="flex items-center justify-between flex-wrap gap-2 mt-4"><Button variant="outline" className="rounded-full min-h-11" disabled={currentPage===0} onClick={()=>setPage(currentPage-1)}>قبلی</Button><span className="text-sm text-muted-foreground" role="status">صفحه {fa(currentPage+1)} از {fa(pageCount)}</span><Button variant="outline" className="rounded-full min-h-11" disabled={currentPage>=pageCount-1} onClick={()=>setPage(currentPage+1)}>بعدی</Button></div>}
  </div>;
}
