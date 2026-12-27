// components/ui/Container.tsx

import { cn } from "cn";
import React from "react";

type ContainerProps = {
    className?: string;
    children: React.ReactNode;
}

export function Container({
    children,
    className = "",
}: ContainerProps) {
    return (
        <div
        className={cn("mx-auto w-full max-w-7xl px-4 md:px-6 lg:px-8", className)}
        >
            {children}
        </div>
    )
}