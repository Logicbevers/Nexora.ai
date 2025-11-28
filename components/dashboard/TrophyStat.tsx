"use client";

import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';
import { useEffect, useState } from 'react';

interface TrophyStatProps {
    icon: LucideIcon;
    label: string;
    value: number;
    suffix?: string;
    color: string;
    delay?: number;
}

export function TrophyStat({
    icon: Icon,
    label,
    value,
    suffix = '',
    color,
    delay = 0
}: TrophyStatProps) {
    const [count, setCount] = useState(0);

    useEffect(() => {
        const duration = 2000; // 2 seconds
        const steps = 60;
        const increment = value / steps;
        let current = 0;

        const timer = setInterval(() => {
            current += increment;
            if (current >= value) {
                setCount(value);
                clearInterval(timer);
            } else {
                setCount(Math.floor(current));
            }
        }, duration / steps);

        return () => clearInterval(timer);
    }, [value]);

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay, duration: 0.5 }}
            whileHover={{ scale: 1.05, y: -5 }}
            className="relative group"
        >
            {/* Trophy Cabinet Frame */}
            <div
                className="relative bg-neutral-900/80 backdrop-blur-sm border-2 rounded-2xl p-6 overflow-hidden transition-all duration-300"
                style={{
                    borderColor: color + '40',
                    boxShadow: `0 4px 20px ${color}20`
                }}
            >
                {/* Wood Frame Texture */}
                <div className="absolute inset-0 opacity-10 bg-cover bg-center pointer-events-none"
                    style={{ backgroundImage: `url(${'/api/placeholder/300/200'})` }}
                />

                {/* Glass Front Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />

                {/* Glow on Hover */}
                <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                    style={{
                        background: `radial-gradient(circle at center, ${color}15, transparent)`
                    }}
                />

                {/* Content */}
                <div className="relative z-10">
                    {/* Icon */}
                    <div
                        className="inline-flex items-center justify-center w-16 h-16 rounded-xl mb-4 transition-transform group-hover:scale-110 group-hover:rotate-6"
                        style={{
                            background: `linear-gradient(135deg, ${color}30, ${color}15)`,
                            boxShadow: `0 0 20px ${color}30`
                        }}
                    >
                        <Icon className="w-8 h-8" style={{ color }} />
                    </div>

                    {/* Value */}
                    <div className="mb-2">
                        <span
                            className="text-4xl font-cinzel font-bold block"
                            style={{
                                color,
                                textShadow: `0 0 20px ${color}60`
                            }}
                        >
                            {count.toLocaleString()}{suffix}
                        </span>
                    </div>

                    {/* Label */}
                    <div className="text-sm text-neutral-400 font-medium">
                        {label}
                    </div>
                </div>

                {/* Decorative Corner */}
                <div
                    className="absolute top-0 right-0 w-20 h-20 opacity-10 pointer-events-none"
                    style={{
                        background: `radial-gradient(circle at top right, ${color}, transparent)`
                    }}
                />
            </div>
        </motion.div>
    );
}
