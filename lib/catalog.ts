'use client';
import {useSyncExternalStore} from 'react';
import {products,type Product} from './data';
const KEY='dashboard-neo:catalog:v1',EVENT='dashboard-neo:catalog';
let rawCache:string|null|undefined;let cached:Product[]=products;
const snapshot=():Product[]=>{try{const raw=localStorage.getItem(KEY);if(raw===rawCache)return cached;const parsed:unknown=raw?JSON.parse(raw):[];const valid=(p:Product)=>p&&typeof p.id==='string'&&typeof p.name==='string'&&typeof p.price==='number'&&typeof p.stock==='number';cached=Array.isArray(parsed)?[...products,...parsed.filter(valid)]:parsed&&typeof parsed==='object'&&'all' in parsed&&Array.isArray(parsed.all)?parsed.all.filter(valid):products;rawCache=raw;return cached}catch{return products}};
const subscribe=(fn:()=>void)=>{window.addEventListener(EVENT,fn);window.addEventListener('storage',fn);return()=>{window.removeEventListener(EVENT,fn);window.removeEventListener('storage',fn)}};
export const useCatalog=()=>useSyncExternalStore(subscribe,snapshot,()=>products);
export function replaceCatalog(all:Product[]){localStorage.setItem(KEY,JSON.stringify({all}));rawCache=undefined;window.dispatchEvent(new Event(EVENT))}
export function readCatalog(){return snapshot()}
export function saveProduct(product:Product){const list=snapshot();if(product.sku&&list.some(p=>p.id!==product.id&&(p.sku??p.id).toLowerCase()===product.sku?.toLowerCase()))throw new Error('کد کالا تکراری است.');replaceCatalog([...list.filter(p=>p.id!==product.id),product])}
