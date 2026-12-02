'use client';
import Link from 'next/link';
import { useCatalog } from '@/lib/catalog';
import { getDetail } from '@/lib/data';
import { FullDetail } from './details';
import { Panel } from './primitives';
import { Button } from '@/components/ui/button';
export function DetailRoute({kind,id}:{kind:string;id:string}){
  const catalog=useCatalog();
  const detail=getDetail(kind,id,catalog);
  return detail?<FullDetail detail={detail}/>:<main className="scene"><Panel title="رکورد یافت نشد"><p className="mb-4 text-muted-foreground">این رکورد در داده‌های فعلی این مرورگر وجود ندارد.</p><Button asChild><Link href="/">بازگشت به داشبورد</Link></Button></Panel></main>;
}
