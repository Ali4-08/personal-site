// app/projects/page.tsx

import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "پروژه‌ها — ABNextDev",
  description:
    "نمونه‌کارهای ABNextDev: سیستم مدیریت باشگاه، سایت‌های تجاری با رتبه صفحه اول گوگل، و سایت شخصی.",
};

export default function ProjectsPage() {
  const sorted = [...projects].sort((a, b) => a.order - b.order);

  return (
    <Section id="projects" className="mt-16">
      <Container>
        <SectionTitle>پروژه‌ها</SectionTitle>
        <p className="mt-3 max-w-[60ch] text-muted">
          سه پروژه تحویل‌ شده و یک پروژه شخصی — هر کدام با دموی زنده و توضیح
          تصمیمات فنی.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {sorted.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </Container>
    </Section>
  );
}