import { notFound } from 'next/navigation';
import { getDetail } from '@/lib/data';
import { FullDetail } from '@/components/dashboard/details';
export default async function DetailPage({params}:{params:Promise<{kind:string;id:string}>}){
  const {kind,id}=await params;
  const detail=getDetail(kind,id);
  if(!detail)notFound();
  return <FullDetail detail={detail}/>;
}
