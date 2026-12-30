import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ThemeProvider } from "@/components/layout/ThemeProvider";

const vazirmatn = localFont({
  src: [
    { path: "./fonts/Vazirmatn-Regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/Vazirmatn-Medium.woff2", weight: "500", style: "normal" },
    { path: "./fonts/Vazirmatn-Bold.woff2", weight: "700", style: "normal" },
  ],
  display: "swap",
  variable: "--font-vazirmatn",
});

const inter = localFont({
  src: [
    { path: "./fonts/Inter-Regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/Inter-Bold.woff2", weight: "700", style: "normal" },
  ],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://abnextdev.ir"),
  title: {
    default: "ABNextDev — توسعه‌ دهنده فرانت‌ اند و فول‌ استک",
    template: "%s — ABNextDev",
  },
  description:
    "از وب‌ سایت کسب و کار تا پنل مدیریت؛ طراحی و توسعه‌ ی سیستم‌ های وب. سه پروژه تحویل‌ شده، دو سایت در صفحه اول گوگل.",
  openGraph: {
    type: "website",
    locale: "fa_IR",
    url: "https://abnextdev.ir",
    siteName: "ABNextDev",
    title: "ABNextDev — توسعه‌ دهنده فرانت‌ اند و فول‌ استک",
    description:
      "از وب‌ سایت کسب‌ و کار تا پنل مدیریت؛ طراحی و توسعه‌ ی سیستم‌ های وب.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "ABNextDev — توسعه‌ دهنده فرانت‌ اند و فول‌ استک",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ABNextDev — توسعه‌ دهنده فرانت‌ اند و فول‌ استک",
    description:
      "از وب‌ سایت کسب‌ و کار تا پنل مدیریت؛ طراحی و توسعه‌ ی سیستم‌ های وب.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fa"
      dir="rtl"
      className={`${vazirmatn.variable} ${inter.variable} h-full antialiased`}
      suppressHydrationWarning
      data-scroll-behavior="smooth"
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider>
          
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "Person",
                name: "علی باقری",
                alternateName: "ABNextDev",
                url: "https://abnextdev.ir",
                email: "abnextdev@gmail.com",
                telephone: "+989130004240",
                jobTitle: "توسعه‌ دهنده فرانت‌ اند و فول‌ استک",
                knowsAbout: ["React", "Next.js", "PostgreSQL", "Tailwind CSS"],
                sameAs: [
                  "https://github.com/Ali4-08",
                  "https://t.me/ABNextDev2",
                ],
              }),
            }}
          />

          <Header />
          <main className="flex-1 pt-16">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
