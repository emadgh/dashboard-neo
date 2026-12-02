'use client';
import {Button} from '@/components/ui/button';
import {useLocale} from '@/lib/i18n';
import {setAppearance} from '@/lib/appearance';
import {toast} from 'sonner';
export function LanguageToggle(){const {language,t}=useLocale();return <Button type="button" variant="outline" className="min-h-11 rounded-full" aria-label={language==='en'?'Switch to Persian':'تغییر زبان به انگلیسی'} onClick={()=>{try{setAppearance({language:language==='en'?'fa':'en',direction:language==='en'?'rtl':'ltr'})}catch{toast.error(t('ذخیره تنظیمات ناموفق بود.'))}}}>{language==='en'?'فارسی':'EN'}</Button>}
