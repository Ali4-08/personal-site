// content/projects.ts

import type { Project } from "@/lib/types";

export const projects: Project[] = [
  {
    slug: "powerfit",
    title: "PowerFit — سیستم مدیریت باشگاه",
    subtitle: "سیستم کامل با سه نقش مدیر، مربی و ورزشکار",
    role: "product",
    roleLabel: "محصول آماده",
    problem:
      "باشگاه‌ های بدنسازی برنامه‌ های تمرینی ورزشکاران را دستی (کاغذ یا واتس‌ اپ) مدیریت می‌کنند. بین مدیر، مربی و ورزشکار سردرگمی ایجاد می‌ شود و پیگیری پیشرفت ورزشکار دشوار است.",
    decision:
      "سیستم سه‌نقشی با دسترسی‌های جداگانه. پایگاه داده PostgreSQL رابطه‌ ای. احراز هویت با JWT و کنترل دسترسی بر اساس نقش.",
    result:
      "دموی کامل آنلاین با سه نقش قابل تست. محصول آماده (white-label) برای فروش به باشگاه‌ها.",
    stack: ["Next.js","Tailwindcss", "PostgreSQL", "JWT"],
    demoUrl: "https://power-fit-alpha.vercel.app",    
    heroImage: "/images/hero/hero-powerfit.webp",
    featured: true,
    order: 1,
  },
  {
    slug: "taak-service",
    title: "تاک سرویس — یخچال و پکیج",
    subtitle: "سایت تجاری با رتبه صفحه اول گوگل",
    role: "client",
    roleLabel: "پروژه مشتری",
    problem:
      "کسب‌وکار تعمیر یخچال و پکیج در فولادشهر مشتری محلی نداشت و در گوگل دیده نمی‌شد.",
    decision:
      "سایت تجاری با ساختار سئوی محلی (Local SEO): صفحات اختصاصی هر خدمت، متادیتای دقیق، سرعت بالا، داده ساختاریافته.",
    result:
      "در صفحه اول گوگل برای «تعمیر یخچال در فولادشهر» و «تعمیر پکیج در فولادشهر».",
    stack: ["Next.js", "Tailwind CSS"],
    demoUrl: "https://taakservice.com",
    proofImage: "/images/proof/serp-taak-yakhchal.webp",
    heroImage: "/images/hero/hero-taak.webp",
    featured: true,
    order: 2,
  },
  {
    slug: "foolad-service",
    title: "فولاد سرویس — لوازم خانگی",
    subtitle: "سایت تجاری با رتبه صفحه اول گوگل",
    role: "client",
    roleLabel: "پروژه مشتری",
    problem:
      "کسب‌وکار تعمیر لوازم خانگی در فولادشهر در گوگل دیده نمی‌شد و مشتری محلی جذب نمی‌کرد.",
    decision:
      "سایت تجاری با سئوی محلی، صفحات اختصاصی هر خدمت (لباسشویی، کولر آبی، جاروبرقی)، بهینه‌سازی سرعت.",
    result:
      "در صفحه اول گوگل برای «تعمیر لباسشویی در فولادشهر»، «تعمیر کولر آبی در فولادشهر» و «تعمیر جاروبرقی در فولادشهر».",
    stack: ["Next.js", "Tailwind CSS"],
    demoUrl: "https://fooladservice.com",
    proofImage: "/images/proof/serp-foolad-libas.webp",
    heroImage: "/images/hero/hero-foolad.webp",
    featured: true,
    order: 3,
  },
  {
    slug: "abnextdev",
    title: "ABNextDev — سایت شخصی",
    subtitle: "سایت شخصی با سرعت و سئوی بهینه",
    role: "personal",
    roleLabel: "پروژه شخصی",
    problem:
      "سایت شخصی باید هم رزومه باشد، هم نمونه‌ کار، هم در ۵ ثانیه اول اعتماد بسازد — بدون اینکه «بروشور» به نظر برسد.",
    decision:
  "بودجه عملکرد: LCP < 1.5s، JS < 100KB، Lighthouse ≥ 95. توکن‌ های معنایی. تم روشن/تاریک با next-themes. ساختار کامپوننت اختصاصی.",
    result:
    "Lighthouse ≥ ۹۵ در هر چهار شاخص (موبایل). LCP [0.8]s، JS [70.6]KB — با بودجه عملکرد سخت‌ گیرانه.",
    stack: ["Next.js", "Tailwind CSS", "TypeScript"],
    demoUrl: "https://abnextdev.ir",
    repoUrl: "https://github.com/Ali4-08/personal-site",
    proofImage: "/images/proof/lighthouse.webp",
    heroImage: "/images/proof/lighthouse.webp",
    featured: false,
    order: 4,
  },
];