"use client";

import { motion } from 'framer-motion';
import { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface LargeLevelBadgeProps {
    level: number;
    xp: number;
    xpToNextLevel: number;
    color?: string;
}

export function LargeLevelBadge({
    level,
    xp,
    xpToNextLevel,
    color = '#D4AF37'
}: LargeLevelBadgeProps) {
    const [isHovered, setIsHovered] = useState(false);
    const progress = (xp / xpToNextLevel) * 100;
    const circumference = 2 * Math.PI * 90; // radius = 90
    const strokeDashoffset = circumference - (progress / 100) * circumference;

    return (
        <div className="relative inline-block">
            <motion.div
                className="relative cursor-pointer"
                onHoverStart={() => setIsHovered(true)}
                onHoverEnd={() => setIsHovered(false)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
            >
                {/* XP Progress Ring */}
                <svg
                    width="240"
                    height="280"
                    viewBox="0 0 240 280"
                    className="absolute inset-0"
                    style={{ filter: 'drop-shadow(0 0 20px rgba(212, 175, 55, 0.6))' }}
                >
                    {/* Background ring */}
                    <circle
                        cx="120"
                        cy="120"
                        r="90"
                        fill="none"
                        stroke="rgba(212, 175, 55, 0.2)"
                        strokeWidth="8"
                    />

                    {/* Progress ring */}
                    <motion.circle
                        cx="120"
                        cy="120"
                        r="90"
                        fill="none"
                        stroke={color}
                        strokeWidth="8"
                        strokeLinecap="round"
                        strokeDasharray={circumference}
                        strokeDashoffset={strokeDashoffset}
                        transform="rotate(-90 120 120)"
                        initial={{ strokeDashoffset: circumference }}
                        animate={{ strokeDashoffset }}
                        transition={{ duration: 1, ease: 'easeOut' }}
                    />
                </svg>

                {/* Shield Badge */}
                <svg
                    width="200"
                    height="240"
                    viewBox="0 0 200 240"
                    className="relative z-10"
                    style={{
                        marginLeft: '20px',
                        marginTop: '20px',
                        filter: 'drop-shadow(0 10px 30px rgba(0, 0, 0, 0.5))'
                    }}
                >
                    <defs>
                        <linearGradient id="largeLevelGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                            <stop offset="0%" style={{ stopColor: color, stopOpacity: 1 }} />
                            <stop offset="50%" style={{ stopColor: '#FFD700', stopOpacity: 1 }} />
                            <stop offset="100%" style={{ stopColor: color, stopOpacity: 0.8 }} />
                        </linearGradient>

                        <filter id="largeBadgeGlow">
                            <feGaussianBlur stdDeviation="4" result="coloredBlur" />
                            <feMerge>
                                <feMergeNode in="coloredBlur" />
                                <feMergeNode in="SourceGraphic" />
                            </feMerge>
                        </filter>

                        <pattern id="shieldTexture" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                            <path d="M0,10 L10,0 L20,10 L10,20 Z" fill="rgba(255,255,255,0.05)" />
                        </pattern>
                    </defs>

                    {/* Shield shape */}
                    <path
                        d="M 100 10 L 180 40 L 180 120 Q 180 180, 100 230 Q 20 180, 20 120 L 20 40 Z"
                        fill="url(#largeLevelGradient)"
                        stroke="#B8941F"
                        strokeWidth="4"
                        filter="url(#largeBadgeGlow)"
                    />

                    {/* Texture overlay */}
                    <path
                        d="M 100 10 L 180 40 L 180 120 Q 180 180, 100 230 Q 20 180, 20 120 L 20 40 Z"
                        fill="url(#shieldTexture)"
                    />

                    {/* Inner highlight */}
                    <path
                        d="M 100 25 L 165 50 L 165 120 Q 165 170, 100 215 Q 35 170, 35 120 L 35 50 Z"
                        fill="none"
                        stroke="rgba(255, 255, 255, 0.4)"
                        strokeWidth="3"
                    />

                    {/* Center emblem circle */}
                    <circle
                        cx="100"
                        cy="110"
                        r="45"
                        fill="rgba(28, 25, 23, 0.6)"
                        stroke="rgba(255, 255, 255, 0.2)"
                        strokeWidth="2"
                    />

                    {/* Level number */}
                    <text
                        x="100"
                        y="130"
                        textAnchor="middle"
                        className="font-cinzel font-bold"
                        style={{ fontSize: '52px', fill: '#FFD700' }}
                    >
                        {level}
                    </text>

                    {/* "LEVEL" text */}
                    <text
                        x="100"
                        y="95"
                        textAnchor="middle"
                        className="font-cinzel font-medium"
                        style={{ fontSize: '14px', fill: '#D4AF37', letterSpacing: '2px' }}
                    >
                        LEVEL
                    </text>
                </svg>

                {/* Sparkle effects on hover */}
                {isHovered && (
                    <>
                        <motion.div
                            className="absolute top-8 right-8"
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0 }}
                        >
                            <Sparkles className="w-8 h-8 text-gold-300" />
                        </motion.div>
                        <motion.div
                            className="absolute bottom-8 left-8"
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0 }}
                            transition={{ delay: 0.1 }}
                        >
                            <Sparkles className="w-6 h-6 text-gold-400" />
                        </motion.div>
                    </>
                )}

                {/* Pulsing glow effect */}
                <motion.div
                    className="absolute inset-0 rounded-full pointer-events-none"
                    animate={{
                        boxShadow: [
                            `0 0 40px ${color}60`,
                            `0 0 60px ${color}80`,
                            `0 0 40px ${color}60`
                        ]
                    }}
                    transition={{
                        repeat: Infinity,
                        duration: 2,
                        ease: 'easeInOut'
                    }}
                />
            </motion.div>

            {/* XP Info */}
            <div className="text-center mt-4">
                <p className="text-sm font-medium text-neutral-400">
                    {xp.toLocaleString()} / {xpToNextLevel.toLocaleString()} XP
                </p>
                <p className="text-xs text-neutral-500 mt-1">
                    {Math.round(progress)}% to Level {level + 1}
                </p>
            </div>
        </div>
    );
}
