// app/projects/[slug]/page.tsx
export const instant = false;


import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Badge } from "@/components/ui/Badge";
import { ProofShot } from "@/components/projects/ProofShot";
import { projects } from "@/content/projects";
import { Button } from "@/components/ui/Button";
import { ArrowRight } from "lucide-react";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) return { title: "پروژه یافت نشد — ABNextDev" };

  return {
    title: `${project.title} — ABNextDev`,
    description: project.result,
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) notFound();

  return (
    <Section className="mt-16">
      <Container>
        <Button href="/projects" className="group text-sm">
            <ArrowRight className="size-5 group-hover:translate-x-1 transition-all duration-300" />
          بازگشت به پروژه‌ها
        </Button>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <h1 className="text-2xl font-bold text-text md:text-3xl">
            {project.title}
          </h1>
          <Badge>{project.roleLabel}</Badge>
        </div>
        <p className="mt-2 text-muted">{project.subtitle}</p>

        {/* STAR */}
        <div className="mt-8 space-y-6">
          <div>
            <h2 className="text-lg font-bold text-text">مسئله</h2>
            <p className="mt-2 max-w-[60ch] text-muted">{project.problem}</p>
          </div>
          <div>
            <h2 className="text-lg font-bold text-text">تصمیم</h2>
            <p className="mt-2 max-w-[60ch] text-muted">{project.decision}</p>
          </div>
          <div>
            <h2 className="text-lg font-bold text-text">نتیجه</h2>
            <p className="mt-2 max-w-[60ch] font-medium text-accent">
              {project.result}
            </p>
          </div>
        </div>

        {/* PowerFit */}
        {project.slug === "powerfit" && (
          <div className="mt-8 rounded-lg border border-border bg-surface p-5">
            <h2 className="text-lg font-bold text-text">دموی سه نقش</h2>
            <p className="mt-2 max-w-[60ch] text-muted">
              این سیستم سه نقش دارد: مدیر، مربی و ورزشکار. هر نقش دسترسی جداگانه
              دارد.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-md bg-accent px-4 py-2 text-base font-medium text-white transition-colors hover:bg-accent-hover"
              >
                ورود به عنوان مدیر
              </a>
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-md border border-border bg-bg px-4 py-2 text-base font-medium text-text transition-colors hover:bg-border"
              >
                ورود به عنوان مربی
              </a>
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-md border border-border bg-bg px-4 py-2 text-base font-medium text-text transition-colors hover:bg-border"
              >
                ورود به عنوان ورزشکار
              </a>
            </div>
          </div>
        )}

        {/* پشته فناوری */}
        <div className="mt-8">
          <h2 className="text-lg font-bold text-text">پشته فناوری</h2>
          <div className="mt-2 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-md bg-surface px-2 py-1 text-xs text-muted"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* ProofShot */}
        {project.proofImage && (
          <div className="mt-8">
            <h2 className="text-lg font-bold text-text">مدرک</h2>
            <div className="mt-2">
              <ProofShot
                src={project.proofImage}
                alt={`اسکرین‌ شات SERP برای ${project.title}`}
              />
            </div>
          </div>
        )}

        {/* لینک‌ها */}
        <div className="mt-8 flex flex-wrap gap-3">
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-md bg-accent px-4 py-2 text-base font-medium text-white transition-colors hover:bg-accent-hover"
            >
              مشاهده زنده
            </a>
          )}
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-md border border-border bg-surface px-4 py-2 text-base font-medium text-text transition-colors hover:bg-border"
            >
              کد در GitHub
            </a>
          )}
        </div>
      </Container>
    </Section>
  );
}
