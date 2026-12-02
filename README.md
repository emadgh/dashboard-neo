# Dashboard Neo | نقره

داشبورد فروشگاهی فارسی و RTL بر پایه Next.js App Router و TypeScript، با تم Soft Monochrome / Restrained Liquid Glass.

## اجرا

Node.js 20.9 یا بالاتر:

```bash
npm install
npm run dev
```

http://localhost:3000

```bash
npm run typecheck
npm run build
npm start
```

نسخه اولیه مستقل HTML در `index.html` نگهداری شده است. این فایل آرشیو نسخه پیش از بازطراحی است؛ اجرای نسخه جدید و واقعی React Bits به Next.js نیاز دارد. آن را به عنوان بیلد HTML جدید تلقی نکنید.

## منابع رسمی

- [React Bits](https://reactbits.dev/): GradientBlinds, BranchedMenu, GlassSurface, CountUp, FadeContent, SpotlightCard, ScrambledText, GlideSelect, ScrubField, SpringCheck و StatusMark. سورس TS/Tailwind رسمی داخل `components/react-bits` نگهداری شده؛ BranchedMenu برای RTL، حالت فعال کنترل‌شده و آیکون‌ها تطبیق داده شده؛ ScrambledText برای حفظ اتصال حروف فارسی کلمات را به‌جای تک‌حرف‌ها متحرک می‌کند.
- [shadcn/ui](https://ui.shadcn.com/): سورس رجیستری رسمی new-york-v4 داخل `components/ui`؛ تنها مسیر importهای رجیستری با alias پروژه جایگزین شده است.
- Recharts: نمودار مقایسه‌ای با tooltip و محورهای RTL.
- [Yekan](https://github.com/DediData/Yekan-Font): WOFF2 اصلی با مجوز OFL در مسیر عمومی سایت؛ فونت محلی، بدون CDN.
- [better-layout](https://github.com/jakubkrehel/skills/tree/main/skills/better-layout): دستورالعمل‌ها در `.agents/skills/better-layout` ذخیره شده‌اند. دستور نصب رسمی اختیاری: `npm run skill:layout`.

## تغییرات چیدمان

- شبکه KPI بر اساس container query و نه صرفاً viewport: ۱، ۲، ۳ و ۵ ستون؛ در چیدمان‌های میانی ردیف نهایی متوازن است.
- گروه‌بندی با فاصله، هم‌ترازی لبه‌ها، حذف کنترل تکراری انتخاب دوره و استفاده از خواص منطقی RTL.
- جدول دارای پیمایش افقی محدود به کارت و راهنمای پیمایش در عرض کم؛ Drawer دارای بدنه قابل پیمایش و footer ثابت در جریان.
- Drawer، صفحه جزئیات و Sidebar از Branch مشترک استفاده می‌کنند.
- پس‌زمینه از GradientBlinds رسمی با رنگ‌های #969b98 و #424744 و نور خنثی کم‌شدت استفاده می‌کند. در حالت reduced motion و عدم پشتیبانی WebGL2، پس‌زمینه گرادیانی ثابت برقرار می‌ماند.
- داده‌ها همچنان نمونه هستند؛ Backend وجود ندارد.

## امکانات نسخه ۱٫۲

- `Navbar`: Popover اعلان‌ها با پنج نوع رویداد و شمارندهٔ خوانده‌نشده، خواندن همه، و منوی حساب مبتنی بر shadcn/ui.
- `DataTable<T>`: هستهٔ مشترک همه جدول‌ها؛ تعریف ستون با accessor و renderer، مرتب‌سازی سه‌حالته، جستجوی فارسی و لاتین، فیلتر ستون/مقدار و مدیریت نمایش ستون‌ها. جدول سفارش‌ها، محصولات، موجودی و مشتریان از این هسته استفاده می‌کنند.
- `SurfaceCard` و `Panel`: لایهٔ مشترک کارت‌های shadcn همراه با SpotlightCard رسمی React Bits.
- `PageHeader`: عنوان، توضیح، مسیر و slot عملیات صفحه با ScrambledText.
- `Branch`: ناوبری شاخه‌ای با آیکون‌های Lucide و حفظ وضعیت شاخه‌ها هنگام جابه‌جایی بین بخش‌ها.
- ثبت محصول از منوی «ثبت محصول» یا دکمهٔ صفحه محصولات: GlideSelect دسته‌بندی، ScrubField قیمت و موجودی، SpringCheck گزینه‌ها، StatusMark وضعیت، پیش‌نمایش، اعتبارسنجی و ذخیره در localStorage. پس از ثبت، محصول در جدول ظاهر می‌شود و رویداد جدید در اعلان‌ها ایجاد می‌شود.
- پنل نمایندگان، تنظیمات، گذرواژه، امنیت و خروج فعلاً نمایشی‌اند؛ به backend یا سرویس احراز هویت متصل نیستند. پیش‌نمایش فروشگاه فقط محصولات منتشرشده را نشان می‌دهد. اعلان‌های نمونه و وضعیت خواندن آن‌ها در حافظهٔ صفحه نگهداری می‌شوند.

## اعتبارسنجی

اصل skill از GitHub خوانده و فایل‌های آن ذخیره شده‌اند. اجرای CLI نصب skill و نصب npm در محیط تهیه تغییرات به علت عدم دسترسی شبکه ممکن نبود. اعتبارسنجی ساختاری و بررسی importها انجام می‌شود؛ اجرای build، typecheck کامل وابسته به npm، تست مرورگر 320px، زوم 200%، RTL/LTR mirror، WebGL و رفتار واقعی Drawer هنوز تأیید نشده‌اند.

Design tokens: `design.md`. مجوزهای کد و فونت در `licenses` و `public/fonts` و `.agents/skills/better-layout` قرار دارند.
