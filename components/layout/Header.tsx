// components/layout/Header.tsx
"use client";

import {
  House,
  FolderCode,
  Layers,
  UserRound,
  Mail,
  Menu,
  X,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { ThemeToggle } from "./ThemeToggle";
import { useState } from "react";

type LinkItem = {
  href: string;
  label: string;
  icon: LucideIcon;
};

const links: LinkItem[] = [
  { href: "/", label: "خانه", icon: House },
  { href: "/projects", label: "پروژه‌ ها", icon: FolderCode },
  { href: "/services", label: "خدمات", icon: Layers },
  { href: "/about", label: "درباره من", icon: UserRound },
  { href: "/contact", label: "تماس", icon: Mail },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* black Overlay */}
      <div
        onClick={() => setOpen(false)}
        aria-hidden="true"
        className={`fixed inset-0 z-40 bg-black/50 transition-opacity duration-300 md:hidden ${open ? "opacity-100" : "opacity-0 pointer-events-none"}`}
      />

      <header className="border-b border-border bg-background/85 backdrop-blur-sm fixed top-0 inset-x-0 z-50">
        
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
          
          {/* دکمه همبرگری — فقط موبایل */}
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-label={open ? "بستن منو" : "باز کردن منو"}
            aria-expanded={open}
            className="flex size-9 items-center justify-center rounded-md text-muted transition-colors hover:bg-border hover:text-accent md:hidden"
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>

          {/* نام برند در موبایل و دسکتاپ */}
          <Link href="/" className="text-lg font-bold text-accent">
            ABNextDev
          </Link>

          {/* لینک ها فقط در دسکتاپ */}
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

          {/* دکمه تم یا دارک مود */}
          <ThemeToggle />
        </div>

        {/* منوی موبایل */}
        <div
          className={`overflow-hidden border-border bg-background/50 transition-all duration-300 ease-in-out md:hidden ${
            open ? "max-h-96 border-t opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <nav className="flex flex-col gap-1 px-4 py-3">
            {links.map((link) => {
              const Icon = link.icon;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-3 rounded-md px-3 py-2 text-sm text-muted"
                >
                  <Icon className="size-4" strokeWidth={2} />
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </header>
    </>
  );
}
