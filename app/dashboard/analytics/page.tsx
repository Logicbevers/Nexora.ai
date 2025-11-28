"use client";

import { motion } from 'framer-motion';
import Masonry from 'react-masonry-css';
import { TrophyStat } from '@/components/dashboard/TrophyStat';
import {
    Users,
    CheckCircle,
    TrendingUp,
    Zap,
    Target,
    Award,
    Clock,
    MessageSquare,
    BarChart3,
    Calendar
} from 'lucide-react';
import { useState, useEffect } from 'react';

const stats = [
    { icon: Users, label: 'Active Agents', value: 5, color: '#D4AF37' },
    { icon: CheckCircle, label: 'Tasks Completed', value: 127, color: '#2A9D8F' },
    { icon: TrendingUp, label: 'Productivity Boost', value: 10, suffix: 'x', color: '#E63946' },
    { icon: Zap, label: 'XP Earned', value: 12500, color: '#457B9D' },
    { icon: Target, label: 'Goals Achieved', value: 23, color: '#FFA500' },
    { icon: Award, label: 'Achievements', value: 15, color: '#FFD700' },
    { icon: Clock, label: 'Hours Saved', value: 340, color: '#6B7B8C' },
    { icon: MessageSquare, label: 'Conversations', value: 89, color: '#D4AF37' },
    { icon: BarChart3, label: 'Reports Generated', value: 45, color: '#2A9D8F' },
    { icon: Calendar, label: 'Days Active', value: 30, color: '#457B9D' }
];

export default function AnalyticsPage() {
    const breakpointColumns = {
        default: 4,
        1536: 3,
        1024: 2,
        640: 1
    };

    const [weeklyActivity, setWeeklyActivity] = useState<{ day: string; value: number }[]>([]);

    useEffect(() => {
        const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
        setTimeout(() => {
            setWeeklyActivity(days.map(day => ({
                day,
                value: Math.floor(Math.random() * 100)
            })));
        }, 0);
    }, []);

    return (
        <div className="min-h-screen p-8">
            {/* Header */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-8"
            >
                <h1 className="text-4xl font-cinzel font-bold text-gold-300 mb-2 flex items-center gap-3">
                    <Award className="w-10 h-10" />
                    Trophy Cabinet
                </h1>
                <p className="text-neutral-400">
                    Your legendary achievements and performance metrics
                </p>
            </motion.div>

            {/* Trophy Cabinet - Masonry Grid */}
            <Masonry
                breakpointCols={breakpointColumns}
                className="flex -ml-6 w-auto"
                columnClassName="pl-6 bg-clip-padding"
            >
                {stats.map((stat, index) => (
                    <div key={index} className="mb-6">
                        <TrophyStat
                            icon={stat.icon}
                            label={stat.label}
                            value={stat.value}
                            suffix={stat.suffix}
                            color={stat.color}
                            delay={index * 0.05}
                        />
                    </div>
                ))}
            </Masonry>

            {/* Performance Chart Section */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="mt-12"
            >
                <h2 className="text-2xl font-cinzel font-bold text-gold-300 mb-6">
                    Performance Overview
                </h2>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Weekly Activity */}
                    <div className="bg-neutral-900/80 backdrop-blur-sm border border-gold-500/20 rounded-2xl p-6">
                        <h3 className="text-lg font-cinzel font-bold text-neutral-100 mb-4">
                            Weekly Activity
                        </h3>
                        <div className="space-y-3">
                            {weeklyActivity.map((item, index) => (
                                <div key={item.day} className="flex items-center gap-3">
                                    <span className="text-sm text-neutral-400 w-12">{item.day}</span>
                                    <div className="flex-1 h-8 bg-neutral-800 rounded-lg overflow-hidden">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: `${item.value}%` }}
                                            transition={{ delay: 0.7 + index * 0.1, duration: 0.5 }}
                                            className="h-full rounded-lg"
                                            style={{
                                                background: `linear-gradient(90deg, #D4AF37, #FFD700)`,
                                                boxShadow: '0 0 10px rgba(212, 175, 55, 0.5)'
                                            }}
                                        />
                                    </div>
                                    <span className="text-sm text-neutral-300 w-12 text-right">{item.value}%</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Top Performers */}
                    <div className="bg-neutral-900/80 backdrop-blur-sm border border-gold-500/20 rounded-2xl p-6">
                        <h3 className="text-lg font-cinzel font-bold text-neutral-100 mb-4">
                            Top Performing Agents
                        </h3>
                        <div className="space-y-4">
                            {[
                                { name: 'Business Dev Manager', tasks: 45, color: '#D4AF37' },
                                { name: 'Sales Specialist', tasks: 38, color: '#E63946' },
                                { name: 'Content Strategist', tasks: 32, color: '#2A9D8F' },
                                { name: 'Data Analyst', tasks: 28, color: '#457B9D' }
                            ].map((agent, index) => (
                                <motion.div
                                    key={agent.name}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.8 + index * 0.1 }}
                                    className="flex items-center gap-3 p-3 rounded-xl bg-neutral-800/50 hover:bg-neutral-800 transition-colors"
                                >
                                    <div className="flex items-center justify-center w-8 h-8 rounded-full text-lg font-cinzel font-bold"
                                        style={{
                                            background: `linear-gradient(135deg, ${agent.color}, ${agent.color}CC)`,
                                            color: '#0C0A09'
                                        }}
                                    >
                                        {index + 1}
                                    </div>
                                    <div className="flex-1">
                                        <p className="text-neutral-100 font-medium">{agent.name}</p>
                                        <p className="text-xs text-neutral-500">{agent.tasks} tasks completed</p>
                                    </div>
                                    <Award className="w-5 h-5" style={{ color: agent.color }} />
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
