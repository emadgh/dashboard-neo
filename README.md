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
- [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill): جایگزین راهنمای قبلی؛ تمام ۴۹ فایل اجرایی و داده‌های رسمی (بدون مجموعه تست upstream)، همراه با مجوز، در `.agents/skills/ui-ux-pro-max` نگهداری شده‌اند. برای استفاده از CLI جستجو، Python 3 کافی است. `npm run skill:layout` دستور نصب/به‌روزرسانی اختیاری از مخزن رسمی است.

## تغییرات چیدمان

- شبکه KPI بر اساس container query و نه صرفاً viewport: ۱، ۲، ۳ و ۵ ستون؛ در چیدمان‌های میانی ردیف نهایی متوازن است.
- گروه‌بندی با فاصله، هم‌ترازی لبه‌ها، حذف کنترل تکراری انتخاب دوره و استفاده از خواص منطقی RTL.
- جدول دارای پیمایش افقی محدود به کارت و راهنمای پیمایش در عرض کم؛ Drawer دارای بدنه قابل پیمایش و footer ثابت در جریان.
- Sidebar و منوی موبایل از Branch مشترک استفاده می‌کنند؛ جزئیات از نسخه ۱٫۳ بدون Branch و یکجا نمایش داده می‌شوند.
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

## امکانات نسخه ۱٫۳

- نمایش یکجای تمام مشخصات و فعالیت‌ها در Drawer و صفحه کامل، بدون ناوبری شاخه‌ای.
- SpotlightCard رسمی React Bits بدون تغییر در سورس؛ پارامترهای Wrapper برای تضاد قابل مشاهده روی کارت‌های روشن تنظیم شده‌اند.
- انیمیشن ورود صفحه و کارت‌ها با FadeContent رسمی، حرکت عمودی کوتاه و احترام به reduced motion.
- فرم ثبت محصول با ستون اطلاعات و ستون پیش‌نمایش، عرض یکسان کنترل‌ها، راهنمای فیلد، خطای درجا و نوار عملیات واحد.
- راهنمای طراحی قبلی از مخزن حذف و UI/UX Pro Max جایگزین شده است؛ طراحی نقره‌ای و فونت یکان همچنان حفظ می‌شوند.

## نسخه ۱٫۳٫۱ — تنظیم شدت Spotlight و ریتم ورود

- سورس SpotlightCard بدون تغییر مانده؛ رنگ #85938b، شدت 0.48، شعاع 220px، softness 0.86، borderGlow 0.42، proximity صفر و flare غیرفعال است.
- یک timeline در هر نمای صفحه/Drawer، با 720ms مدت هر ورود، 160ms فاصله شروع، جابه‌جایی 16px و ease برابر power2.inOut. خود کارت‌ها، هدر و عملیات فرم هدف هستند؛ نه gridهای والد. انیمیشن‌های CSS موازی حذف شده‌اند.
- FadeContent رسمی با دو گزینه افزودهٔ `targetSelector` و `enterY` تطبیق داده شده؛ موتور GSAP و منطق اصلی حفظ شده‌اند. CountUp و Recharts با زمان شروع کارت‌های KPI/نمودار هماهنگ شده‌اند.
- عنوان ScrambledText مدت 1.15s دارد. داده‌های فرم، جدول و ناوبری اصلی بدون تغییر مانده‌اند.

## نسخه ۱٫۳٫۲ — نشانگر فعال منوی شاخه‌ای

- حذف پس‌زمینهٔ انتخاب و Hover از ردیف‌های BranchedMenu؛ مسیر متحرک فعال، نقطهٔ انتهایی و وزن بیشتر متن و آیکون وضعیت انتخاب را نشان می‌دهند.
- نشانگر در SVG اصلی منو قرار دارد و همراه با RTL آینه می‌شود. وضعیت `aria-current=page` و علامت فوکوس صفحه‌کلید حفظ شده‌اند. تغییر برای منوی دسکتاپ و موبایل مشترک است.

## استفاده از Skill جدید

از ریشه پروژه، پس از نصب Python 3:

```bash
python .agents/skills/ui-ux-pro-max/scripts/search.py "stagger cards entrance" --domain gsap
python .agents/skills/ui-ux-pro-max/scripts/search.py "form inline validation" --domain ux
python .agents/skills/ui-ux-pro-max/scripts/search.py "accessible form" --stack shadcn
```

این نسخه با قواعد stagger-sequence، transform-performance، reduced-motion، inline-validation، error-summary و touch-friendly-input از راهنمای رسمی بازنگری شده است. طراحی موجود `design.md` بر هر پیشنهاد تغییر هویت بصری اولویت دارد.

## اعتبارسنجی

راهنمای UI/UX Pro Max، مراجع و داده‌های UX، motion و stack از GitHub خوانده و برای اصلاحات استفاده شدند. مجموعه اجرایی رسمی به‌صورت مستقیم از GitHub وارد شد (نه با CLI نصب). جستجوی Python در محیط تهیه تغییرات اجرا نشده است. اجرای CLI نصب skill و نصب npm در این محیط به علت عدم دسترسی شبکه ممکن نبود. اعتبارسنجی ساختاری و بررسی importها انجام می‌شود؛ اجرای build، typecheck کامل وابسته به npm، تست مرورگر 320px، زوم 200%، RTL/LTR mirror، WebGL و رفتار واقعی Drawer هنوز تأیید نشده‌اند.

Design tokens: `design.md`. مجوزهای کد و فونت در `licenses` و `public/fonts` و `.agents/skills/ui-ux-pro-max` قرار دارند.

## UI/UX Pro Max audit — 1.4.0

See [docs/ui-ux-audit.md](docs/ui-ux-audit.md) for rule-level findings, changes and browser QA still required. Existing design.md remains authoritative. No new UI packages were added.

## نسخه ۱٫۵ — Layout احراز هویت و صفحات نمونه

- مسیرهای `/login` و `/register` از route group مستقل `app/(auth)` استفاده می‌کنند. `AuthLayout` شامل لوگوی مشترک، کارت Spotlight، LineWaves رسمی React Bits، کنترل توقف حرکت و چیدمان تمام‌صفحه است.
- مسیرهای داشبورد و جزئیات به `app/(dashboard)` منتقل شده‌اند؛ آدرس‌های قبلی بدون تغییر می‌مانند و GradientBlinds در صفحات احراز هویت اجرا نمی‌شود.
- فرم‌های ورود و ثبت‌نام فقط اعتبارسنجی نمایشی دارند؛ هیچ حساب، نشست احراز هویت، ذخیره گذرواژه، درخواست شبکه یا محدودیت دسترسی واقعی ایجاد نمی‌کنند. صفحه اصلی همچنان بدون ورود قابل مشاهده است.
- دیدگاه‌ها، پرداخت‌ها، یکپارچه‌سازی، کاربران، نمایندگان، امنیت، تنظیمات، راهنما و تغییر گذرواژه اکنون محتوای نمونه دارند. جدول‌ها از DataTable مشترک و کارت‌ها از SurfaceCard رسمی Spotlight استفاده می‌کنند. تغییر وضعیت‌ها و تنظیمات موقتی‌اند و با خروج از بخش از بین می‌روند؛ کاتالوگ محصول همچنان ذخیره محلی قبلی را دارد.
- خروج کاربر به صفحه ورود هدایت می‌کند. تمام عملیات مالی و امنیتی صرفاً نمونه هستند.
- سورس LineWaves از رجیستری رسمی React Bits وارد شده است، بدون پکیج اضافی. بیلد و تست بصری این نسخه هنوز در محیط تهیه تغییرات اجرا نشده است.

## Neo 1.6 — Starter Kit

- Global command palette (Ctrl/Cmd+K), Sonner feedback and undo, shadcn alert dialogs, loading/error/empty states.
- Shared advanced DataTable: multi-condition filters, sorting, page size, selection, column order/width/visibility and density preferences, CSV/XLSX/print. Product catalog supports local create/edit/archive/publish/delete and undo. Existing local catalog is migrated on first write. Orders and historic fixture references remain static.
- Local image library: PNG/JPEG/WebP/GIF up to 1 MiB per file, folder filtering, square crop copy, multiple product images and ordering with first image as cover. Local storage quota applies; no server uploads.
- Appearance: light/dark/system, card radius, Spotlight intensity, entrance duration/stagger (on subsequent page entrances), direction preference. Text remains Persian. Dark mode and LTR are source-level implementations pending visual QA.
- Reports, calendar (Gregorian), categories, discounts, profile, notification history, local audit and Component Playground (/components). Local mock data, not live transactions or a tamper-proof audit.
- Auth demo routes: /login, /register, /forgot-password, /verify-email, /two-factor. Error examples: /403, /500, /maintenance and fallback 404. No production login or permission enforcement.
- GitHub Actions workflow runs build, typecheck and Playwright smoke tests on desktop/mobile. Local test instructions: npm install; npm run build; npx playwright install chromium; npm run test:e2e.
- Public fixture API: /api/demo/catalog. See [production boundaries](docs/production-readiness.md). Real database, identity provider, RBAC enforcement, deployment and full translation remain integration tasks.

## Neo 1.7 — Mock dashboard polish

- **Mock only:** backend, database, production authentication and RBAC are explicitly out of scope. See [project scope](docs/production-readiness.md).
- **Inline editing:** price and tracked stock can be edited in the shared table cell, with validation, Enter/Escape, persisted values and undo feedback. The full product form remains available.
- **Localization:** Persian/English interface dictionary; switch language from the navbar, auth layout or appearance settings. Language selection changes default direction; RTL/LTR can also be chosen independently. Interface headings, navigation, shared table controls, auth forms and common messages are localized. Seeded and user-entered content can retain its original language; English does not change stored record values or calendar system.
- **Theme:** dark contrast and logical spacing refinements; multi-image details show the product gallery. No new dependencies in this release.
- **QA:** additional browser tests cover cell editing, language persistence, dark mode and representative layout checks. CI includes desktop/mobile screenshots as review artifacts. See Actions for actual results.

## Neo 1.8 — shadcn-first UI composition

- Official shadcn skill vendored in `.agents/skills/shadcn` (guide, reference rules and scripts); install/update it locally with `npm run skill:shadcn` or `npx skills add shadcn/ui`. Existing UI/UX Pro Max skill remains available. Run `npm run ui:info` to inspect the project config.
- Official React Bits JellyRadio for theme, language, layout direction, notification/security options and playground state choices. Independent table row selection uses shadcn Checkbox (including indeterminate state).
- shadcn Field/FieldGroup, InputGroup, Slider, Alert, Empty, Accordion, Collapsible, NativeSelect and Sonner composition replace hand-written equivalents. Existing shadcn Dialog/AlertDialog/Drawer/Popover/Command remain; shared domain wrappers are intentionally retained. Sonner uses the existing appearance store rather than a second theme provider.
- Preserve official React Bits SpotlightCard, FadeContent, BranchedMenu, GradientBlinds, LineWaves and product-form micro components. No new runtime packages. This remains a mock dashboard.
- Registry source was imported through GitHub because local network access prevents CLI installation; the skill's text rules are present, decorative asset/eval files were not imported. CI validates build and browser behavior; see Actions for results.
