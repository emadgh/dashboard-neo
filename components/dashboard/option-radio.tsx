'use client';
import JellyRadio,{type JellyRadioItem} from '@/components/react-bits/jellyradio';
import {useAppearance,useDark} from '@/lib/appearance';
export function OptionRadio({items,value,onChange,label,compact=false}:{items:JellyRadioItem[];value:string;onChange:(value:string)=>void;label:string;compact?:boolean}){
 const dark=useDark(),{direction}=useAppearance();
 return <div dir={direction} className="neo-option-radio"><JellyRadio key={direction} items={items} value={value} onChange={onChange} ariaLabel={label} size={compact?'md':'lg'} radius={18} gap={6} swell={.08} barge={3} shrink={.015} jelly={.7} bounce={.18} chipColor={dark?'#435247':'#d7ded9'} activeColor={dark?'#dce7df':'#303c34'} textColor={dark?'#eef2ee':'#28342c'} activeTextColor={dark?'#18231c':'#f4f7f4'}/></div>
}
