import { DetailRoute } from '@/components/dashboard/detail-route';
export default async function DetailPage({params}:{params:Promise<{kind:string;id:string}>}){
  const {kind,id}=await params;
  return <DetailRoute kind={kind} id={id}/>;
}
