"use client";

import { motion } from 'framer-motion';
import { Role, ROLE_CONFIG } from '@/lib/team/types';
import { Crown, Sword, Shield, BookOpen } from 'lucide-react';

interface RoleBadgeProps {
    role: Role;
    size?: 'sm' | 'md' | 'lg';
    showTooltip?: boolean;
}

const Icons = {
    Crown,
    Sword,
    Shield,
    BookOpen
};

export function RoleBadge({ role, size = 'md', showTooltip = true }: RoleBadgeProps) {
    const roleData = ROLE_CONFIG[role];
    const Icon = Icons[roleData.icon as keyof typeof Icons];

    const sizeClasses = {
        sm: 'w-12 h-14 text-[8px]',
        md: 'w-16 h-20 text-[10px]',
        lg: 'w-20 h-24 text-xs'
    };

    return (
        <div className={`relative ${sizeClasses[size]} group`}>
            {/* Shield SVG */}
            <svg
                viewBox="0 0 100 120"
                className="absolute inset-0 w-full h-full"
                style={{ filter: 'drop-shadow(0 2px 4px rgba(0, 0, 0, 0.3))' }}
            >
                <defs>
                    <linearGradient id={`role-gradient-${role}`} x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" style={{ stopColor: roleData.color, stopOpacity: 1 }} />
                        <stop offset="50%" style={{ stopColor: roleData.color, stopOpacity: 0.8 }} />
                        <stop offset="100%" style={{ stopColor: roleData.color, stopOpacity: 0.9 }} />
                    </linearGradient>
                </defs>

                {/* Shield shape */}
                <path
                    d="M 50 5 L 90 20 L 90 60 Q 90 90, 50 115 Q 10 90, 10 60 L 10 20 Z"
                    fill={`url(#role-gradient-${role})`}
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

            {/* Icon */}
            <div className="relative z-10 h-full flex items-center justify-center">
                <Icon className="w-6 h-6 text-white" />
            </div>

            {/* Tooltip */}
            {showTooltip && (
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-2 bg-stone-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-20">
                    <div className="font-cinzel font-bold mb-1">{roleData.name}</div>
                    <div className="text-stone-400 text-[10px]">{roleData.description}</div>
                </div>
            )}
        </div>
    );
}
