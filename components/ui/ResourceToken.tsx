"use client";

import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ResourceTokenProps {
    icon: LucideIcon;
    label: string;
    color?: string;
    size?: 'sm' | 'md' | 'lg';
    className?: string;
    onClick?: () => void;
}

const sizeClasses = {
    sm: 'w-8 h-8 text-xs',
    md: 'w-10 h-10 text-sm',
    lg: 'w-12 h-12 text-base'
};

const iconSizes = {
    sm: 12,
    md: 14,
    lg: 16
};

export function ResourceToken({
    icon: Icon,
    label,
    color = '#D4AF37',
    size = 'sm',
    className,
    onClick
}: ResourceTokenProps) {
    return (
        <motion.div
            whileHover={{ scale: 1.1, rotate: 5 }}
            whileTap={{ scale: 0.95 }}
            onClick={onClick}
            className={cn(
                'relative inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full cursor-pointer',
                'transition-all duration-200',
                className
            )}
            style={{
                background: `linear-gradient(135deg, ${color}20, ${color}10)`,
                border: `1.5px solid ${color}40`,
                boxShadow: `0 2px 8px ${color}20`
            }}
        >
            {/* Token Icon Container */}
            <div
                className={cn(
                    'flex items-center justify-center rounded-full',
                    sizeClasses[size]
                )}
                style={{
                    background: `linear-gradient(135deg, ${color}, ${color}CC)`,
                    boxShadow: `0 0 10px ${color}60`
                }}
            >
                <Icon
                    size={iconSizes[size]}
                    className="text-stone-950"
                    strokeWidth={2.5}
                />
            </div>

            {/* Label */}
            <span
                className="font-medium whitespace-nowrap"
                style={{ color: color }}
            >
                {label}
            </span>

            {/* Shine Effect */}
            <motion.div
                className="absolute inset-0 rounded-full opacity-0 pointer-events-none"
                animate={{
                    opacity: [0, 0.3, 0],
                    x: ['-100%', '100%']
                }}
                transition={{
                    repeat: Infinity,
                    duration: 3,
                    ease: 'linear'
                }}
                style={{
                    background: `linear-gradient(90deg, transparent, ${color}40, transparent)`
                }}
            />
        </motion.div>
    );
}
