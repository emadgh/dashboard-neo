'use client';
import { useSyncExternalStore } from 'react';
const key='dashboard-neo:background-paused';
const event='dashboard-neo:background';
let fallback=false;
const snapshot=()=>{try{return window.localStorage.getItem(key)==='true'||(window.localStorage.getItem(key)===null&&fallback)}catch{return fallback}};
const subscribe=(fn:()=>void)=>{window.addEventListener(event,fn);window.addEventListener('storage',fn);return()=>{window.removeEventListener(event,fn);window.removeEventListener('storage',fn)}};
export function useBackgroundPaused(){return useSyncExternalStore(subscribe,snapshot,()=>false)}
export function setBackgroundPaused(paused:boolean){fallback=paused;try{window.localStorage.setItem(key,String(paused))}catch{}window.dispatchEvent(new Event(event))}
