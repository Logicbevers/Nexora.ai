"use client";

import { motion } from 'framer-motion';

interface StatusBadgeProps {
    status: 'connected' | 'disconnected' | 'error';
    size?: 'sm' | 'md' | 'lg';
}

export function StatusBadge({ status, size = 'md' }: StatusBadgeProps) {
    const statusConfig = {
        connected: {
            color: '#10B981',
            label: 'Connected',
            gradient: 'from-green-500 to-green-700'
        },
        disconnected: {
            color: '#6B7280',
            label: 'Disconnected',
            gradient: 'from-gray-500 to-gray-700'
        },
        error: {
            color: '#EF4444',
            label: 'Error',
            gradient: 'from-red-500 to-red-700'
        }
    };

    const sizeClasses = {
        sm: 'w-12 h-14 text-[8px]',
        md: 'w-16 h-20 text-[10px]',
        lg: 'w-20 h-24 text-xs'
    };

    const config = statusConfig[status];

    return (
        <div className={`relative ${sizeClasses[size]} group`}>
            {/* Shield SVG */}
            <svg
                viewBox="0 0 100 120"
                className="absolute inset-0 w-full h-full"
                style={{ filter: 'drop-shadow(0 2px 4px rgba(0, 0, 0, 0.3))' }}
            >
                <defs>
                    <linearGradient id={`status-gradient-${status}`} x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" style={{ stopColor: config.color, stopOpacity: 1 }} />
                        <stop offset="50%" style={{ stopColor: config.color, stopOpacity: 0.8 }} />
                        <stop offset="100%" style={{ stopColor: config.color, stopOpacity: 0.9 }} />
                    </linearGradient>
                </defs>

                {/* Shield shape */}
                <path
                    d="M 50 5 L 90 20 L 90 60 Q 90 90, 50 115 Q 10 90, 10 60 L 10 20 Z"
                    fill={`url(#status-gradient-${status})`}
                    stroke="#B8941F"
                    strokeWidth="2"
                />

                {/* Inner highlight */}
                <path
                    d="M 50 15 L 80 27 L 80 60 Q 80 85, 50 105 Q 20 85, 20 60 L 20 27 Z"
                    fill="none"
                    stroke="rgba(255, 255, 255, 0.3)"
                    strokeWidth="1.5"
                />
            </svg>

            {/* Status text */}
            <div className="relative z-10 h-full flex items-center justify-center px-1">
                <span className="font-cinzel font-bold text-white text-center leading-tight">
                    {config.label}
                </span>
            </div>

            {/* Pulsing animation for connected status */}
            {status === 'connected' && (
                <motion.div
                    className="absolute inset-0 rounded-full pointer-events-none"
                    animate={{
                        boxShadow: [
                            `0 0 10px ${config.color}40`,
                            `0 0 20px ${config.color}60`,
                            `0 0 10px ${config.color}40`
                        ]
                    }}
                    transition={{
                        repeat: Infinity,
                        duration: 2,
                        ease: 'easeInOut'
                    }}
                />
            )}

            {/* Tooltip */}
            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-1 bg-stone-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                {config.label}
            </div>
        </div>
    );
}
