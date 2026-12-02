'use client';
import {OptionRadio} from './option-radio';
import {useLocale} from '@/lib/i18n';
import {setAppearance} from '@/lib/appearance';
import {toast} from 'sonner';
export function LanguageToggle(){const {language,t}=useLocale();return <OptionRadio compact label={t('زبان رابط / Language')} items={[{value:'fa',label:'فا'},{value:'en',label:'EN'}]} value={language} onChange={v=>{try{setAppearance({language:v==='en'?'en':'fa',direction:v==='en'?'ltr':'rtl'})}catch{toast.error(t('ذخیره تنظیمات ناموفق بود.'))}}}/>}
