# ROADMAP — سایت شخصی ABNextDev (v4)

> پروتکل: وایرفریم+دلیل از طراح → متن اول از علی → کد+توضیح تیکه‌تیکه → تایپ با علی → ریویو → آپدیت PROGRESS.md
> قانون طلایی: «امروز چه چیزی می‌توانم به کارفرما نشان دهم؟»
> قانون ضد دوباره‌کاری: ریسپانسیو، a11y، SEO و تم = تصمیم معماری در روز ۲–۳، نه مرحله‌ی بعدی
> هویت کامل (نام، ایمیل، تلفن، برند) در `PROGRESS.md` بخش ۰ — اینجا تکرار نشود.

## ۱. پروژه‌ها

| # | پروژه | لینک | نقش |
| ۱ | PowerFit — سیستم مدیریت باشگاه | power-fit-alpha.vercel.app | محصول آماده، white-label، سه نقش |
| ۲ | تاک سرویس — یخچال و پکیج | taakservice.com | مشتری پرداختی + رتبه محلی |
| ۳ | فولاد سرویس — لوازم خانگی | fooladservice.com | مشتری پرداختی + رتبه محلی |
| ۴ | ABNextDev — سایت شخصی | abnextdev.ir | پروژه شخصی (نمونه‌کار مهندسی) — در /projects و README، نه Hero |
| — | تصفیه آب | تا تکمیل، بیرون از لیست | — |

عبارات کلیدی برای مدرک:
تعمیر یخچال در فولادشهر / تعمیر پکیج در فولادشهر /
تعمیر لباسشویی در فولادشهر / تعمیر کولر آبی در فولادشهر /
تعمیر جاروبرقی در فولادشهر

## ۲. بودجه عملکرد (غیرقابل مذاکره)

LCP < 1.5s | CLS < 0.05 | INP < 200ms | JS < 100KB
Lighthouse موبایل ≥ 95 در هر چهار شاخص
صفر کتابخانه انیمیشن | همه صفحات SSG | حداقل کامپوننت کلاینتی

## ۳. قوانین ضد دوباره‌کاری

1. توکن معنایی، نه رنگ خام در کامپوننت
2. مقیاس فونت/فاصله سیال در سطح توکن
3. logical properties (inline/start/end) نه left/right
4. Container/Section تنها منبع فاصله‌ها
5. محتوای type-safe بدون any
6. یک حرکت امضا + reduced-motion سراسری
7. هر کامپوننت در همان نشست ۳۷۵ و ۱۴۴۰ تست می‌شود
8. صفحه اول فقط Hero + ۳ پروژه + تماس؛ بقیه (Services, FAQ, Testimonials) در صفحات جدا

## ۴. روزها

### روز ۱ — محتوا و مدرک (بدون کد)
- [x] اصلاح ایرادات دموی باشگاه
- [x] آماده‌سازی تصاویر و لینک‌های سه پروژه
- [x] تأیید content.md
- [x] ثبت نام واقعی، برند، ایمیل، نسخه Next
- [x] شماره تلفن + تلگرام + واتس‌اپ + GitHub
- [x] ۳ نسخه پیام ۵ ثانیه توسط علی → نقد طراح
- [x] content.md: سه پروژه (مسئله/تصمیم/نتیجه/مدرک)
- [x] content.md: خدمات (۳ پکیج) / درباره من / روش کار / FAQ / تماس
- [x] اسکرین‌شات SERP: VPN خاموش + Incognito + تاریخ (۵ عبارت)
- [x] دسترسی Search Console از دو مشتری
- [x] اجازه نمایش + رضایت‌نامه دو مشتری
- [x] گزارش باگ گالری fooladservice به مشتری
- [x] تست ۵ ثانیه روی ۱ نفر
- [x] جمله Hero نهایی شد: «از وب‌سایت کسب‌وکار تا پنل مدیریت؛ طراحی و توسعه‌ی سیستم‌های وب.» + زیرعنوان «توسعه‌دهنده فرانت‌اند و فول‌استک — سه پروژه، هر سه در صفحه اول گوگل.»

### روز ۲ — پایه، دامنه، آنلاین
- [x] ثبت دامنه abnextdev.ir (شناسه ایرنیک + احراز هویت، صبح ۱۰–۱۴)
- [x] create-next-app@latest (App Router + TS strict + Tailwind v4)
- [x] lang="fa" dir="rtl"
- [x] کپی فونت‌ها از پروژه باشگاه + next/font/local
- [x] Layout + Header + Footer (همین امروز)
- [x] .gitignore: .env.local و tsconfig.tsbuildinfo
- [x] GitHub + دیپلوی Vercel
- [x] تست اتصال دامنه .ir به Vercel ← نقطه تصمیم
- [x] در صورت شکست: مهاجرت به لیارا (Next.js) و تغییر DNS
- [x] تست باز شدن سایت و دمو بدون VPN روی موبایل
- خروجی: لینک آنلاین قابل ارسال

### روز ۳ — سیستم طراحی و زیرساخت تم
- [x] globals.css با @theme: توکن‌های معنایی (bg/surface/text/muted/border/accent)
- [x] @custom-variant dark + بازنویسی متغیرها در .dark
- [x] تم با next-themes (attribute="class"، defaultTheme="system"، disableTransitionOnChange)
- [x] ThemeProvider + ThemeToggle (ماه/خورشید، lucide-react)
- [x] leading: پاراگراف 1.75 / تیتر 1.25، عرض خط 60ch
- [x] بدون letter-spacing روی فارسی
- [x] focus-visible + prefers-reduced-motion سراسری
- [x] lib/types.ts: type Project + content/projects.ts (بدون any)
- خروجی: سیستم طراحی + تم آماده + داده type-safe ✅

### روز ۴ — کامپوننت‌های پایه
- [x] Container / Section / SectionTitle
- [x] Button (primary/secondary/ghost) + focus + disabled
- [x] Card / Badge
- [x] next/image + aspect-ratio + sizes + alt
- [x] min-width:0 روی فلکس با متن طولانی
- [x] تست ۳۷۵ و ۱۴۴۰ همان روز
- [x] تست هر کامپوننت در هر دو تم

### روز ۵ — Hero + مدرک + شروع درآمد 🚀
- [x] وایرفریم Hero با دلیل → متن علی → کد → تایپ علی → ریویو
- [x] پیام ۵ ثانیه + CTA اصلی (تماس) + فرعی (پروژه‌ها)
- [x] حرکت امضا: کارت SERP با اسکرین‌شات واقعی + عبارت + تاریخ
- [x] نوار مدرک با اعداد قابل اثبات
- [x] تست ۵ ثانیه روی ۳ نفر
- [x] از امروز: روزی ۳ پروپوزال در پونیشا/کارلنسر

### روز ۶ — Projects و Case Study
- [x] ProjectCard: نتیجه برجسته‌تر از تصویر
- [x] ترتیب: PowerFit → تاک سرویس → فولاد سرویس
- [x] /projects/[slug] با await params + generateMetadata
- [x] ساختار STAR
- [x] باکس دمو سه نقش در صفحه PowerFit
- [x] ProofShot: اسکرین‌شات SERP تاریخ‌دار
- [x] پروژه ۴: ABNextDev — سایت شخصی با بودجه عملکرد (در /projects و README، نه Hero)
- [x] لینک مستقیم هر case study برای پروپوزال

### روز ۷ — فروش + کلید تم
- [x] Services (۳ پکیج) / Process (۴ مرحله)
- [x] About: مهارت با شاهد، بدون نوار درصدی + «روش کار من»
- [x] Testimonials: دو جمله واقعی
- [x] FAQ: زمان، قیمت، سورس‌کد، پشتیبانی، هاست
- [x] Contact: تلفن + تلگرام + واتس‌اپ، ایمیل در فوتر
- [x] کلید دارک/لایت + ذخیره انتخاب کاربر (بدون فلش)
- [x] تست کنتراست در هر دو تم

### روز ۸ — ممیزی و سئو
- [x] metadata + OG image + JSON-LD Person
- [x] sitemap.ts + robots.ts
- [x] Lighthouse ≥ ۹۵ موبایل در چهار شاخص + ثبت اعداد
- [x] پیمایش کامل با کیبورد + focus نمایان
- [x] کنتراست همه متن‌ها در هر دو تم + alt همه تصاویر
- [x] تست ۳۷۵ / ۷۶۸ / ۱۴۴۰ + Chrome/Firefox/Safari
- [x] صفر لینک خراب
- [x] Search Console + ثبت sitemap

### روز ۹ — بسته‌بندی
- [ ] README با تصمیمات فنی + اعداد Lighthouse
- [ ] GitHub Profile README + Pin سه ریپو
- [ ] قالب پروپوزال (۳ نسخه)
- [ ] بسته معرفی: سایت + دمو + GitHub
- [ ] آپدیت نهایی PROGRESS.md

## ۵. مشکلات باز
- [ ] مدرک رتبه گوگل (۵ عبارت)
- [ ] دسترسی Search Console دو مشتری
- [ ] اجازه نمایش + رضایت‌نامه
- [ ] باگ گالری fooladservice
- [ ] قبول شدن .ir روی Vercel (نقشه B: لیارا)
- [ ] دسترسی بدون VPN به سایت و دمو
- [ ] مسیر آپلود باشگاه: دیسک یا Supabase Storage؟