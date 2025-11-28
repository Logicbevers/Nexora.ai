"use client";

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface LevelBadgeProps {
    level: number;
    size?: 'sm' | 'md' | 'lg' | 'xl';
    color?: string;
    className?: string;
    animated?: boolean;
}

const sizeClasses = {
    sm: 'w-12 h-14',
    md: 'w-16 h-18',
    lg: 'w-20 h-24',
    xl: 'w-32 h-36'
};

const fontSize = {
    sm: 'text-sm',
    md: 'text-lg',
    lg: 'text-2xl',
    xl: 'text-4xl'
};

export function LevelBadge({
    level,
    size = 'md',
    color = '#D4AF37',
    className,
    animated = true
}: LevelBadgeProps) {
    return (
        <motion.div
            initial={animated ? { scale: 0, rotate: -180 } : false}
            animate={animated ? { scale: 1, rotate: 0 } : false}
            transition={{
                type: 'spring',
                damping: 10,
                stiffness: 100,
                delay: 0.2
            }}
            whileHover={animated ? { scale: 1.1, rotate: 5 } : undefined}
            className={cn('relative inline-flex items-center justify-center', sizeClasses[size], className)}
        >
            {/* Shield SVG */}
            <svg
                viewBox="0 0 100 120"
                className="w-full h-full drop-shadow-2xl"
                style={{ filter: `drop-shadow(0 0 10px ${color}80)` }}
            >
                {/* Shield Outline */}
                <defs>
                    <linearGradient id={`shield-gradient-${level}`} x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" style={{ stopColor: color, stopOpacity: 1 }} />
                        <stop offset="50%" style={{ stopColor: color, stopOpacity: 0.8 }} />
                        <stop offset="100%" style={{ stopColor: color, stopOpacity: 0.6 }} />
                    </linearGradient>

                    <filter id={`shield-emboss-${level}`}>
                        <feGaussianBlur in="SourceAlpha" stdDeviation="2" />
                        <feOffset dx="0" dy="2" result="offsetblur" />
                        <feComponentTransfer>
                            <feFuncA type="linear" slope="0.5" />
                        </feComponentTransfer>
                        <feMerge>
                            <feMergeNode />
                            <feMergeNode in="SourceGraphic" />
                        </feMerge>
                    </filter>
                </defs>

                {/* Shield Shape */}
                <path
                    d="M 50 5 L 90 20 L 90 60 Q 90 90, 50 115 Q 10 90, 10 60 L 10 20 Z"
                    fill={`url(#shield-gradient-${level})`}
                    stroke="#1C1917"
                    strokeWidth="2"
                    filter={`url(#shield-emboss-${level})`}
                />

                {/* Inner Border */}
                <path
                    d="M 50 10 L 85 23 L 85 60 Q 85 87, 50 110 Q 15 87, 15 60 L 15 23 Z"
                    fill="none"
                    stroke={color}
                    strokeWidth="1"
                    opacity="0.5"
                />

                {/* Decorative Lines */}
                <line x1="50" y1="15" x2="50" y2="105" stroke="#1C1917" strokeWidth="1" opacity="0.3" />
                <line x1="20" y1="40" x2="80" y2="40" stroke="#1C1917" strokeWidth="1" opacity="0.3" />
            </svg>

            {/* Level Number */}
            <div className="absolute inset-0 flex items-center justify-center">
                <span
                    className={cn(
                        'font-cinzel font-bold text-stone-950 drop-shadow-md',
                        fontSize[size]
                    )}
                    style={{ textShadow: `0 2px 4px ${color}40` }}
                >
                    {level}
                </span>
            </div>

            {/* Glow Effect */}
            {animated && (
                <motion.div
                    className="absolute inset-0 rounded-full blur-xl opacity-0"
                    animate={{ opacity: [0, 0.5, 0] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    style={{ background: `radial-gradient(circle, ${color}60, transparent)` }}
                />
            )}
        </motion.div>
    );
}
