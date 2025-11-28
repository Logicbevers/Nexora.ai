"use client";

import { motion } from 'framer-motion';
import { ParticleBackground } from '@/components/effects/ParticleBackground';
import { Shield, Sparkles, Swords } from 'lucide-react';
import { AGENT_CONFIGS, AgentType } from '@/types/agent';

export function LandingHero() {
    const agentTypes = [
        AgentType.BUSINESS_DEVELOPMENT,
        AgentType.CUSTOMER_SUPPORT,
        AgentType.SOCIAL_MEDIA,
        AgentType.DATA_ANALYST,
        AgentType.EMAIL_MARKETING
    ];
    const agents = agentTypes.map(type => AGENT_CONFIGS[type]);

    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
            {/* Parchment/Stone Texture Background */}
            <div className="absolute inset-0 bg-stone-950" />
            <div
                className="absolute inset-0 opacity-30"
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='200' height='200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23noise)' opacity='0.5'/%3E%3C/svg%3E")`,
                    backgroundSize: '200px 200px'
                }}
            />

            {/* Epic gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-amber-900/20 via-stone-900/50 to-stone-950" />

            <ParticleBackground colors={['#D4AF37']} density={30} />

            {/* Radial Glow Effects */}
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl" />

            <div className="relative z-10 max-w-7xl mx-auto px-4 py-20">
                {/* Logo - Centered at top */}
                <motion.div
                    initial={{ opacity: 0, y: -30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="flex items-center justify-center gap-3 mb-12"
                >
                    <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-gold-500 to-gold-700 flex items-center justify-center shadow-2xl relative">
                        <Shield className="w-10 h-10 text-stone-950" />
                        <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-white/20 to-transparent" />
                    </div>
                    <h1 className="text-4xl font-cinzel font-bold text-gold-400">
                        Nexora.ai
                    </h1>
                </motion.div>

                {/* Main Content */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-12">
                    {/* Left Side - Text Content */}
                    <div className="text-center lg:text-left">
                        <motion.h2
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="text-5xl md:text-6xl xl:text-7xl font-cinzel font-bold mb-6 leading-tight"
                            style={{
                                background: 'linear-gradient(135deg, #D4AF37, #FFD700, #FFA500)',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                                backgroundClip: 'text',
                                filter: 'drop-shadow(0 0 30px rgba(212, 175, 55, 0.4))'
                            }}
                        >
                            Build Your Legendary AI Team
                        </motion.h2>

                        <motion.p
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, delay: 0.4 }}
                            className="text-xl md:text-2xl text-amber-100/90 font-light italic mb-8"
                        >
                            Business magic for everyone, powered by agents
                        </motion.p>

                        {/* CTA Button */}
                        <motion.button
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.6, delay: 0.6 }}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-8 py-4 bg-gradient-to-br from-gold-500 to-gold-700 text-stone-950 font-cinzel font-bold text-xl rounded-xl shadow-2xl hover:shadow-gold-500/50 transition-all"
                        >
                            <div className="flex items-center gap-2">
                                <Shield className="w-6 h-6" />
                                Deploy Your Agents
                                <Sparkles className="w-6 h-6" />
                            </div>
                        </motion.button>
                    </div>

                    {/* Right Side - Agent Avatars */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="flex items-center justify-center lg:justify-end gap-6 flex-wrap"
                    >
                        {agents.map((agent, index) => (
                            <motion.div
                                key={agent.type}
                                initial={{ opacity: 0, y: 50, scale: 0.5 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                transition={{
                                    type: 'spring',
                                    damping: 12,
                                    stiffness: 100,
                                    delay: 0.8 + index * 0.1
                                }}
                                whileHover={{
                                    scale: 1.15,
                                    y: -10,
                                    transition: { duration: 0.3 }
                                }}
                                className="relative group cursor-pointer"
                            >
                                <div
                                    className="w-28 h-28 md:w-36 md:h-36 rounded-full border-4 flex items-center justify-center relative overflow-hidden transition-all duration-300"
                                    style={{
                                        borderColor: agent.color,
                                        background: `linear-gradient(135deg, ${agent.color}40, ${agent.color}20)`,
                                        boxShadow: `0 0 30px ${agent.color}60`
                                    }}
                                >
                                    <img
                                        src={agent.avatar}
                                        alt={agent.name}
                                        className="w-full h-full object-cover"
                                    />
                                    <motion.div
                                        className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100"
                                        animate={{ rotate: [0, 360] }}
                                        transition={{ repeat: Infinity, duration: 4, ease: 'linear' }}
                                    >
                                        <Sparkles className="w-10 h-10" style={{ color: agent.color }} />
                                    </motion.div>
                                </div>
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    whileHover={{ opacity: 1 }}
                                    className="absolute -bottom-10 left-1/2 -translate-x-1/2 whitespace-nowrap"
                                >
                                    <span
                                        className="text-sm font-cinzel font-bold px-3 py-1 rounded-full"
                                        style={{
                                            background: `${agent.color}30`,
                                            color: agent.color,
                                            border: `2px solid ${agent.color}60`
                                        }}
                                    >
                                        {agent.name}
                                    </span>
                                </motion.div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>

                {/* Decorative Divider */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1.4 }}
                    className="flex items-center justify-center gap-4 mt-16"
                >
                    <div className="h-px w-24 bg-gradient-to-r from-transparent to-gold-500/50" />
                    <Swords className="w-8 h-8 text-gold-400" />
                    <div className="h-px w-24 bg-gradient-to-l from-transparent to-gold-500/50" />
                </motion.div>
            </div>
        </section>
    );
}
