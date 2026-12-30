// app/contact/page.tsx

import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionTitle } from "@/components/ui/SectionTitle";

export const metadata = {
  title: "تماس — ABNextDev",
  description: "تماس با علی باقری — تلفن، واتس‌ اپ، تلگرام و ایمیل.",
};

const faqs = [
  { q: "چقدر طول می‌ کشد؟", a: "لندینگ ۵–۷ روز کاری، سایت تجاری ۱۰–۱۴ روز کاری، سیستم مدیریتی ۳–۴ هفته." },
  { q: "قیمت چطور محاسبه می‌شود؟", a: "بر اساس دامنه کار و پیچیدگی. قیمت قبل از شروع توافق می‌شود." },
  { q: "سورس‌ کد را تحویل می‌دهید؟", a: "بله. کد کامل روی GitHub شما قرار می‌گیرد و مالکیت آن با شماست." },
  { q: "پشتیبانی بعد از تحویل دارید؟", a: "بله. یک ماه پشتیبانی رایگان برای رفع اشکال، و پشتیبانی ماهانه اختیاری." },
  { q: "هاست و دامنه با کیست؟", a: "دامنه و هاست به نام شما ثبت می‌شود. من فقط دسترسی فنی را مدیریت می‌کنم." },
];

export default function ContactPage() {
  return (
    <Section>
      <Container>
        <SectionTitle>تماس</SectionTitle>
        <p className="mt-2 max-w-[60ch] text-muted">
          برای شروع پروژه یا هر سوالی، از راه‌ های زیر تماس بگیرید.
        </p>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* <a href="tel:09130004240" className="rounded-lg border border-border bg-surface p-4 transition-colors hover:border-accent">
            <p className="text-sm text-muted">تلفن</p>
            <p className="mt-1 text-base font-medium text-text" dir="ltr">09130004240</p>
          </a> */}
          <a href="https://t.me/ABNextDev2" target="_blank" rel="noopener noreferrer" className="rounded-lg border border-border bg-surface p-4 transition-colors hover:border-accent">
            <p className="text-sm text-muted">تلگرام</p>
            <p className="mt-1 text-base font-medium text-text" dir="ltr">@ABNextDev2</p>
          </a>
          {/* <a href="https://wa.me/989130004240" target="_blank" rel="noopener noreferrer" className="rounded-lg border border-border bg-surface p-4 transition-colors hover:border-accent">
            <p className="text-sm text-muted">واتس‌اپ</p>
            <p className="mt-1 text-base font-medium text-text" dir="ltr">09130004240</p>
          </a> */}
          <a href="mailto:abnextdev@gmail.com" target="_blank" rel="noopener noreferrer" className="rounded-lg border border-border bg-surface p-4 transition-colors hover:border-accent">
            <p className="text-sm text-muted">ایمیل</p>            
            <p className="mt-1 text-base font-medium text-text" dir="ltr">abnextdev@gmail.com</p>            
          </a>
        </div>
        
        <div className="mt-12">
          <SectionTitle>سوالات متداول</SectionTitle>
          <div className="mt-4 space-y-3">
            {faqs.map((faq) => (
              <details key={faq.q} className="rounded-lg border border-border bg-surface p-4">
                <summary className="cursor-pointer text-sm font-bold text-text">{faq.q}</summary>
                <p className="mt-2 max-w-[60ch] text-sm text-muted">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}