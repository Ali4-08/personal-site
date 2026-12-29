// components/home/Hero.tsx

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "../ui/Section";
import { ProofCard } from "./ProofCard";

const stats = [
  { value: "۳", label: "پروژه تحویل‌ شده" },
  { value: "۲", label: "رتبه صفحه اول گوگل" },
  { value: "۱", label: "سیستم مدیریتی" },
];

export function Hero() {
  return (
    <Section id="hero" className="border-b border-border mt-16">
      <Container>
        <div className="grid items-center gap-10 md:grid-cols-2">
         
          {/* متن */}
          <div className="min-w-0 text-center md:text-right">
            <h1 className="text-2xl font-bold leading-tight text-text md:text-3xl">
              طراحی و توسعه‌ی سیستم‌های وب؛ از وب‌ سایت کسب‌ و کار تا پنل مدیریت
            </h1>
            <p className="mt-4 text-base text-muted md:text-lg">
              توسعه‌ دهنده فرانت‌ اند و فول‌ استک — سه پروژه، دو پروژه در صفحه
              اول گوگل
            </p>

            {/* دکمه ها */}
            <div className="mt-8 flex flex-wrap gap-3 justify-center md:justify-start">
              <Button href="/contact">تماس جهت مشاوره</Button>

              <Button variant="secondary" href="/projects">
                مشاهده پروژه‌ها
              </Button>
            </div>
          </div>

          {/* مدرک */}
          <ProofCard />
        </div>

        {/* نوار مدرک */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-6 border-t border-border pt-8 md:gap-12">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-xl font-bold text-accent md:text-2xl">
                {stat.value}
              </div>
              <div className="text-sm text-muted">{stat.label}</div>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
