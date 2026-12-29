// components/ui/Badge.tsx

import { cn } from "cn";

export function Badge({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <span className={cn("inline-flex items-center shrink-0 rounded-full bg-accent/10 px-2.5 py-0.5 text-xs font-medium text-accent", className)}>
      {children}
    </span>
  );
}