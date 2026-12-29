// components/projects/ProjectCard.tsx

import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import type { Project } from "@/lib/types";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group block overflow-hidden rounded-lg border border-border bg-surface transition-colors hover:border-accent"
    >
      {project.heroImage && (
        <div className="relative aspect-2/1 overflow-hidden border-b border-border">
          <Image
            src={project.heroImage}
            alt={`اسکرین‌ شات سایت ${project.title}`}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-top transition-transform duration-300 group-hover:scale-105"
            loading="eager"
          />
        </div>
      )}

      <div className="p-5">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-base font-bold text-text">{project.title}</h3>
          <Badge>{project.roleLabel}</Badge>
        </div>
        <p className="mt-2 text-sm text-muted">{project.subtitle}</p>
        <p className="mt-3 text-sm font-medium text-accent">{project.result}</p>
      </div>
    </Link>
  );
}