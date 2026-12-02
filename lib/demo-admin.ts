export type DemoRow={id:string;name:string;detail:string;date:string;status:string;amount?:number;rating?:number};
export type DemoSection='reviews'|'payments'|'integrations'|'users'|'agents'|'security';
export type DemoConfig={title:string;nameLabel:string;detailLabel:string;dateLabel:string;rows:DemoRow[];states?:string[];amountLabel?:string;rating?:boolean;metrics?:{label:string;value:string;note:string}[]};
export const demoAdmin:Record<DemoSection,DemoConfig>={
 reviews:{title:'دیدگاه‌های مشتریان',nameLabel:'نویسنده',detailLabel:'دیدگاه و محصول',dateLabel:'تاریخ ثبت',rating:true,states:['در انتظار بررسی','تأییدشده','ردشده'],rows:[
 {id:'RV-101',name:'آرمان هوشمند',detail:'کفش ورزشی ونتو — کیفیت و راحتی عالی بود.',date:'۱۴۰۵/۰۹/۱۰',status:'در انتظار بررسی',rating:5},
 {id:'RV-102',name:'مهدی رضایی',detail:'کوله‌پشتی آبی — جادار و سبک است.',date:'۱۴۰۵/۰۹/۰۹',status:'تأییدشده',rating:4},
 {id:'RV-103',name:'نوید پیترز',detail:'بطری آب — بسته‌بندی مناسب بود.',date:'۱۴۰۵/۰۹/۰۸',status:'تأییدشده',rating:5},
 {id:'RV-104',name:'پارسا جک',detail:'آیفون ۱۵ پرو — زمان ارسال طولانی بود.',date:'۱۴۰۵/۰۹/۰۷',status:'در انتظار بررسی',rating:3},
 {id:'RV-105',name:'جسیکا رز',detail:'هدفون — کیفیت صدا مناسب است.',date:'۱۴۰۵/۰۹/۰۶',status:'تأییدشده',rating:4}]},
 payments:{title:'تراکنش‌های مالی',nameLabel:'مشتری',detailLabel:'روش پرداخت',dateLabel:'تاریخ تراکنش',amountLabel:'مبلغ (دلار)',rows:[
 {id:'TR-8441',name:'پارسا جک',detail:'کارت بانکی',date:'۱۴۰۵/۰۹/۱۰',status:'موفق',amount:24},
 {id:'TR-2457',name:'میشل داتا',detail:'درگاه آنلاین',date:'۱۴۰۵/۰۹/۰۹',status:'ناموفق',amount:999},
 {id:'TR-1024',name:'جسیکا رز',detail:'کیف پول',date:'۱۴۰۵/۰۹/۰۸',status:'موفق',amount:149},
 {id:'TR-2441',name:'آرمان هوشمند',detail:'کارت بانکی',date:'۱۴۰۵/۰۹/۰۷',status:'در انتظار بررسی',amount:89},
 {id:'TR-1241',name:'مهدی رضایی',detail:'درگاه آنلاین',date:'۱۴۰۵/۰۹/۰۶',status:'موفق',amount:59}]},
 integrations:{title:'اتصال سرویس‌ها',nameLabel:'سرویس',detailLabel:'کاربرد',dateLabel:'آخرین همگام‌سازی',states:['فعال','غیرفعال'],rows:[
 {id:'INT-01',name:'درگاه پرداخت نمونه',detail:'پرداخت و تراکنش',date:'۱۴۰۵/۰۹/۱۰',status:'فعال'},
 {id:'INT-02',name:'ارسال سفارش',detail:'رهگیری مرسوله',date:'۱۴۰۵/۰۹/۱۰',status:'فعال'},
 {id:'INT-03',name:'خبرنامه',detail:'بازاریابی ایمیلی',date:'—',status:'غیرفعال'},
 {id:'INT-04',name:'حسابداری',detail:'همگام‌سازی اسناد',date:'۱۴۰۵/۰۹/۰۹',status:'فعال'},
 {id:'INT-05',name:'تحلیل فروشگاه',detail:'گزارش بازدید',date:'—',status:'غیرفعال'}]},
 users:{title:'کاربران پنل',nameLabel:'نام کاربر',detailLabel:'نقش',dateLabel:'آخرین فعالیت',states:['فعال','غیرفعال'],rows:[
 {id:'U-01',name:'مدیر فروشگاه',detail:'مدیر کل',date:'۱۴۰۵/۰۹/۱۰',status:'فعال'},
 {id:'U-02',name:'سارا احمدی',detail:'مدیر محصولات',date:'۱۴۰۵/۰۹/۱۰',status:'فعال'},
 {id:'U-03',name:'علی رضایی',detail:'کارشناس مالی',date:'۱۴۰۵/۰۹/۰۹',status:'فعال'},
 {id:'U-04',name:'مریم کریمی',detail:'پشتیبانی',date:'۱۴۰۵/۰۹/۰۸',status:'فعال'},
 {id:'U-05',name:'رضا نوری',detail:'کارشناس فروش',date:'۱۴۰۵/۰۸/۲۸',status:'غیرفعال'}]},
 agents:{title:'نمایندگان فروش',nameLabel:'نماینده',detailLabel:'منطقه فعالیت',dateLabel:'تاریخ عضویت',amountLabel:'فروش (دلار)',states:['فعال','غیرفعال'],rows:[
 {id:'AG-01',name:'نمایندگی آفتاب',detail:'تهران',date:'۱۴۰۵/۰۳/۱۲',status:'فعال',amount:4850},
 {id:'AG-02',name:'نمایندگی سپهر',detail:'اصفهان',date:'۱۴۰۵/۰۴/۰۳',status:'فعال',amount:3240},
 {id:'AG-03',name:'نمایندگی پارس',detail:'شیراز',date:'۱۴۰۵/۰۶/۱۶',status:'فعال',amount:2100},
 {id:'AG-04',name:'نمایندگی البرز',detail:'کرج',date:'۱۴۰۵/۰۷/۰۲',status:'غیرفعال',amount:840}]},
 security:{title:'نشست‌های نمونه',nameLabel:'دستگاه',detailLabel:'مرورگر و مکان نمونه',dateLabel:'آخرین فعالیت',states:['فعال','پایان‌یافته'],rows:[
 {id:'SE-01',name:'رایانه مدیریت',detail:'Chrome · تهران · نشست جاری نمونه',date:'۱۴۰۵/۰۹/۱۰',status:'فعال'},
 {id:'SE-02',name:'تلفن همراه',detail:'Safari · تهران',date:'۱۴۰۵/۰۹/۰۹',status:'فعال'},
 {id:'SE-03',name:'لپ‌تاپ',detail:'Firefox · اصفهان',date:'۱۴۰۵/۰۹/۰۳',status:'پایان‌یافته'}]}
};
export const faq=[
 {q:'چگونه محصول جدید ثبت کنم؟',a:'از بخش محصولات یا ثبت محصول وارد فرم شوید، نام و کد کالا و دسته‌بندی را تکمیل و محصول را ذخیره کنید. داده‌های نمونه در همین مرورگر نگهداری می‌شوند.'},
 {q:'چطور جدول را مرتب یا فیلتر کنم؟',a:'عنوان ستون را برای مرتب‌سازی انتخاب کنید. از نوار ابزار جدول برای جستجو، انتخاب فیلتر و نمایش ستون‌ها استفاده کنید.'},
 {q:'چگونه جزئیات سفارش را ببینم؟',a:'در جدول سفارش‌ها روی جزئیات کلیک کنید. تمام مشخصات در Drawer نمایش داده می‌شوند.'},
 {q:'چطور حرکت پس‌زمینه را متوقف کنم؟',a:'از دکمه توقف حرکت در نوار بالا استفاده کنید. تنظیم کاهش حرکت سیستم نیز رعایت می‌شود.'},
 {q:'آیا پرداخت‌ها و حساب‌ها واقعی هستند؟',a:'خیر. این محیط نمایشی است؛ پرداخت، ارسال پیام، اتصال سرویس و احراز هویت واقعی انجام نمی‌شود.'}
];
