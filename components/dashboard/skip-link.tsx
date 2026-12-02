'use client';
import {useLocale} from '@/lib/i18n';
export function SkipLink(){
 const {t,n,language,uiDir}=useLocale();return <a className="neo-skip-link" href="#main-content" onClick={e=>{const target=document.getElementById('main-content');if(target){e.preventDefault();target.focus();target.scrollIntoView({block:'start'})}}}>{t("رفتن به محتوای اصلی")}</a>}
