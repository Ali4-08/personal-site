// app/page.tsx
// export const instant = false;


import { Hero } from "@/components/home/Hero";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { projects } from "@/content/projects";

export default function Home() {
  const featured = projects
    .filter((p) => p.featured)
    .sort((a, b) => a.order - b.order);

  return (
    <>
      <Hero />
      <Section>
        <Container>
          <SectionTitle>پروژه‌های منتخب</SectionTitle>
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featured.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}