"use client";

import { motion } from 'framer-motion';
import { CheckCircle, Clock, Zap, Award, TrendingUp } from 'lucide-react';

interface TimelineEvent {
    id: string;
    type: 'task' | 'achievement' | 'milestone' | 'level-up';
    title: string;
    description: string;
    timestamp: Date;
    agentName?: string;
    agentColor?: string;
}

const eventIcons = {
    task: CheckCircle,
    achievement: Award,
    milestone: TrendingUp,
    'level-up': Zap
};

const eventColors = {
    task: '#2A9D8F',
    achievement: '#FFD700',
    milestone: '#457B9D',
    'level-up': '#E63946'
};

interface TimelineViewProps {
    events: TimelineEvent[];
}

export function TimelineView({ events }: TimelineViewProps) {
    return (
        <div className="relative">
            {/* Vertical Line */}
            <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-gold-500 via-gold-600 to-transparent" />

            {/* Events */}
            <div className="space-y-6">
                {events.map((event, index) => {
                    const IconComponent = eventIcons[event.type];
                    const color = eventColors[event.type];

                    return (
                        <motion.div
                            key={event.id}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="relative pl-16 group"
                        >
                            {/* Scroll Marker */}
                            <div
                                className="absolute left-0 w-12 h-12 rounded-full flex items-center justify-center shadow-lg transition-transform group-hover:scale-110"
                                style={{
                                    background: `radial-gradient(circle, ${color}, ${color}CC)`,
                                    border: `3px solid ${color}40`,
                                    boxShadow: `0 0 20px ${color}60`
                                }}
                            >
                                <IconComponent className="w-6 h-6 text-stone-950" />
                            </div>

                            {/* Event Card */}
                            <motion.div
                                whileHover={{ scale: 1.02, x: 4 }}
                                className="bg-neutral-900/80 backdrop-blur-sm border-2 rounded-xl p-4 transition-all duration-200"
                                style={{
                                    borderColor: color + '40',
                                    boxShadow: `0 2px 10px ${color}20`
                                }}
                            >
                                {/* Parchment Texture */}
                                <div className="absolute inset-0 opacity-5 bg-cover bg-center rounded-xl pointer-events-none"
                                    style={{ backgroundImage: `url(${'/api/placeholder/400/100'})` }}
                                />

                                <div className="relative z-10">
                                    {/* Header */}
                                    <div className="flex items-start justify-between mb-2">
                                        <div className="flex-1">
                                            <h3 className="font-cinzel font-bold text-neutral-100 mb-1">
                                                {event.title}
                                            </h3>
                                            <p className="text-sm text-neutral-400">
                                                {event.description}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Footer */}
                                    <div className="flex items-center justify-between mt-3 text-xs text-neutral-500">
                                        {event.agentName && (
                                            <div className="flex items-center gap-2">
                                                <div
                                                    className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold"
                                                    style={{
                                                        background: `linear-gradient(135deg, ${event.agentColor}, ${event.agentColor}CC)`,
                                                        color: '#0C0A09'
                                                    }}
                                                >
                                                    {event.agentName.charAt(0)}
                                                </div>
                                                <span style={{ color: event.agentColor }}>{event.agentName}</span>
                                            </div>
                                        )}

                                        <div className="flex items-center gap-1">
                                            <Clock className="w-3 h-3" />
                                            <span>{event.timestamp.toLocaleString()}</span>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        </motion.div>
                    );
                })}
            </div>
        </div>
    );
}
