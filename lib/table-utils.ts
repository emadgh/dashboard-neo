export type TableValue=string|number|boolean|null|undefined;
export const normalize=(value:TableValue)=>String(value??'').normalize('NFKC').replace(/[يى]/g,'ی').replace(/ك/g,'ک').replace(/[۰-۹]/g,c=>String('۰۱۲۳۴۵۶۷۸۹'.indexOf(c))).replace(/[٠-٩]/g,c=>String('٠١٢٣٤٥٦٧٨٩'.indexOf(c))).toLocaleLowerCase('fa');
const collator=new Intl.Collator('fa',{numeric:true,sensitivity:'base'});
export const compare=(a:TableValue,b:TableValue)=>typeof a==='number'&&typeof b==='number'?a-b:collator.compare(normalize(a),normalize(b));
export type Filter={id:string;op:'contains'|'equals'|'gte'|'lte';value:string};
export function matches(value:TableValue,f:Filter){if(!f.value.trim())return true;const a=normalize(value),b=normalize(f.value).trim();if(f.op==='contains')return a.includes(b);if(f.op==='equals')return a===b;return typeof value==='number'&&Number.isFinite(Number(b))&&(f.op==='gte'?value>=Number(b):value<=Number(b))}
export const csvCell=(v:TableValue)=>{let s=String(v??'');if(typeof v==='string'&&/^[\s]*[=+\-@\t\r]/.test(s))s="'"+s;return '"'+s.replaceAll('"','""')+'"'};
export function downloadFile(data:Blob,name:string){const url=URL.createObjectURL(data);const a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),2000)}
