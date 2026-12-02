import {products} from '@/lib/data';
export function GET(){return Response.json({demo:true,products},{headers:{'Cache-Control':'no-store'}})}
