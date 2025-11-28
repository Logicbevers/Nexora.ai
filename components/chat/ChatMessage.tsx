"use client";

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { Sparkles } from 'lucide-react';

interface ChatMessageProps {
    sender: 'user' | 'agent';
    content: string;
    timestamp: Date;
    agentColor?: string;
    agentName?: string;
    showSparkles?: boolean;
}

export function ChatMessage({
    sender,
    content,
    timestamp,
    agentColor = '#D4AF37',
    agentName = 'Agent',
    showSparkles = false
}: ChatMessageProps) {
    const isAgent = sender === 'agent';

    return (
        <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.3, type: 'spring', damping: 15 }}
            className={cn(
                'flex',
                isAgent ? 'justify-start' : 'justify-end'
            )}
        >
            <div className={cn(
                'relative max-w-[80%] group',
                isAgent ? 'mr-auto' : 'ml-auto'
            )}>
                {/* Parchment Message Bubble */}
                <div
                    className={cn(
                        'relative rounded-2xl p-4 shadow-lg transition-all duration-200',
                        isAgent
                            ? 'rounded-tl-sm bg-neutral-800/90 border-2'
                            : 'rounded-tr-sm bg-neutral-700/90 border-2 border-neutral-600'
                    )}
                    style={{
                        borderColor: isAgent ? agentColor + '60' : undefined,
                        backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence baseFrequency='0.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100' height='100' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E")`,
                    }}
                >
                    {/* Torn Edge Effect (SVG) */}
                    {isAgent && (
                        <svg
                            className="absolute -left-1 top-0 w-2 h-full"
                            viewBox="0 0 10 100"
                            preserveAspectRatio="none"
                        >
                            <path
                                d="M0,0 L10,0 L10,20 L5,25 L10,30 L10,50 L5,55 L10,60 L10,80 L5,85 L10,90 L10,100 L0,100 Z"
                                fill="currentColor"
                                className="text-neutral-800/90"
                                style={{ filter: 'drop-shadow(0 0 2px rgba(0,0,0,0.3))' }}
                            />
                        </svg>
                    )}

                    {/* Wax Seal for Agent Messages */}
                    {isAgent && (
                        <div
                            className="absolute -top-3 -right-3 w-8 h-8 rounded-full flex items-center justify-center shadow-lg"
                            style={{
                                background: `radial-gradient(circle, ${agentColor}, ${agentColor}CC)`,
                                border: `2px solid ${agentColor}40`
                            }}
                        >
                            <Sparkles className="w-4 h-4 text-stone-950" />
                        </div>
                    )}

                    {/* Agent Name (for agent messages) */}
                    {isAgent && (
                        <div className="mb-2 flex items-center gap-2">
                            <span
                                className="text-xs font-cinzel font-bold"
                                style={{ color: agentColor }}
                            >
                                {agentName}
                            </span>
                        </div>
                    )}

                    {/* Message Content */}
                    <p className="text-neutral-100 leading-relaxed whitespace-pre-wrap">
                        {content}
                    </p>

                    {/* Timestamp */}
                    <div className="mt-2 flex items-center justify-end gap-2">
                        <span className="text-xs text-neutral-500">
                            {timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                    </div>

                    {/* Quill Signature for User Messages */}
                    {!isAgent && (
                        <div className="absolute -bottom-2 -right-2 text-neutral-600">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M21 2l-2 2-1.5-1.5L19 1l2 1zM3.5 20.5l6-6L11 16l-6 6-1.5-1.5zM15 9l-6 6-1.5-1.5 6-6L15 9z" />
                            </svg>
                        </div>
                    )}

                    {/* Sparkle Indicator */}
                    {showSparkles && isAgent && (
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: [0, 1.2, 1] }}
                            className="absolute -top-2 -left-2"
                        >
                            <Sparkles
                                className="w-5 h-5"
                                style={{ color: agentColor }}
                            />
                        </motion.div>
                    )}
                </div>
            </div>
        </motion.div>
    );
}
