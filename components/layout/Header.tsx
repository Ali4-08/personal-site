// components/layout/Header.tsx

import {
  House,
  FolderCode,
  Layers,
  UserRound,
  Mail,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { ThemeToggle } from "./ThemeToggle";

type LinkItem = {
  href: string;
  label: string;
  icon: LucideIcon;
};

const links: LinkItem[] = [
  { href: "/", label: "خانه", icon: House },
  { href: "/projects", label: "پروژه‌ها", icon: FolderCode },
  { href: "/services", label: "خدمات", icon: Layers },
  { href: "/about", label: "درباره من", icon: UserRound },
  { href: "/contact", label: "تماس", icon: Mail },
];

export function Header() {
  return (
    <header className="border-b border-border bg-background/85 backdrop-blur-sm fixed top-0 inset-x-0 z-50">
      
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
        <Link href="/" className="text-lg font-bold text-accent">
          ABNextDev
        </Link>
        <nav className="hidden gap-6 md:flex">
          {links.map((link) => {
            const Icon = link.icon;

            return (
              <Link
                key={link.href}
                href={link.href}
                className="flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent"
              >
                <Icon className="size-4" strokeWidth={2} />
                {link.label}
              </Link>
            );
          })}
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}
