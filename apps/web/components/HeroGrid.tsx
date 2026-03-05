"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export function HeroGrid({
    className,
}: {
    className?: string;
}) {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleMouseMove = (event: MouseEvent) => {
            if (containerRef.current) {
                const rect = containerRef.current.getBoundingClientRect();
                setMousePosition({
                    x: event.clientX - rect.left,
                    y: event.clientY - rect.top,
                });
            }
        };

        window.addEventListener("mousemove", handleMouseMove);
        return () => {
            window.removeEventListener("mousemove", handleMouseMove);
        };
    }, []);

    return (
        <div
            ref={containerRef}
            className={cn(
                "absolute inset-0 z-0 overflow-hidden pointer-events-none",
                className
            )}
        >
            {/* Base Grid - subtle and fades out at top */}
            <div
                className="absolute inset-0 transition-opacity duration-1000"
                style={{
                    backgroundImage: `
            linear-gradient(to right, rgba(255, 255, 255, 0.03) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.03) 1px, transparent 1px)
          `,
                    backgroundSize: "80px 80px",
                    maskImage: "linear-gradient(to top, black 10%, transparent 80%)",
                    WebkitMaskImage: "linear-gradient(to top, black 10%, transparent 80%)"
                }}
            />

            {/* Interactive Wave Grid (Red glow around mouse) */}
            <div
                className="absolute inset-0 transition-opacity duration-300"
                style={{
                    backgroundImage: `
            linear-gradient(to right, rgba(220, 38, 38, 0.4) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(220, 38, 38, 0.4) 1px, transparent 1px)
          `,
                    backgroundSize: "80px 80px",
                    maskImage: `radial-gradient(400px circle at ${mousePosition.x}px ${mousePosition.y}px, black, transparent)`,
                    WebkitMaskImage: `radial-gradient(400px circle at ${mousePosition.x}px ${mousePosition.y}px, black, transparent)`
                }}
            />
        </div>
    );
}
