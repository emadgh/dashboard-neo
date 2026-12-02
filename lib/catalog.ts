'use client';
import { useSyncExternalStore } from 'react';
import { products,type Product } from './data';
const KEY='dashboard-neo:catalog:v1';
const EVENT='dashboard-neo:catalog';
let rawCache:string|null|undefined=undefined;
let cached:Product[]=products;
const snapshot=():Product[]=>{
  try{
    const raw=window.localStorage.getItem(KEY);
    if(raw===rawCache)return cached;
    const extra:unknown=raw?JSON.parse(raw):[];
    rawCache=raw;
    cached=[...products,...(Array.isArray(extra)?extra.filter((p):p is Product=>typeof p?.id==='string'&&typeof p?.name==='string'&&typeof p?.price==='number'&&typeof p?.stock==='number'):[])];
    return cached;
  }catch{rawCache=undefined;cached=products;return products;}
};
const subscribe=(notify:()=>void)=>{
  window.addEventListener(EVENT,notify);
  window.addEventListener('storage',notify);
  return()=>{window.removeEventListener(EVENT,notify);window.removeEventListener('storage',notify)};
};
export const useCatalog=()=>useSyncExternalStore(subscribe,snapshot,()=>products);
export function saveProduct(product:Product){
  const list=snapshot();
  if(product.sku&&list.some(p=>(p.sku??p.id).toLocaleLowerCase()===product.sku?.toLocaleLowerCase()))throw new Error('کد کالا تکراری است.');
  const extras=list.filter(p=>!products.some(x=>x.id===p.id));
  window.localStorage.setItem(KEY,JSON.stringify([...extras,product]));
  rawCache=undefined;
  window.dispatchEvent(new Event(EVENT));
}
