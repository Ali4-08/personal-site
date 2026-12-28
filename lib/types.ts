// lib/types.ts

export type ProjectRole = "product" | "client" | "personal";

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  role: ProjectRole;
  roleLabel: string;
  problem: string;
  decision: string;
  result: string;
  stack: string[];
  demoUrl?: string;
  repoUrl?: string;
  proofImage?: string;
  heroImage?: string;
  featured: boolean;
  order: number;
};