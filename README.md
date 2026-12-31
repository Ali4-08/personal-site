```markdown
# ABNextDev — سایت شخصی

سایت شخصی و نمونه‌ کار **علی باقری** با برند **ABNextDev** ؛ توسعه‌ دهنده فرانت‌ اند و فول‌ استک.

- **سایت زنده**: https://abnextdev.ir
- **مخزن GitHub**: https://github.com/Ali4-08/personal-site
- **پشته فناوری**: Next.js (App Router) · TypeScript · Tailwind CSS v4 · next-themes · lucide-react

---

## بودجه عملکرد

| شاخص | هدف | نتیجه  |
|---|---|---|
| LCP | < 1.5s | **0.8s** |
| JS | < 100KB | **70.6KB** |
| CLS | < 0.05 | — |
| INP | < 200ms | — |
| Lighthouse Performance | ≥ 95 | **≥ 98** |
| Lighthouse Accessibility | ≥ 95 | **≥ 96** |
| Lighthouse Best Practices | ≥ 95 | **≥ 98** |
| Lighthouse SEO | ≥ 95 | **≥ 98** |

---

## ساختار پوشه‌ ها

```text
app/
  layout.tsx                 # چیدمان ریشه: RTL، زبان fa، فونت‌ ها، ThemeProvider، Header/Footer
  page.tsx                   # صفحه اصلی: Hero + پروژه‌ های منتخب + CTA پایانی
  projects/page.tsx          # لیست همه پروژه‌ ها
  projects/[slug]/page.tsx   # مطالعه موردی (ساختار STAR)
  services/page.tsx          # خدمات + روش کار
  about/page.tsx             # درباره من، مهارت با شاهد، روش کار
  contact/page.tsx           # تماس + سوالات متداول
  sitemap.ts                 # آدرس‌ های ثابت + پروژه‌ های پویا
  robots.ts                  # قوانین خزش + ارجاع به sitemap

components/
  ui/                        # Container, Section, SectionTitle, Button, Card, Badge
  layout/                    # Header, Footer, ThemeProvider, ThemeToggle
  home/                      # Hero, ProofCard
  projects/                  # ProjectCard, ProofShot

content/
  projects.ts                # داده پروژه‌ ها با type

lib/
  types.ts                   # type Project

public/
  images/proof/              # مدرک SERP / Lighthouse
  fonts/                     # Vazirmatn + Inter (local، next/font/local)
```

---

## تصمیمات فنی کلیدی

- **توکن‌ های معنایی**: رنگ‌ ها در `app/globals.css` با `@theme` تعریف شده‌ اند (`background`, `surface`, `text`, `muted`, `border`, `accent`). در کامپوننت‌ ها رنگ خام استفاده نمی‌ شود.
- **تم تاریک/روشن**: `next-themes` با `attribute="class"` و `defaultTheme="dark"`؛ `suppressHydrationWarning` روی `<html>` برای جلوگیری از هشدار mismatch؛ `disableTransitionOnChange` برای جلوگیری از فلش رنگ.
- **بلوک‌ های چیدمان**: `Section` فاصله عمودی را کنترل می‌کند؛ `Container` عرض حداکثر و padding افقی را کنترل می‌کند؛ `py` متعلق به `Section` است، نه `Container`.
- **تایپوگرافی**: Vazirmatn برای فارسی، Inter برای لاتین؛ فونت‌ های محلی با `next/font/local`؛ بدون `letter-spacing` سراسری روی فارسی؛ عرض خط پاراگراف با `max-w-60ch` در جاهای لازم محدود شده.
- **دکمه‌ ها**: `Button` prop اختیاری `href` دارد و در صورت وجود، `Link` رندر می‌ کند نه `<button>` (جلوگیری از HTML نامعتبر `<button><a>`). `type="button"` پیش‌ فرض است.
- **داده پروژه‌ ها**: `content/projects.ts` با type `Project` از `lib/types.ts`؛ بدون `any`.
- **حرکت امضا**: بلوک داده متنی (عبارت کلیدی + رتبه + صفحه + سایت) به جای اسکرین‌ شات SERP در Hero؛ اسکرین‌ شات‌ ها در `ProofShot` صفحه مطالعه موردی نگه داشته می‌ شوند.
- **هدر موبایل**: منوی کشویی با `max-h` + `transition` (بدون کتابخانه انیمیشن)، overlay با `bg-black/50`، قفل اسکرول بدنه با `useEffect`.
- **سئو**: `metadataBase`، `metadata` / `generateMetadata` هر مسیر، `sitemap.ts`، `robots.ts`، JSON-LD از نوع `Person`.

---

## پیاده‌ سازی عملکرد و سئو

- App Router با **SSG** در حد امکان؛ حداقل کامپوننت کلاینتی.
- تصاویر: `next/image` با `fill`، `aspect-ratio`، `sizes` صریح، `alt` توصیفی.
- فونت‌ ها: `next/font/local` با `display: swap`.
- `sitemap.xml` از مسیرهای ثابت + slug پروژه‌ها تولید می‌شود.
- Search Console: دامنه تأیید شد، sitemap ارسال شد، URL Inspection انجام شد.
- بدون کتابخانه انیمیشن؛ فقط transitionهای CSS و `details/summary` بومی برای FAQ.

---

## اجرای محلی

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # build تولیدی
npm start          # اجرای build تولیدی
```

---

## استقرار

- میزبانی روی **Vercel**؛ دامنه اختصاصی **abnextdev.ir** با SSL.
- CI/CD: استقرار خودکار با push به شاخه `main`.
- دامنه تولیدی به عنوان URL مرجع برای `sitemap.xml`، Open Graph و JSON-LD استفاده می‌شود.

---

## خلاصه Lighthouse

| دسته | موبایل | دسکتاپ |
|---|---|---|
| Performance | [98] | [99] |
| Accessibility | [96] | [96] |
| Best Practices | [100] | [100] |
| SEO | [100] | [100] |

---

## مدل محتوای پروژه‌ ها

هر پروژه ساختار **STAR** دارد: `problem` → `decision` → `result` → مدرک (`proofImage`، `demoUrl`، `repoUrl`).
پروژه‌های `featured: true` در صفحه اصلی نمایش داده می‌شوند؛ پروژه `abnextdev` با `featured: false` فقط در `/projects` می‌آید تا از خودارجاعی در Hero جلوگیری شود.

---

## مجوز

پروژه شخصی. تمام حقوق متعلق به علی باقری (ABNextDev) است.
```