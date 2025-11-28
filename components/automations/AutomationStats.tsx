"use client";

import { motion } from 'framer-motion';
import { Zap, Activity, CheckCircle, Clock } from 'lucide-react';

interface AutomationStatsProps {
    totalActive: number;
    totalRuns: number;
    successRate: number;
}

export function AutomationStats({ totalActive, totalRuns, successRate }: AutomationStatsProps) {
    const stats = [
        {
            label: 'Active Spells',
            value: totalActive,
            icon: Zap,
            color: 'text-gold-400',
            bg: 'bg-gold-500/10',
            border: 'border-gold-500/20'
        },
        {
            label: 'Total Casts',
            value: totalRuns.toLocaleString(),
            icon: Activity,
            color: 'text-blue-400',
            bg: 'bg-blue-500/10',
            border: 'border-blue-500/20'
        },
        {
            label: 'Success Rate',
            value: `${successRate}%`,
            icon: CheckCircle,
            color: 'text-green-400',
            bg: 'bg-green-500/10',
            border: 'border-green-500/20'
        },
        {
            label: 'Time Saved',
            value: '124h',
            icon: Clock,
            color: 'text-purple-400',
            bg: 'bg-purple-500/10',
            border: 'border-purple-500/20'
        }
    ];

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {stats.map((stat, index) => (
                <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={`relative overflow-hidden rounded-xl border ${stat.border} bg-stone-900/50 p-4`}
                >
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-stone-500 text-sm font-medium mb-1">{stat.label}</p>
                            <h3 className={`text-2xl font-bold font-cinzel ${stat.color}`}>
                                {stat.value}
                            </h3>
                        </div>
                        <div className={`p-3 rounded-lg ${stat.bg}`}>
                            <stat.icon className={stat.color} size={20} />
                        </div>
                    </div>

                    {/* Background Glow */}
                    <div className={`absolute -bottom-4 -right-4 w-24 h-24 rounded-full blur-3xl opacity-20 ${stat.bg.replace('/10', '')}`} />
                </motion.div>
            ))}
        </div>
    );
}
