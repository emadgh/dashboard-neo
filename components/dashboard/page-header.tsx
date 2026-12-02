'use client';
import {useLocale} from '@/lib/i18n';
import type { ReactNode } from 'react';
import ScrambledText from '@/components/react-bits/scrambledtext';
import { useReduced } from './primitives';

export function PageHeader({title,description,breadcrumb,actions}:{title:string;description?:string;breadcrumb?:string;actions?:ReactNode}){
 const {t,n,language,uiDir}=useLocale();
  const reduced=useReduced();
  return <section data-neo-enter className="page-heading" aria-label={t("عنوان و عملیات صفحه")}>
    <div className="min-w-0">
      {breadcrumb&&<p className="text-xs text-muted-foreground mb-1">{breadcrumb}</p>}
      <div id="neo-page-title" tabIndex={-1} role="heading" aria-level={1} aria-label={t(title)} className="text-2xl sm:text-[30px] font-semibold leading-relaxed break-words">
        <div aria-hidden="true">{reduced?t(title):<ScrambledText key={t(title)} className="page-title-scramble" duration={1.15} radius={0} clickBurst={false} scrambleChars="۰۱۲۳۴۵۶۷۸۹·" scrambleColor="#707a74" fontFamily="inherit" intro>{t(title)}</ScrambledText>}</div>
      </div>
      {description&&<p className="text-sm text-muted-foreground mt-1">{t(description)}</p>}
    </div>
    {actions&&<div className="page-actions">{actions}</div>}
  </section>;
}
