import React from "react";
import { cn } from "@/lib/utils";

interface LoadingSkeletonProps {
    variant?: "card" | "grid" | "chart" | "text" | "avatar" | "metric";
    count?: number;
    className?: string;
}

export function LoadingSkeleton({ variant = "card", count = 1, className }: LoadingSkeletonProps) {
    const skeletons = Array.from({ length: count }, (_, i) => i);

    if (variant === "card") {
        return (
            <>
                {skeletons.map((i) => (
                    <div
                        key={i}
                        className={cn(
                            "bg-neutral-800/50 border border-neutral-700 rounded-xl p-6 animate-pulse",
                            className
                        )}
                    >
                        <div className="flex items-start justify-between mb-4">
                            <div className="w-16 h-16 bg-neutral-700 rounded-full" />
                            <div className="w-20 h-6 bg-neutral-700 rounded-full" />
                        </div>
                        <div className="space-y-3">
                            <div className="h-6 bg-neutral-700 rounded w-3/4" />
                            <div className="h-4 bg-neutral-700 rounded w-1/2" />
                            <div className="h-4 bg-neutral-700 rounded w-full" />
                            <div className="h-4 bg-neutral-700 rounded w-full" />
                        </div>
                    </div>
                ))}
            </>
        );
    }

    if (variant === "grid") {
        return (
            <div className={cn("grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6", className)}>
                {skeletons.map((i) => (
                    <div
                        key={i}
                        className="bg-neutral-800/50 border border-neutral-700 rounded-xl p-6 animate-pulse"
                    >
                        <div className="flex items-start justify-between mb-4">
                            <div className="w-16 h-16 bg-neutral-700 rounded-full" />
                            <div className="w-20 h-6 bg-neutral-700 rounded-full" />
                        </div>
                        <div className="space-y-3">
                            <div className="h-6 bg-neutral-700 rounded w-3/4" />
                            <div className="h-4 bg-neutral-700 rounded w-1/2" />
                        </div>
                    </div>
                ))}
            </div>
        );
    }

    if (variant === "chart") {
        return (
            <div className={cn("bg-neutral-800/50 border border-neutral-700 rounded-xl p-6 animate-pulse", className)}>
                <div className="h-6 bg-neutral-700 rounded w-1/3 mb-6" />
                <div className="h-64 bg-neutral-700 rounded" />
            </div>
        );
    }

    if (variant === "metric") {
        return (
            <div className={cn("grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4", className)}>
                {skeletons.map((i) => (
                    <div
                        key={i}
                        className="bg-neutral-800/50 border border-neutral-700 rounded-xl p-4 animate-pulse"
                    >
                        <div className="flex justify-between items-start mb-2">
                            <div className="w-10 h-10 bg-neutral-700 rounded-lg" />
                            <div className="w-12 h-6 bg-neutral-700 rounded-full" />
                        </div>
                        <div className="h-8 bg-neutral-700 rounded w-1/2 mb-2" />
                        <div className="h-4 bg-neutral-700 rounded w-2/3" />
                    </div>
                ))}
            </div>
        );
    }

    if (variant === "avatar") {
        return (
            <>
                {skeletons.map((i) => (
                    <div key={i} className={cn("flex items-center gap-3 animate-pulse", className)}>
                        <div className="w-12 h-12 bg-neutral-700 rounded-full" />
                        <div className="flex-1 space-y-2">
                            <div className="h-4 bg-neutral-700 rounded w-1/3" />
                            <div className="h-3 bg-neutral-700 rounded w-1/2" />
                        </div>
                    </div>
                ))}
            </>
        );
    }

    // text variant
    return (
        <div className={cn("space-y-2 animate-pulse", className)}>
            {skeletons.map((i) => (
                <div key={i} className="h-4 bg-neutral-700 rounded w-full" />
            ))}
        </div>
    );
}
