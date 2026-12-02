'use client';
import {useSyncExternalStore} from 'react';
export type Appearance={language:'fa'|'en';theme:'light'|'dark'|'system';radius:number;spotlight:number;duration:number;stagger:number;direction:'rtl'|'ltr'};
export const defaults:Appearance={language:'fa',theme:'light',radius:26,spotlight:0.48,duration:720,stagger:160,direction:'rtl'};
const KEY='neo:appearance:v1',EVENT='neo:appearance';
let raw:string|null|undefined;let cached=defaults;
const read=()=>{try{const next=localStorage.getItem(KEY);if(next===raw)return cached;raw=next;const p=next?JSON.parse(next):{};cached={language:p.language==='en'?'en':'fa',theme:['light','dark','system'].includes(p.theme)?p.theme:defaults.theme,direction:p.direction==='ltr'?'ltr':'rtl',radius:clamp(p.radius,8,42,26),spotlight:clamp(p.spotlight,0,1,.48),duration:clamp(p.duration,200,1500,720),stagger:clamp(p.stagger,0,400,160)};return cached}catch{return defaults}};
const clamp=(v:unknown,min:number,max:number,fallback:number)=>typeof v==='number'&&Number.isFinite(v)?Math.max(min,Math.min(max,v)):fallback;
const subscribe=(fn:()=>void)=>{window.addEventListener(EVENT,fn);window.addEventListener('storage',fn);return()=>{window.removeEventListener(EVENT,fn);window.removeEventListener('storage',fn)}};
export function useAppearance(){return useSyncExternalStore(subscribe,read,()=>defaults)}
export function setAppearance(p:Partial<Appearance>){localStorage.setItem(KEY,JSON.stringify({...read(),...p}));window.dispatchEvent(new Event(EVENT))}
export function resetAppearance(){setAppearance(defaults)}
const mediaSubscribe=(fn:()=>void)=>{const m=matchMedia('(prefers-color-scheme: dark)');m.addEventListener('change',fn);return()=>m.removeEventListener('change',fn)};
export function useDark(){const a=useAppearance();const system=useSyncExternalStore(mediaSubscribe,()=>matchMedia('(prefers-color-scheme: dark)').matches,()=>false);return a.theme==='dark'||(a.theme==='system'&&system)}
