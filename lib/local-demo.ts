'use client';
import {useSyncExternalStore} from 'react';
export type AuditEntry={id:string;action:string;detail:string;date:string};
export type MediaItem={id:string;name:string;src:string;size:number;type:string;folder?:string};
export function localStore<T>(key:string,initial:T){
 let raw:string|null|undefined;let cached=initial;const event='neo:'+key;
 const read=()=>{try{const next=localStorage.getItem(key);if(next===raw)return cached;cached=next?JSON.parse(next) as T:initial;raw=next;return cached}catch{return initial}};
 const write=(value:T)=>{localStorage.setItem(key,JSON.stringify(value));window.dispatchEvent(new Event(event))};
 const subscribe=(fn:()=>void)=>{window.addEventListener(event,fn);window.addEventListener('storage',fn);return()=>{window.removeEventListener(event,fn);window.removeEventListener('storage',fn)}};
 return {read,write,useValue:()=>useSyncExternalStore(subscribe,read,()=>initial)};
}
export const makeId=()=>globalThis.crypto?.randomUUID?.()??Date.now().toString(36)+Math.random().toString(36).slice(2);
export const audit=localStore<AuditEntry[]>('neo:audit',[{id:'sample1',action:'ایجاد محصول',detail:'هدفون · داده نمونه',date:'۱۴۰۵/۰۹/۱۰'},{id:'sample2',action:'ورود نمونه',detail:'مدیر فروشگاه',date:'۱۴۰۵/۰۹/۰۹'}]);
export function logAction(action:string,detail:string){try{audit.write([{id:makeId(),action,detail,date:new Intl.DateTimeFormat('fa-IR',{dateStyle:'short',timeStyle:'short'}).format(new Date())},...audit.read()].slice(0,200))}catch{}}
export const media=localStore<MediaItem[]>('neo:media',[]);
export const profile=localStore('neo:profile',{name:'مدیر فروشگاه',email:'demo@example.com',avatar:''});
export const categories=localStore('neo:categories',[{id:'digital',name:'دیجیتال',parent:''},{id:'audio',name:'صوتی',parent:'digital'},{id:'sport',name:'ورزشی',parent:''},{id:'clothes',name:'پوشاک',parent:''},{id:'home',name:'خانه',parent:''}]);
export const coupons=localStore('neo:coupons',[{id:'off1',code:'NEO10',percent:10,active:true},{id:'off2',code:'WELCOME20',percent:20,active:true}]);
export const calendar=localStore('neo:calendar',[{id:'event1',title:'بررسی موجودی',date:'2026-12-03'},{id:'event2',title:'آغاز کمپین فروش',date:'2026-12-07'}]);

export const noticeHistory=localStore<{id:string;type:'order'|'inventory'|'customer'|'payment'|'security';title:string;description:string;time:string;read:boolean;section:string}[]|null>('neo:notices',null);
