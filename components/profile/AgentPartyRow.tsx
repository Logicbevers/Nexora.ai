"use client";

import { motion } from 'framer-motion';
import { Agent } from '@/types/agent';
import Image from 'next/image';
import { ChevronRight } from 'lucide-react';

interface AgentPartyRowProps {
    agents: Agent[];
    onAgentClick?: (agent: Agent) => void;
}

export function AgentPartyRow({ agents, onAgentClick }: AgentPartyRowProps) {
    return (
        <div className="relative">
            {/* Section header */}
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-cinzel font-bold text-gold-300">
                    Your Agent Party
                </h2>
                <button className="text-sm text-gold-400 hover:text-gold-300 transition-colors flex items-center gap-1">
                    View All
                    <ChevronRight className="w-4 h-4" />
                </button>
            </div>

            {/* Horizontal scrollable container */}
            <div className="overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-gold-500 scrollbar-track-stone-900">
                <div className="flex gap-6 min-w-min">
                    {agents.map((agent, index) => (
                        <motion.div
                            key={agent.id}
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="flex-shrink-0"
                        >
                            <AgentPartyCard
                                agent={agent}
                                onClick={() => onAgentClick?.(agent)}
                            />
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
}

function AgentPartyCard({ agent, onClick }: { agent: Agent; onClick?: () => void }) {
    return (
        <motion.div
            whileHover={{ scale: 1.05, y: -8 }}
            whileTap={{ scale: 0.98 }}
            onClick={onClick}
            className="w-48 cursor-pointer group"
        >
            {/* Card */}
            <div
                className="relative rounded-2xl p-4 overflow-hidden transition-all duration-300"
                style={{
                    background: `linear-gradient(135deg, ${agent.color}20, ${agent.color}10)`,
                    border: `2px solid ${agent.color}40`,
                    boxShadow: `0 4px 12px ${agent.color}20`
                }}
            >
                {/* Glow on hover */}
                <motion.div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
                    style={{
                        boxShadow: `inset 0 0 40px ${agent.color}30`
                    }}
                />

                {/* Avatar */}
                <div className="relative mb-4">
                    <div
                        className="w-32 h-32 mx-auto rounded-full border-4 overflow-hidden transition-all duration-300"
                        style={{
                            borderColor: agent.color,
                            boxShadow: `0 0 20px ${agent.color}60`
                        }}
                    >
                        <Image
                            src={agent.avatar}
                            alt={agent.name}
                            width={128}
                            height={128}
                            className="w-full h-full object-cover"
                        />
                    </div>

                    {/* Breathing animation overlay */}
                    <motion.div
                        className="absolute inset-0 -z-10 rounded-full"
                        animate={{
                            scale: [1, 1.1, 1],
                            opacity: [0.3, 0.6, 0.3]
                        }}
                        transition={{
                            repeat: Infinity,
                            duration: 3,
                            ease: 'easeInOut'
                        }}
                        style={{
                            background: `radial-gradient(circle, ${agent.color}60, transparent)`
                        }}
                    />

                    {/* Level badge */}
                    <div
                        className="absolute -top-2 -right-2 w-10 h-10 rounded-full flex items-center justify-center font-cinzel font-bold text-sm"
                        style={{
                            background: `linear-gradient(135deg, ${agent.color}, ${agent.color}cc)`,
                            border: `2px solid ${agent.color}`,
                            boxShadow: `0 0 10px ${agent.color}80`,
                            color: '#0C0A09'
                        }}
                    >
                        {agent.level}
                    </div>
                </div>

                {/* Name */}
                <h3 className="text-center font-cinzel font-bold text-lg text-neutral-100 mb-1">
                    {agent.name.split(' ')[0]}
                </h3>

                {/* Role */}
                <p className="text-center text-xs text-neutral-400 mb-3">
                    {agent.role}
                </p>

                {/* Quick stats */}
                <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="text-center">
                        <div className="font-medium text-neutral-500">XP</div>
                        <div className="font-bold" style={{ color: agent.color }}>
                            {agent.experience}
                        </div>
                    </div>
                    <div className="text-center">
                        <div className="font-medium text-neutral-500">Tasks</div>
                        <div className="font-bold" style={{ color: agent.color }}>
                            {0}
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
