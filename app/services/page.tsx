// app/services/page.tsx

import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Card } from "@/components/ui/Card";
import Link from "next/link";

const services = [
  {
    title: "سایت معرفی (لندینگ)",
    description: "طراحی و ساخت صفحه فرود سریع و موبایل‌اول برای کسب‌ و کارهایی که می‌ خواهند در گوگل دیده شوند.",
    items: [
      "طراحی اختصاصی، بدون قالب آماده",
      "سئوی فنی پایه (متادیتا، sitemap، سرعت)",
      "فرم تماس + واتس‌اپ + تلگرام و...",
      "تحویل با README و آموزش استفاده",
    ],
  },
  {
    title: "سایت تجاری",
    description: "ساخت وب‌ سایت چند صفحه‌ای با ساختار سئو برای کسب‌ و کارهایی که به محتوای تخصصی نیاز دارند.",
    items: [
      "تا ۱۰ صفحه، ساختار سئو",
      "وبلاگ یا بخش مقالات",
      "اتصال به Search Console + گزارش رتبه",
      "تحویل با README و آموزش مدیریت محتوا",
    ],
  },
  {
    title: "سیستم مدیریتی (وب‌ اپلیکیشن)",
    description: "طراحی و توسعه سیستم‌ های وب با نقش‌ های کاربری برای کسب‌ و کارهایی که فرآیند داخلی دارند.",
    items: [
      "پنل مدیریت + نقش‌ های کاربری",
      "پایگاه داده + احراز هویت",
      "دموی کامل قبل از تحویل",
      "تحویل با README و مستندات فنی",
    ],
  },
];

const steps = [
  { title: "۱. تعریف مسئله", desc: "نیاز کسب‌ و کار را می‌شنویم و مسئله را دقیق تعریف می‌کنیم." },
  { title: "۲. طراحی و توافق", desc: "ساختار صفحات، تصمیمات فنی و زمان‌ بندی را توافق می‌کنیم." },
  { title: "۳. توسعه", desc: "کد را با استانداردهای سرعت، سئو و دسترس‌ پذیری می‌ نویسیم." },
  { title: "۴. تحویل و آموزش", desc: "دموی زنده، README کامل و آموزش مدیریت محتوا." },
];

export const metadata = {
  title: "خدمات — ABNextDev",
  description: "طراحی و ساخت سایت معرفی، سایت تجاری و سیستم مدیریتی — با تمرکز بر سئو و سرعت.",
};

export default function ServicesPage() {
  return (
    <Section>
      <Container>
        <SectionTitle>خدمات</SectionTitle>
        <p className="mt-2 max-w-[60ch] text-muted">
          چه کاری می‌ توانم برای کسب‌ و کار شما انجام دهم.
        </p>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {services.map((service) => (
            <Card key={service.title} className="flex flex-col">
              <h3 className="text-lg font-bold text-text">{service.title}</h3>
              <p className="mt-2 text-sm text-muted">{service.description}</p>
              <ul className="mt-4 flex-1 space-y-2">
                {service.items.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-text">
                    <span className="mt-1 text-accent">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>

        <div className="mt-12">
  <SectionTitle>روش کار</SectionTitle>
  <div className="mt-6 grid gap-4 md:grid-cols-4">
    {steps.map((step) => (
      <div key={step.title} className="rounded-lg border border-border bg-surface p-4">
        <h3 className="text-sm font-bold text-text">{step.title}</h3>
        <p className="mt-1 text-xs text-muted">{step.desc}</p>
      </div>
    ))}
  </div>
</div>

        <div className="mt-8 text-center">
          <p className="text-muted">پروژه‌ای دارید؟</p>
          <Link
            href="/contact"
            className="mt-2 inline-flex items-center justify-center rounded-md bg-accent px-4 py-2 text-base font-medium text-white transition-colors hover:bg-accent-hover"
          >
            تماس جهت مشاوره
          </Link>
        </div>
      </Container>
    </Section>
  );
}