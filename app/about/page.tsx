// app/about/page.tsx

import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionTitle } from "@/components/ui/SectionTitle";

export const metadata = {
  title: "درباره من — ABNextDev",
  description:
    "علی باقری، توسعه‌ دهنده فرانت‌ اند و فول‌استک — با مدرک رتبه صفحه اول گوگل.",
};

const skills = [
  {
    label: "فرانت‌ اند",
    text: "React، Next.js، Tailwind CSS — دو سایت تجاری با رتبه صفحه اول گوگل تحویل داده‌ام.",
  },
  {
    label: "بک‌ اند",
    text: "Next.js (API Routes و Server Actions)، PostgreSQL، JWT — سیستم مدیریت باشگاه با سه نقش مدیر، مربی و ورزشکار ساخته‌ام.",
  },
  { label: "ابزارها", text: "Git، Vercel، Cursor (توسعه با کمک AI)." },
];

const testimonials = [
  {
    name: "مدیر باشگاه",
    text: "سیستم PowerFit مدیریت برنامه‌ های ورزشکاران را ساده کرد.",
  },
  {
    name: "صاحب کسب‌ و کار تعمیرات",
    text: "سایت در گوگل دیده می‌شود و مشتری تماس می‌گیرد.",
  },
];

export default function AboutPage() {
  return (
    <Section>
      <Container>
        <SectionTitle>درباره من</SectionTitle>
        <p className="mt-4 max-w-[60ch] text-text">
          من علی باقری هستم، با نام ABNextDev کار می‌کنم. توسعه‌دهنده فرانت‌اند
          و فول‌استک — از طراحی و ساخت سایت‌های تجاری تا سیستم‌های مدیریتی با
          نقش‌های کاربری.
        </p>

        <div className="mt-8 space-y-4">
          {skills.map((skill) => (
            <div
              key={skill.label}
              className="rounded-lg border border-border bg-surface p-4"
            >
              <h3 className="text-sm font-bold text-accent">{skill.label}</h3>
              <p className="mt-1 max-w-[60ch] text-sm text-muted">
                {skill.text}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12">
          <SectionTitle>نظر مشتریان</SectionTitle>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {testimonials.map((t) => (
              <blockquote
                key={t.name}
                className="rounded-lg border border-border bg-surface p-4"
              >
                <p className="text-sm text-text">«{t.text}»</p>
                <footer className="mt-2 text-xs text-muted">— {t.name}</footer>
              </blockquote>
            ))}
          </div>
        </div>

        <div className="mt-12">
          <SectionTitle>روش کار من</SectionTitle>
          <p className="mt-4 max-w-[60ch] text-text">
            ابتدا مسئله را تعریف می‌ کنم، سپس راه‌ حل فنی را انتخاب می‌کنم. در
            توسعه از ابزارهای AI برای افزایش سرعت استفاده می‌کنم، اما معماری و
            کیفیت کد را خودم مسئولیت می‌پذیرم. هر پروژه با README کامل، لینک
            Demo آنلاین و توضیح تصمیمات فنی تحویل داده می‌شود.
          </p>
        </div>
      </Container>
    </Section>
  );
}
