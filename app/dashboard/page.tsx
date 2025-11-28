"use client";

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { TrophyStat } from '@/components/dashboard/TrophyStat';
import { AgentGrid } from '@/components/dashboard/AgentGrid';
import { MilestoneCelebration } from '@/components/effects/MilestoneCelebration';
import { AGENT_CONFIGS, AgentStatus, AnimationState } from '@/types/agent';
import {
    Users,
    CheckCircle,
    TrendingUp,
    Zap,
    Clock,
    MessageSquare,
    Target,
    Award
} from 'lucide-react';
import dynamic from 'next/dynamic';

const AgentChatSession = dynamic(
    () => import('@/components/chat/AgentChatSession'),
    { ssr: false }
);

export default function DashboardPage() {
    const [selectedAgent, setSelectedAgent] = useState<any | null>(null);
    const [milestone, setMilestone] = useState<any>(null);

    // Mock agents
    const [agents, setAgents] = useState<any[]>([]);

    useEffect(() => {
        setTimeout(() => {
            setAgents(Object.values(AGENT_CONFIGS).map((config, index) => ({
                ...config,
                id: `agent-${index}`,
                level: 5,
                experience: 2500,
                experienceToNextLevel: 5000,
                status: AgentStatus.ONLINE,
                currentAnimation: AnimationState.IDLE,
                workload: Math.floor(Math.random() * 100),
                createdAt: new Date(),
                updatedAt: new Date(),
            })));
        }, 0);
    }, []);

    // Mock stats
    const stats = [
        { icon: Users, label: 'Active Agents', value: 5, color: '#D4AF37', delay: 0 },
        { icon: CheckCircle, label: 'Tasks Completed', value: 127, color: '#2A9D8F', delay: 0.1 },
        { icon: TrendingUp, label: 'Productivity Boost', value: 10, suffix: 'x', color: '#E63946', delay: 0.2 },
        { icon: Zap, label: 'XP Earned', value: 12500, color: '#457B9D', delay: 0.3 }
    ];

    // Mock recent activity
    const recentActivity = [
        { id: 1, agent: 'Business Dev Manager', action: 'Completed market analysis', time: '5 min ago', color: '#D4AF37' },
        { id: 2, agent: 'Sales Specialist', action: 'Closed 3 new deals', time: '12 min ago', color: '#E63946' },
        { id: 3, agent: 'Content Strategist', action: 'Published 2 blog posts', time: '1 hour ago', color: '#2A9D8F' },
        { id: 4, agent: 'Data Analyst', action: 'Generated weekly report', time: '2 hours ago', color: '#457B9D' }
    ];

    // Mock quick actions
    const quickActions = [
        { icon: MessageSquare, label: 'Start Chat', color: '#D4AF37', action: () => setSelectedAgent(agents[0]) },
        { icon: Target, label: 'Assign Task', color: '#E63946', action: () => { } },
        { icon: Award, label: 'View Achievements', color: '#2A9D8F', action: () => { } },
        { icon: TrendingUp, label: 'Analytics', color: '#457B9D', action: () => { } }
    ];

    return (
        <div className="min-h-screen p-8">
            {/* Milestone Celebration */}
            <MilestoneCelebration
                milestone={milestone}
                onComplete={() => setMilestone(null)}
            />

            {/* Header */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-8"
            >
                <h1 className="text-4xl font-cinzel font-bold text-gold-300 mb-2">
                    Command Center
                </h1>
                <p className="text-neutral-400">
                    Welcome back, Commander. Your agents are ready for deployment.
                </p>
            </motion.div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {stats.map((stat, index) => (
                    <TrophyStat
                        key={index}
                        icon={stat.icon}
                        label={stat.label}
                        value={stat.value}
                        suffix={stat.suffix}
                        color={stat.color}
                        delay={stat.delay}
                    />
                ))}
            </div>

            {/* Two Column Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
                {/* Recent Activity */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 }}
                    className="lg:col-span-2"
                >
                    <div className="bg-neutral-900/80 backdrop-blur-sm border border-gold-500/20 rounded-2xl p-6">
                        <h2 className="text-2xl font-cinzel font-bold text-gold-300 mb-6 flex items-center gap-2">
                            <Clock className="w-6 h-6" />
                            Recent Activity
                        </h2>

                        <div className="space-y-4">
                            {recentActivity.map((activity, index) => (
                                <motion.div
                                    key={activity.id}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.5 + index * 0.1 }}
                                    className="flex items-start gap-4 p-4 rounded-xl bg-neutral-800/50 hover:bg-neutral-800 transition-colors"
                                >
                                    <div
                                        className="w-2 h-2 rounded-full mt-2"
                                        style={{ backgroundColor: activity.color }}
                                    />
                                    <div className="flex-1">
                                        <p className="text-neutral-200 font-medium mb-1">
                                            {activity.action}
                                        </p>
                                        <div className="flex items-center gap-2 text-sm text-neutral-500">
                                            <span style={{ color: activity.color }}>{activity.agent}</span>
                                            <span>•</span>
                                            <span>{activity.time}</span>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </motion.div>

                {/* Quick Actions */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 }}
                >
                    <div className="bg-neutral-900/80 backdrop-blur-sm border border-gold-500/20 rounded-2xl p-6">
                        <h2 className="text-2xl font-cinzel font-bold text-gold-300 mb-6">
                            Quick Actions
                        </h2>

                        <div className="space-y-3">
                            {quickActions.map((action, index) => (
                                <motion.button
                                    key={index}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.6 + index * 0.1 }}
                                    whileHover={{ scale: 1.02, x: 4 }}
                                    whileTap={{ scale: 0.98 }}
                                    onClick={action.action}
                                    className="w-full flex items-center gap-3 p-4 rounded-xl bg-neutral-800/50 hover:bg-neutral-800 transition-all group"
                                >
                                    <div
                                        className="w-10 h-10 rounded-lg flex items-center justify-center transition-transform group-hover:scale-110"
                                        style={{
                                            background: `linear-gradient(135deg, ${action.color}30, ${action.color}15)`,
                                            color: action.color
                                        }}
                                    >
                                        <action.icon className="w-5 h-5" />
                                    </div>
                                    <span className="text-neutral-200 font-medium">
                                        {action.label}
                                    </span>
                                </motion.button>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Agent Grid */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
            >
                <h2 className="text-2xl font-cinzel font-bold text-gold-300 mb-6">
                    Your Elite Squad
                </h2>
                <AgentGrid
                    agents={agents}
                    onAgentClick={setSelectedAgent}
                />
            </motion.div>

            {/* Chat Session */}
            {selectedAgent && (
                <AgentChatSession
                    key={selectedAgent.id}
                    agent={selectedAgent}
                    onClose={() => setSelectedAgent(null)}
                />
            )}
        </div>
    );
}
