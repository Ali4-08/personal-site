// components/ui/Section.tsx

import { cn } from "cn";
import React from "react";

type SectionProps = {
    className?: string;
    children: React.ReactNode;
    id?: string;
}

export function Section({
    children,
    className = "",
    id
}: SectionProps) {
    return (
        <section
        className={cn("py-12 md:py-16 lg:py-24", className)}
        id={id}
        >
            {children}
        </section>
    )
}