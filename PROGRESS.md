```markdown
# PROGRESS.md — وب‌سایت شخصی ABNextDev

> این فایل حافظه زنده پروژه است. هر روز بعد از اتمام کار به‌روزرسانی شود.
> نقشه راه ۹ روزه در `ROADMAP.md` است. این فایل فقط وضعیت، تصمیمات و یادداشت‌ها را نگه می‌دارد.
> کد کامل در GitHub است.

---

## ۰. هویت برند

| مورد      | مقدار                |
| --------- | -------------------- |
| نام برند  | ABNextDev            |
| نام واقعی | علی باقری            |
| دامنه     | abnextdev.ir         |
| ایمیل     | abnextdev@gmail.com  |
| تلفن      | 09130004240          |
| تلگرام    | @ABNextDev2          |
| واتس‌اپ   | 09130004240          |
| GitHub    | [روز ۲ ساخته می‌شود] |
| رنگ برند  | #1e3a5f              |
| فونت      | Vazirmatn + Inter    |

---

## ۱. اطلاعات پروژه

| مورد        | مقدار                                                  |
| ----------- | ------------------------------------------------------ |
| نام پروژه   | personal-site                                          |
| پشته فناوری | Next.js (App Router) + Tailwind v4 + TypeScript strict |
| مخزن GitHub | https://github.com/Ali4-08/personal-site               |
| لینک Vercel | https://personal-site-gamma-gray-33.vercel.app/        |
| دامنه نهایی | abnextdev.ir — بعد از روز ۹                            |
| رنگ تاکیدی  | #1e3a5f                                                |
| فونت        | Vazirmatn + Inter                                      |
| تاریخ شروع  | [تاریخ امروز]                                          |

---

## ۲. ساختار پوشه‌ها
```

app/
fonts/ # Vazirmatn, Inter
layout.tsx # چیدمان کلی (Header, Footer)
page.tsx # صفحه اصلی
projects/
    page.tsx
    [slug]/page.tsx
about/page.tsx # درباره من
contact/page.tsx # تماس
services/page.tsx # خدمات (۳ پکیج)
components/
projects/
    ProjectCard.tsx
    ProofShot.tsx
home/
    Hero.tsx
    ProofCard.tsx
ui/
    Container.tsx
    Section.tsx
    SectionTitle.tsx
    Button.tsx
    Card.tsx
    Badge.tsx
layout/
    Header.tsx
    Footer.tsx
    ThemeToggle.tsx
projects/
    ProjectCard.tsx
    ProofShot.tsx
content/
content.md # همه متن‌ها (قبل از کد نوشته شده)
projects.ts # داده type-safe پروژه‌ها
lib/
types.ts # type Project
public/
images/ # اسکرین‌شات پروژه‌ها

```

> هر بار پوشه یا فایل جدیدی اضافه شد، این بخش را به‌روزرسانی کنید.

---

## ۳. وضعیت روزها

| روز | عنوان | وضعیت | خروجی | یادداشت |
|-----|-------|-------|-------|---------|
| ۱ | محتوا و مدرک (بدون کد) | 🔄 | content.md | در حال انجام |
| ۲ | پایه، آنلاین (بدون دامنه) | ✅ | GitHub + Vercel | Header با lucide-react، فونت local |
| ۳ | سیستم طراحی و زیرساخت تم | ✅ | globals.css + ThemeProvider + ThemeToggle + types + projects | تم روشن/تاریک با next-themes، داده type-safe |
| ۴ | کامپوننت‌های پایه | ✅ | Container, Section, SectionTitle, Button, Card, Badge | max-w-7xl، تست دو تم |
| ۵ | Hero + مدرک + شروع درآمد | 🔄 | Hero + ProofCard (بلوک داده متنی) | تست ۵ ثانیه و پروپوزال باقی |
| ۶ | Projects و Case Study | ✅ | ProjectCard, ProofShot, /projects, /projects/[slug], صفحه اصلی با پروژه‌های منتخب | تست شد |پروژه‌های منتخب | تست شد |
| ۷ | فروش + کلید تم | ⏳ | — | — |
| ۸ | ممیزی و سئو | ⏳ | — | — |
| ۹ | بسته‌بندی | ⏳ | — | — |

**راهنمای وضعیت:** ⏳ در انتظار | 🔄 در حال انجام | ✅ انجام شد | ⚠️ مشکل دارد

---

## ۴. تصمیمات فنی (مهم!)

> هر تصمیم مهم را اینجا ثبت کنید تا در صورت قطع مکالمه، بدون تکرار بحث ادامه دهیم.

| تاریخ | تصمیم | دلیل |
|-------|-------|------|
| [1405/10/04] | نام پروژه: `personal-site` | ساده، واضح، حرفه‌ای |
| [1405/10/04] | نام برند: `ABNextDev` | برند شخصی، تمایز، قابل جستجو |
| [1405/10/04] | نمایش برند: Header + Footer + About + README پروژه‌ها | یکپارچگی برند |
| [1405/10/04] | نام واقعی در About و رزومه | اعتماد کارفرمای ایرانی |
| [1405/10/04] | رنگ تاکیدی: `#1e3a5f` (آبی تیره) | حرفه‌ای، کنتراست کافی، رنگ اعتماد |
| [1405/10/04] | پس‌زمینه: `#fafafa`، متن: `#111827` | روشن، خوانا |
| [1405/10/04] | استایل: مینیمالیسم + یک حرکت امضا | تمرکز بر محتوا، نه جلوه |
| [1405/10/04] | فونت: Vazirmatn (فارسی) + Inter (انگلیسی) | خوانایی، مدرن |
| [1405/10/04] | کامپوننت‌های پایه: ساخت اختصاصی (Button, Card, Section, Container, Badge) | پروژه کوچک، کنترل کامل رنگ، یادگیری |
| [1405/10/04] | shadcn/ui: استفاده نمی‌شود (مگر برای Dialog/Dropdown در صورت نیاز) | وابستگی اضافه، override رنگ |
| [1405/10/04] | Tailwind v4: بدون tailwind.config.js، توکن‌ها در global.css با @theme | نسخه v4 |
| [1405/10/04] | جمله Hero: «از وب‌سایت کسب‌وکار تا پنل مدیریت؛ طراحی و توسعه‌ی سیستم‌های وب.» + زیرعنوان «توسعه‌دهنده فرانت‌اند و فول‌استک — سه پروژه، هر سه در صفحه اول گوگل.» | دامنه کار + هویت + مدرک |
| [1405/10/04] | پشته فناوری (React, Next.js, PostgreSQL) از Hero حذف شد | در موبایل طولانی می‌شد؛ در About و صفحه پروژه‌ها هست |
| [1405/10/04] | PowerFit به‌عنوان «محصول آماده» معرفی می‌شود، نه «پروژه بدون مشتری» | صادقانه + دموی کامل آنلاین |
| [1405/10/04] | پروژه ۴: ABNextDev — سایت شخصی با بودجه عملکرد | در /projects و README، نه در Hero |
| [1405/10/04] | صفحه اول فقط Hero + ۳ پروژه + تماس | بقیه (Services, FAQ, Testimonials) در صفحات جدا |
| [1405/10/04] | «روش کار من» به About اضافه شود | تمایز از ۹۰٪ رقبا |
| [1405/10/04] | دارک مود: در روز ۷ با کلید UI و ذخیره انتخاب کاربر (بدون فلش) | تصمیم معماری از روز ۳، UI در روز ۷ |
| [1405/10/05] | آیکون‌ها: lucide-react | سبک، tree-shakeable، هماهنگ با Tailwind |
| [1405/10/05] | فونت‌ها در app/fonts/ (کنار layout.tsx) | next/font/local مسیر را نسبت به layout می‌خواند |
| [1405/10/05] | استقرار روی Vercel subdomain، دامنه .ir بعد از روز ۹ | تمرکز روی ساخت |
| [1405/10/05] | تم: next-themes با attribute="class" و defaultTheme="system" | بدون اسکریپت دستی، بدون فلش |
| [1405/10/05] | مقیاس فاصله/فونت: پیش‌فرض Tailwind (بدون بازنویسی) | سازگاری با اکوسیستم، سادگی |
| [1405/10/05] | توکن‌های رنگ معنایی در @theme + بازنویسی در .dark | تغییر تم خودکار بدون dark: prefix |
| [1405/10/05] | داده پروژه‌ها: content/projects.ts با type Project | type-safe، بدون any |
| [1405/10/05] | proofImage: یک تصویر SERP برای هر پروژه | فعلاً کافی؛ در صورت نیاز به proofImages گسترش |
| [1405/10/06] | Container: max-w-7xl (۱۲۸۰px) + px-4 md:px-6 lg:px-8 | فضای بیشتر در دسکتاپ |
| [1405/10/06] | Header/Footer هم به max-w-7xl تغییر کردند | هماهنگی با Container |
| [1405/10/06] | Section: تگ <section> (نه <div>) | معنایی + SEO + دسترس‌پذیری |
| [1405/10/06] | Button: children (نه label prop) | استاندارد React، انعطاف‌پذیر برای آیکون + متن |
| [1405/10/06] | Button sm: py-1.5 (نه py-1.6) | Tailwind کلاس py-1.6 ندارد |
| [1405/10/06] | Button: prop `href` اختیاری → رندر Link به جای button | جلوگیری از HTML نامعتبر `<button><a>`, بدون asChild |
| [1405/10/06] | Button: type="button" پیش‌فرض | جلوگیری از submit ناخواسته در فرم‌ها |
| [1405/10/07] | حرکت امضا: بلوک داده متنی (نه اسکرین‌شات SERP) | خوانا در موبایل، بدون مشکل کش تصویر |
| [1405/10/07] | ProofCard: دو مقدار (تاک رتبه ۲ + فولاد رتبه ۱) در یک کارت | پر کردن فضای خالی دسکتاپ، موبایل زیر هم |
| [1405/10/07] | اسکرین‌شات SERP به روز ۶ (صفحه پروژه) منتقل شد | «مدرک» در فضای کافی، نه در Hero |
| [1405/10/07] | `max-width: 60ch` از `p` سراسری حذف شد | `<p>`های کوتاه نیاز به `mx-auto` نداشته باشند؛ پاراگراف‌های متن با `max-w-[60ch]` |
| [1405/10/07] | `Button`: prop `href` اختیاری → رندر `Link` | جلوگیری از HTML نامعتبر `<button><a>` |
| [1405/10/07] | `Button`: `type="button"` پیش‌فرض | جلوگیری از submit ناخواسته در فرم‌ها |
| [1405/10/07] | نوار مدرک Hero: ۳ پروژه تحویل‌شده، ۲ رتبه صفحه اول، ۱ سیستم مدیریتی | اعداد قابل اثبات |
| [1405/10/07] | ABNextDev پروژه چهارم — در `/projects` با `featured: false`، نه در Hero | جلوگیری از خودارجاعی |
| [1405/10/08] | ProjectCard: نتیجه با text-accent برجسته‌تر از تصویر | طبق چک‌لیست — نتیجه مهم‌تر از تصویر |
| [1405/10/08] | /projects/[slug]: params به صورت Promise + await (Next.js 15) | الزام Next.js 15+ |
| [1405/10/08] | generateMetadata پویا برای هر پروژه | SEO — title و description اختصاصی |
| [1405/10/08] | ProofShot: figure + figcaption + aspect-video + object-cover object-top | معنایی + برش از بالا |
| [1405/10/08] | باکس سه نقش PowerFit: سه دکمه جدا به دموی زنده | کارفرما هر نقش را تست کند |
| [1405/10/08] | صفحه اصلی: Hero + پروژه‌های منتخب (featured: true) | ABNextDev در صفحه اصلی نیست |
| [1405/10/08] | /projects: grid md:grid-cols-2 lg:grid-cols-3 | موبایل تک‌ستونه، دسکتاپ سه‌ستونه |
| [1405/10/08] | ProjectCard: نتیجه با text-accent برجسته‌تر از تصویر | طبق چک‌لیست — نتیجه مهم‌تر از تصویر |
| [1405/10/08] | /projects/[slug]: params به صورت Promise + await (Next.js 15) | الزام Next.js 15+ |
| [1405/10/08] | generateMetadata پویا برای هر پروژه | SEO — title و description اختصاصی |
| [1405/10/08] | ProofShot: figure + figcaption + aspect-video + object-cover object-top | معنایی + برش از بالا |
| [1405/10/08] | باکس سه نقش PowerFit: سه دکمه جدا به دموی زنده | کارفرما هر نقش را تست کند |
| [1405/10/08] | صفحه اصلی: Hero + پروژه‌های منتخب (featured: true) | ABNextDev در صفحه اصلی نیست |
| [1405/10/08] | /projects: grid md:grid-cols-2 lg:grid-cols-3 | موبایل تک‌ستونه، دسکتاپ سه‌ستونه |
| [1405/10/08] | Header موبایل: منوی کشویی با max-h + transition (بدون کتابخانه انیمیشن) | طبق بودجه عملکرد — صفر کتابخانه انیمیشن |
| [1405/10/08] | Header موبایل: overlay با bg-black/50 + z-40 + بستن با کلیک | کاربر نتواند روی پس‌زمینه کلیک کند |
| [1405/10/08] | Header موبایل: قفل اسکرول بدنه با useEffect (overflow: hidden) | جلوگیری از اسکرول پس‌زمینه |
| [1405/10/08] | Header: bg-bg/85 + backdrop-blur-sm (fixed) | افکت شیشه‌ای، محتوا زیر هدر نرود (pt-16 روی main) |
| [1405/10/09] | پروژه ABNextDev: result با اعداد واقعی (LCP 0.8s، JS 70.6KB، Lighthouse ≥ 95)، demoUrl = abnextdev.ir، proofImage = اسکرین‌شات Lighthouse | «مدرک» واقعی برای بودجه عملکرد |

---

## ۵. مشکلات باز

- [ ] مدرک رتبه گوگل (۵ عبارت: تعمیر یخچال/پکیج/لباسشویی/کولر آبی/جاروبرقی در فولادشهر)
- [ ] دسترسی Search Console دو مشتری
- [ ] اجازه نمایش + رضایت‌نامه دو مشتری
- [ ] باگ گالری fooladservice
- [ ] قبول شدن .ir روی Vercel (نقشه B: لیارا)
- [ ] دسترسی بدون VPN به سایت و دمو
- [ ] مسیر آپلود باشگاه: دیسک یا Supabase Storage؟

---

## ۶. یادداشت‌های روزانه

### روز ۲ — [1405/10/05]
- چه کردم: create-next-app، Layout + Header + Footer با lucide-react، فونت local، GitHub + Vercel
- خروجی: https://personal-site-gamma-gray-33.vercel.app/
- مشکل: مسیر فونت اصلاح شد (app/fonts/ کنار layout.tsx)

> هر روز یک بخش کوتاه اضافه کنید. اگر روزی مشکلی پیش آمد، اینجا بنویسید تا فردا سریع سراغش برویم.

### روز ۳ — [1405/10/05]
- چه کردم: globals.css با توکن‌های معنایی + @custom-variant dark. ThemeProvider و ThemeToggle با next-themes. lib/types.ts و content/projects.ts.
- خروجی: تم روشن/تاریک کار می‌کند، داده پروژه‌ها type-safe
- مشکل: —

### روز ۴ — [1405/10/06]
- چه کردم: Container (max-w-7xl)، Section، SectionTitle، Button (3 variant, 3 size, children)، Card، Badge. تست ۳۷۵/۱۴۴۰ و دو تم.
- خروجی: components/ui/
- مشکل: py-1.6 در Button اصلاح شد به py-1.5. Section از div به section تغییر کرد.

### روز ۵ — [1405/10/07]
- چه کردم: Hero با ProofCard (بلوک داده متنی، دو مقدار)، نوار مدرک، CTA با Button href
- خروجی: Hero کامل در صفحه اصلی
- مشکل: تست ۵ ثانیه روی ۳ نفر و شروع پروپوزال‌ها باقی مانده

### روز ۶ — [1405/10/08]
- چه کردم: ProjectCard، ProofShot، صفحه /projects، صفحه /projects/[slug] با STAR، باکس سه نقش PowerFit، صفحه اصلی با پروژه‌های منتخب
- خروجی: همه صفحات پروژه + صفحه اصلی کامل
- مشکل: —

### روز ۶ — [1405/10/08]
- چه کردم: ProjectCard، ProofShot، صفحه /projects، صفحه /projects/[slug] با STAR، باکس سه نقش PowerFit، صفحه اصلی با پروژه‌های منتخب. هدر موبایل با منوی کشویی، overlay و قفل اسکرول.
- خروجی: همه صفحات پروژه + صفحه اصلی کامل + هدر موبایل کامل
- مشکل: —

### روز ۸ (ادامه) — [1405/10/09]
- پروژه ABNextDev: result با LCP 0.8s و JS 70.6KB، demoUrl به abnextdev.ir، proofImage اضافه شد

---

## ۷. چک‌لیست نهایی (روز ۹)

- [ ] LCP < 1.5s | CLS < 0.05 | INP < 200ms | JS < 100KB
- [ ] Lighthouse موبایل ≥ 95 در هر چهار شاخص
- [ ] واکنش‌گرایی در ۳۷۵ / ۷۶۸ / ۱۴۴۰ تست شده
- [ ] ۴ پروژه (PowerFit، تاک، فولاد، ABNextDev) با Demo + کد + توضیح مسئله
- [ ] درباره من: مهارت با شواهد + روش کار من
- [ ] تماس: تلفن + تلگرام + واتس‌اپ، ایمیل در فوتر
- [ ] بدون لینک خراب
- [ ] حرکت امضا: کارت SERP با اسکرین‌شات واقعی + تاریخ
- [ ] تم روشن/تاریک با data-theme + بدون فلش
- [ ] README با تصمیمات فنی + اعداد Lighthouse
```

---
