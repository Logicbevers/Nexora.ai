"use client";

import { motion } from 'framer-motion';

interface TypingIndicatorProps {
    agentColor?: string;
    agentName?: string;
}

export function TypingIndicator({ agentColor = '#D4AF37', agentName = 'Agent' }: TypingIndicatorProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="flex justify-start"
        >
            <div className="max-w-[80%]">
                <div
                    className="relative rounded-2xl rounded-tl-sm p-4 bg-neutral-800/90 border-2 shadow-lg"
                    style={{
                        borderColor: agentColor + '60',
                        backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence baseFrequency='0.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100' height='100' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E")`,
                    }}
                >
                    {/* Agent Name */}
                    <div className="mb-2">
                        <span
                            className="text-xs font-cinzel font-bold"
                            style={{ color: agentColor }}
                        >
                            {agentName}
                        </span>
                    </div>

                    {/* Bouncing Dots */}
                    <div className="flex gap-1.5">
                        {[0, 1, 2].map((i) => (
                            <motion.div
                                key={i}
                                animate={{
                                    y: [0, -8, 0],
                                    scale: [1, 1.2, 1]
                                }}
                                transition={{
                                    repeat: Infinity,
                                    duration: 0.8,
                                    delay: i * 0.15,
                                    ease: 'easeInOut'
                                }}
                                className="w-2 h-2 rounded-full"
                                style={{
                                    backgroundColor: agentColor,
                                    boxShadow: `0 0 8px ${agentColor}80`
                                }}
                            />
                        ))}
                    </div>

                    {/* Pulsing Glow */}
                    <motion.div
                        animate={{
                            opacity: [0.3, 0.6, 0.3]
                        }}
                        transition={{
                            repeat: Infinity,
                            duration: 1.5,
                            ease: 'easeInOut'
                        }}
                        className="absolute inset-0 rounded-2xl pointer-events-none"
                        style={{
                            background: `radial-gradient(circle at center, ${agentColor}20, transparent)`
                        }}
                    />
                </div>
            </div>
        </motion.div>
    );
}
