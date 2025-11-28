"use client";

import { motion } from 'framer-motion';
import { cn, calculateExperiencePercentage, getAgentColorWithOpacity } from '@/lib/utils';
import { Shield } from 'lucide-react';

interface ProgressBarProps {
    current: number;
    max: number;
    color: string;
    label?: string;
    showPercentage?: boolean;
    size?: 'sm' | 'md' | 'lg';
    className?: string;
    showShieldBadge?: boolean;
    level?: number;
}

const sizeClasses = {
    sm: 'h-3',
    md: 'h-4',
    lg: 'h-6',
};

export function ProgressBar({
    current,
    max,
    color,
    label,
    showPercentage = true,
    size = 'md',
    className,
    showShieldBadge = false,
    level
}: ProgressBarProps) {
    const percentage = calculateExperiencePercentage(current, max);

    return (
        <div className={cn('w-full', className)}>
            {/* Label and percentage */}
            {(label || showPercentage) && (
                <div className="flex justify-between items-center mb-2">
                    {label && (
                        <span className="font-cinzel font-medium text-neutral-300">
                            {label}
                        </span>
                    )}
                    {showPercentage && (
                        <span className="text-sm font-medium text-neutral-400">
                            {current} / {max}
                        </span>
                    )}
                </div>
            )}

            {/* Progress bar container with fantasy styling */}
            <div className="relative">
                <div
                    className={cn(
                        'relative rounded-full overflow-hidden border-2',
                        sizeClasses[size]
                    )}
                    style={{
                        borderColor: `${color}40`,
                        background: `linear-gradient(90deg, ${color}10, ${color}05)`,
                        boxShadow: `inset 0 2px 4px rgba(0,0,0,0.3)`
                    }}
                    role="progressbar"
                    aria-valuenow={current}
                    aria-valuemin={0}
                    aria-valuemax={max}
                    aria-label={label || 'Progress'}
                >
                    {/* Progress bar fill with gradient and glow */}
                    <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${percentage}%` }}
                        transition={{ duration: 1, ease: 'easeOut' }}
                        className="h-full relative rounded-full"
                        style={{
                            background: `linear-gradient(90deg, ${color}, ${getAgentColorWithOpacity(color, 0.8)}, ${color})`,
                            boxShadow: `0 0 15px ${color}80, inset 0 1px 2px rgba(255,255,255,0.3)`,
                        }}
                    >
                        {/* Animated shimmer effect */}
                        <motion.div
                            className="absolute inset-0 rounded-full"
                            animate={{
                                backgroundPosition: ['0% 0%', '100% 0%']
                            }}
                            transition={{
                                repeat: Infinity,
                                duration: 2,
                                ease: 'linear'
                            }}
                            style={{
                                background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.4) 50%, transparent 100%)',
                                backgroundSize: '200% 100%'
                            }}
                        />

                        {/* Glow pulse effect */}
                        <motion.div
                            className="absolute inset-0 rounded-full"
                            animate={{
                                opacity: [0.5, 1, 0.5]
                            }}
                            transition={{
                                repeat: Infinity,
                                duration: 2,
                                ease: 'easeInOut'
                            }}
                            style={{
                                boxShadow: `0 0 20px ${color}60`
                            }}
                        />
                    </motion.div>

                    {/* Milestone markers */}
                    {size !== 'sm' && (
                        <>
                            {[25, 50, 75].map((milestone) => (
                                <div
                                    key={milestone}
                                    className="absolute top-0 bottom-0 w-0.5 bg-neutral-700/50"
                                    style={{ left: `${milestone}%` }}
                                />
                            ))}
                        </>
                    )}
                </div>

                {/* Shield-shaped level badge */}
                {showShieldBadge && level !== undefined && (
                    <motion.div
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ type: 'spring', damping: 10, delay: 0.5 }}
                        className="absolute -right-2 top-1/2 -translate-y-1/2"
                    >
                        <div className="relative w-10 h-12">
                            <svg
                                viewBox="0 0 100 120"
                                className="w-full h-full"
                                style={{ filter: `drop-shadow(0 0 10px ${color}80)` }}
                            >
                                <defs>
                                    <linearGradient id={`shield-${label}`} x1="0%" y1="0%" x2="0%" y2="100%">
                                        <stop offset="0%" style={{ stopColor: color, stopOpacity: 1 }} />
                                        <stop offset="100%" style={{ stopColor: color, stopOpacity: 0.7 }} />
                                    </linearGradient>
                                </defs>
                                <path
                                    d="M 50 5 L 90 20 L 90 60 Q 90 90, 50 115 Q 10 90, 10 60 L 10 20 Z"
                                    fill={`url(#shield-${label})`}
                                    stroke="#1C1917"
                                    strokeWidth="2"
                                />
                            </svg>
                            <div className="absolute inset-0 flex items-center justify-center">
                                <span className="text-xs font-cinzel font-bold text-stone-950">
                                    {level}
                                </span>
                            </div>
                        </div>
                    </motion.div>
                )}
            </div>
        </div>
    );
}
