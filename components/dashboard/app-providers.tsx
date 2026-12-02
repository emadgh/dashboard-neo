'use client';
import {useEffect,type ReactNode} from 'react';
import {Toaster} from '@/components/ui/sonner';
import {DirectionProvider} from '@/components/ui/direction';
import {useAppearance,useDark} from '@/lib/appearance';
export function AppProviders({children}:{children:ReactNode}){
 const appearance=useAppearance(),dark=useDark();
 useEffect(()=>{const root=document.documentElement;root.dataset.theme=dark?'dark':'light';root.dir=appearance.direction;root.lang=appearance.language;root.style.setProperty('--radius-card',appearance.radius+'px')},[dark,appearance.radius,appearance.direction,appearance.language]);
 return <DirectionProvider dir={appearance.direction}>{children}<Toaster theme={dark?'dark':'light'} position="bottom-left" richColors closeButton dir={appearance.direction}/></DirectionProvider>
}
