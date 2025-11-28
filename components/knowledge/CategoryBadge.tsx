"use client";

import { motion } from 'framer-motion';
import { CATEGORIES } from '@/lib/knowledge/types';
import * as Icons from 'lucide-react';

interface CategoryBadgeProps {
    category: 'faqs' | 'guides' | 'policies' | 'resources' | 'general';
    size?: 'sm' | 'md' | 'lg';
}

export function CategoryBadge({ category, size = 'md' }: CategoryBadgeProps) {
    const categoryData = CATEGORIES[category];
    const Icon = Icons[categoryData.icon as keyof typeof Icons] as any;

    const sizeClasses = {
        sm: 'w-16 h-20 text-xs',
        md: 'w-20 h-24 text-sm',
        lg: 'w-24 h-28 text-base'
    };

    const iconSizes = {
        sm: 12,
        md: 16,
        lg: 20
    };

    return (
        <motion.div
            className={`relative ${sizeClasses[size]}`}
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
        >
            {/* Shield SVG */}
            <svg
                viewBox="0 0 100 120"
                className="absolute inset-0 w-full h-full"
                style={{ filter: 'drop-shadow(0 4px 6px rgba(0, 0, 0, 0.3))' }}
            >
                <defs>
                    <linearGradient id={`shield-gradient-${category}`} x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" style={{ stopColor: categoryData.color, stopOpacity: 1 }} />
                        <stop offset="50%" style={{ stopColor: categoryData.color, stopOpacity: 0.8 }} />
                        <stop offset="100%" style={{ stopColor: categoryData.color, stopOpacity: 0.9 }} />
                    </linearGradient>

                    <filter id={`shield-glow-${category}`}>
                        <feGaussianBlur stdDeviation="2" result="coloredBlur" />
                        <feMerge>
                            <feMergeNode in="coloredBlur" />
                            <feMergeNode in="SourceGraphic" />
                        </feMerge>
                    </filter>
                </defs>

                {/* Shield shape */}
                <path
                    d="M 50 5 L 90 20 L 90 60 Q 90 90, 50 115 Q 10 90, 10 60 L 10 20 Z"
                    fill={`url(#shield-gradient-${category})`}
                    stroke="#B8941F"
                    strokeWidth="2"
                    filter={`url(#shield-glow-${category})`}
                />

                {/* Inner highlight */}
                <path
                    d="M 50 15 L 80 27 L 80 60 Q 80 85, 50 105 Q 20 85, 20 60 L 20 27 Z"
                    fill="none"
                    stroke="rgba(255, 255, 255, 0.3)"
                    strokeWidth="1.5"
                />
            </svg>

            {/* Content */}
            <div className="relative z-10 h-full flex flex-col items-center justify-center px-2">
                {Icon && <Icon size={iconSizes[size]} className="text-white mb-1" />}
                <span className="font-cinzel font-bold text-white text-center leading-tight">
                    {categoryData.name}
                </span>
            </div>

            {/* Hover glow */}
            <motion.div
                className="absolute inset-0 rounded-full pointer-events-none"
                animate={{
                    boxShadow: [
                        `0 0 10px ${categoryData.color}40`,
                        `0 0 20px ${categoryData.color}60`,
                        `0 0 10px ${categoryData.color}40`
                    ]
                }}
                transition={{
                    repeat: Infinity,
                    duration: 2,
                    ease: 'easeInOut'
                }}
            />
        </motion.div>
    );
}
