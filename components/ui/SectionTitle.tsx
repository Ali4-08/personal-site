// components/ui/SectionTitle.tsx
import { cn } from "cn";
import React from "react";

type SectionTitleProps = {
    className?: string;
    children: React.ReactNode;
}

export function SectionTitle({
    className = "",
    children
}: SectionTitleProps) {
    return (
        <h2
        className={cn("font-bold text-text text-2xl md:text-3xl", className)}
        >
            {children}
        </h2>
    )
}