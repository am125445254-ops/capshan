# ATELIER VÉRA — فروشگاه سه‌بعدی کاپشن لوکس

فروشگاه اینترنتی سه‌بعدی پوشاک لوکس زمستانی با طراحی فارسی (RTL)، رگال تعاملی WebGL ساخته‌شده با **Three.js** و تصاویر محلی استودیویی آماده برای انتشار روی GitHub و میزبانی در Vercel / Netlify / GitHub Pages.

## ویژگی‌ها

- **رگال سه‌بعدی تعاملی (Three.js):** کف استودیویی با نورپردازی گرم، پایه‌های برنزی، حرکت دوربین با ماوس (Parallax)، جابه‌جایی رگال با درگ/لمس، دکمه‌های کنترل و کارت پیش‌نمایش شناور.
- **بررسی سه‌بعدی محصول (3D Inspection Modal):** چرخش زاویه با کشیدن روی تصویر، بازتاب نور پویا، بزرگنمایی، انتخاب سایز (`S`–`XL`) و مشخصات فنی.
- **کلکسیون تعاملی:** ۸ فیلتر دسته‌بندی، جابه‌جایی بین نمای گرید و نمای رگال، تب‌های محصولات منتخب، جستجوی لحظه‌ای و لیست علاقه‌مندی‌ها.
- **سبد خرید و پرداخت آزمایشی (Sandbox):** مدیریت تعداد، کد تخفیف `VERA10` (۱۰٪ تخفیف)، شبیه‌سازی وضعیت پرداخت و ذخیره تاریخچه سفارش‌ها در `localStorage`.
- **تصاویر کاملاً محلی:** تمام ۶ تصویر استودیویی محصولات داخل `src/assets/images/` ذخیره شده و با ES Import توسط Vite باندل می‌شوند (بدون لینک خارجی شکننده).

## ساختار پوشه‌ها

```text
.
├── design/                 # فایل‌های طراحی اولیه Stitch
├── index.html              # نقطه ورود HTML (RTL فارسی + فونت‌ها)
├── package.json
├── tsconfig.json
├── vite.config.ts
└── src/
    ├── assets/
    │   └── images/         # تصاویر استودیویی محلی محصولات
    ├── components/
    │   ├── BrandExperienceSection.tsx
    │   ├── CartDrawer.tsx
    │   ├── CollectionSection.tsx
    │   ├── FeaturedSection.tsx
    │   ├── Header.tsx
    │   ├── HeroRackShowroom.tsx
    │   ├── InspectionModal.tsx
    │   ├── JacketImage.tsx
    │   ├── NewsletterFooter.tsx
    │   ├── Overlays.tsx
    │   └── index.ts
    ├── data/
    │   └── products.ts     # کاتالوگ محصولات و دسته‌بندی‌ها
    ├── types/
    │   └── shop.ts         # تایپ‌های TypeScript
    ├── utils/
    │   ├── format.ts       # فرمت‌دهی قیمت و اعداد فارسی
    │   └── storage.ts      # مدیریت امن localStorage
    ├── App.tsx
    ├── index.css           # توکن‌های طراحی Tailwind v4
    ├── main.tsx
    └── vite-env.d.ts
```

## اجرا در سیستم لوکال

```bash
npm install
npm run dev
```

## ساخت نسخه نهایی (Production Build)

```bash
npm run lint
npm run build
npm run preview
```

## انتشار روی GitHub Pages

این پروژه از `Vite` و `TypeScript` استفاده می‌کند، بنابراین نباید مستقیم از شاخه `main` (فایل خام `index.html`) روی GitHub Pages اجرا شود. برای انتشار خودکار:

1. پروژه را به گیت‌هاب Push کنید (ورک‌فلو آماده در `.github/workflows/deploy.yml` قرار دارد).
2. در گیت‌هاب به مسیر **Settings → Pages** بروید.
3. در بخش **Build and deployment → Source** گزینه **GitHub Actions** را انتخاب کنید.
4. پس از اتمام اجرای اکشن در تب **Actions**، سایت روی آدرس `https://<username>.github.io/<repo-name>/` بالا می‌آید.

## تکنولوژی‌های استفاده‌شده

- **React 19** + **TypeScript**
- **Vite 8**
- **Tailwind CSS v4**
- **Three.js**
- **Lucide React**
