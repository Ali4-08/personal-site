// components/ui/Card.tsx

import { cn } from "cn";
import React from "react";

type CardProps = {
    children: React.ReactNode;
    className?: string;
}

export function Card({
    className = "",
    children
}: CardProps) {
    return (
        <div
            className={cn("rounded-lg border border-border bg-surface p-6", className)}
        >
            {children}
        </div>
    )
}