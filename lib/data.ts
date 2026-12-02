export const fa=(n:number,digits=0)=>new Intl.NumberFormat('fa-IR',{maximumFractionDigits:digits,minimumFractionDigits:digits}).format(n);
export const money=(n:number,digits=0)=>`${fa(n,digits)} دلار`;
export type Kind='order'|'product'|'customer';
export type RecordDetail={kind:Kind;id:string;title:string;subtitle:string;fields:{label:string;value:string}[];activity:string[]};
export const metrics=[
 {id:'revenue',label:'درآمد فروشگاه',value:245450,unit:'دلار',change:14.9,comparison:'+43.21%',digits:0},
 {id:'customers',label:'مشتریان جدید',value:684,unit:'نفر',change:-8.6,comparison:'',digits:0},
 {id:'repeat',label:'نرخ خرید مجدد',value:75.12,unit:'٪',change:25.4,comparison:'+20.11%',digits:2},
 {id:'average',label:'میانگین ارزش سفارش',value:2412.23,unit:'دلار',change:35.2,comparison:'+$754',digits:2},
 {id:'conversion',label:'نرخ تبدیل',value:32.65,unit:'٪',change:-12.42,comparison:'',digits:2},
];
export type Product={id:string;name:string;sales:number;stock:number;price:number;icon:string;sku?:string;category?:string;description?:string;published?:boolean;trackStock?:boolean};
export const products:Product[]=[{id:'2441310',name:'کفش ورزشی ونتو',sales:128,stock:86,price:89,icon:'foot'},{id:'1241318',name:'کوله‌پشتی آبی',sales:401,stock:54,price:59,icon:'backpack'},{id:'8441573',name:'بطری آب',sales:1040,stock:120,price:24,icon:'bottle'},{id:'2457841',name:'آیفون ۱۵ پرو',sales:76,stock:18,price:999,icon:'phone'},{id:'1024784',name:'هدفون',sales:91,stock:42,price:149,icon:'headphones'}];
export const customers=[{id:'c1',name:'آرمان هوشمند',orders:25,initials:'آ ه'},{id:'c2',name:'مهدی رضایی',orders:15,initials:'م ر'},{id:'c3',name:'نوید پیترز',orders:23,initials:'ن پ'},{id:'c4',name:'پارسا جک',orders:8,initials:'پ ج'},{id:'c5',name:'میشل داتا',orders:5,initials:'م د'},{id:'c6',name:'جسیکا رز',orders:12,initials:'ج ر'}];
export type Status='pending'|'canceled'|'shipped';
export const statuses:Record<Status,{label:string;tone:string}>={pending:{label:'در انتظار',tone:'pending'},canceled:{label:'لغوشده',tone:'negative'},shipped:{label:'ارسال‌شده',tone:'positive'}};
export const orders:{id:string;productId:string;customerId:string;date:string;status:Status}[]=[{id:'8441573',productId:'8441573',customerId:'c4',date:'۱۴۰۴/۰۴/۰۶',status:'pending'},{id:'2457841',productId:'2457841',customerId:'c5',date:'۱۴۰۴/۰۴/۰۵',status:'canceled'},{id:'1024784',productId:'1024784',customerId:'c6',date:'۱۴۰۴/۰۳/۳۰',status:'shipped'}];
export const series=[{day:'۷ شهریور',order:4800,income:6400},{day:'۸ شهریور',order:8100,income:6900},{day:'۹ شهریور',order:5700,income:8900},{day:'۱۰ شهریور',order:6100,income:7800},{day:'۱۱ شهریور',order:2200,income:5500},{day:'۱۲ شهریور',order:5300,income:5600},{day:'۱۳ شهریور',order:4700,income:5900}];
export const productById=(id:string)=>products.find(x=>x.id===id);
export const customerById=(id:string)=>customers.find(x=>x.id===id);
export function getDetail(kind:string,id:string,catalog:Product[]=products):RecordDetail|undefined{
 if(kind==='product'){const p=catalog.find(x=>x.id===id);if(p)return {kind,id,title:p.name,subtitle:'مشخصات محصول',fields:[{label:'نام محصول',value:p.name},{label:'شناسه',value:p.id},{label:'کد کالا',value:p.sku??p.id},{label:'دسته‌بندی',value:p.category??'تعیین نشده'},{label:'قیمت',value:money(p.price,Number.isInteger(p.price)?0:2)},{label:'موجودی',value:p.trackStock===false?'بدون ردیابی':fa(p.stock)},{label:'فروش',value:fa(p.sales)},{label:'ردیابی موجودی',value:p.trackStock===false?'غیرفعال':'فعال'},{label:'انتشار',value:p.published===false?'پیش‌نویس':'منتشرشده'},{label:'توضیحات',value:p.description||'توضیحی ثبت نشده است.'}],activity:['ثبت در کاتالوگ','آخرین وضعیت موجودی: '+(p.trackStock===false?'بدون ردیابی':fa(p.stock))]};}
 if(kind==='customer'){const c=customerById(id);if(c)return {kind,id,title:c.name,subtitle:'پروفایل مشتری',fields:[{label:'شناسه مشتری',value:c.id},{label:'تعداد سفارش‌ها',value:fa(c.orders)}],activity:['ثبت پروفایل نمونه',...orders.filter(o=>o.customerId===id).map(o=>'سفارش '+o.id+' · '+statuses[o.status].label)]};}
 if(kind==='order'){const o=orders.find(x=>x.id===id);if(o)return {kind,id,title:'سفارش '+id,subtitle:statuses[o.status].label,fields:[{label:'محصول',value:productById(o.productId)?.name??'—'},{label:'مشتری',value:customerById(o.customerId)?.name??'—'},{label:'تاریخ',value:o.date},{label:'وضعیت',value:statuses[o.status].label}],activity:['ثبت سفارش در '+o.date,'وضعیت نمونه: '+statuses[o.status].label]};}
}
export const navigation=[{label:'نمای کلی',children:[{value:'dashboard',label:'داشبورد'},{value:'orders',label:'سفارش‌ها'},{value:'products',label:'محصولات'},{value:'product-new',label:'ثبت محصول'},{value:'inventory',label:'موجودی'},{value:'customers',label:'مشتریان'}]},{label:'مدیریت',children:[{value:'reviews',label:'دیدگاه‌ها'},{value:'payments',label:'پرداخت‌ها'},{value:'integrations',label:'یکپارچه‌سازی'}]},{label:'حساب کاربری',children:[{value:'settings',label:'تنظیمات'},{value:'help',label:'راهنما'},{value:'users',label:'مدیریت کاربران'}]}];
