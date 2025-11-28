"use client";

import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

export type TaskPriority = 'high' | 'medium' | 'low';

interface TaskCardProps {
    id: string;
    title: string;
    description: string;
    priority: TaskPriority;
    assignedTo?: string;
    dueDate?: Date;
    status: 'todo' | 'in-progress' | 'completed';
    agentColor?: string;
    onDragStart?: () => void;
    onDragEnd?: () => void;
}

const priorityConfig = {
    high: {
        color: '#E63946',
        label: 'High Priority',
        icon: '🚩' // War banner
    },
    medium: {
        color: '#D4AF37',
        label: 'Medium Priority',
        icon: '⚔️' // Crossed swords
    },
    low: {
        color: '#2A9D8F',
        label: 'Low Priority',
        icon: '🏳️' // Pennant
    }
};

export function TaskCard({
    id,
    title,
    description,
    priority,
    assignedTo,
    dueDate,
    status,
    agentColor = '#D4AF37',
    onDragStart,
    onDragEnd
}: TaskCardProps) {
    const config = priorityConfig[priority];

    return (
        <motion.div
            layout
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            whileHover={{ scale: 1.02, y: -2 }}
            draggable
            onDragStart={onDragStart}
            onDragEnd={onDragEnd}
            className={cn(
                "relative bg-neutral-900/80 backdrop-blur-sm border-2 rounded-xl p-4 cursor-grab active:cursor-grabbing",
                "transition-all duration-200 group"
            )}
            style={{
                borderColor: config.color + '40',
                boxShadow: `0 2px 10px ${config.color}20`
            }}
        >
            {/* Stone Texture */}
            <div className="absolute inset-0 opacity-5 bg-cover bg-center rounded-xl pointer-events-none"
                style={{ backgroundImage: `url(${'/api/placeholder/300/200'})` }}
            />

            {/* Priority Banner */}
            <div
                className="absolute -top-3 -right-3 w-12 h-12 rounded-full flex items-center justify-center text-2xl shadow-lg"
                style={{
                    background: `radial-gradient(circle, ${config.color}, ${config.color}CC)`,
                    border: `2px solid ${config.color}40`
                }}
            >
                {config.icon}
            </div>

            {/* Content */}
            <div className="relative z-10">
                {/* Title */}
                <h3 className="font-cinzel font-bold text-neutral-100 mb-2 pr-8">
                    {title}
                </h3>

                {/* Description */}
                <p className="text-sm text-neutral-400 mb-4 line-clamp-2">
                    {description}
                </p>

                {/* Meta Info */}
                <div className="flex items-center justify-between text-xs">
                    {assignedTo && (
                        <div className="flex items-center gap-2">
                            <div
                                className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold"
                                style={{
                                    background: `linear-gradient(135deg, ${agentColor}, ${agentColor}CC)`,
                                    color: '#0C0A09'
                                }}
                            >
                                {assignedTo.charAt(0)}
                            </div>
                            <span className="text-neutral-500">{assignedTo}</span>
                        </div>
                    )}

                    {dueDate && (
                        <span className="text-neutral-500">
                            {dueDate.toLocaleDateString()}
                        </span>
                    )}
                </div>

                {/* Status Badge */}
                <div className="mt-3 inline-flex items-center gap-1.5 px-2 py-1 rounded-full text-xs font-medium"
                    style={{
                        background: `${config.color}20`,
                        color: config.color
                    }}
                >
                    <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: config.color }} />
                    {status.replace('-', ' ')}
                </div>
            </div>

            {/* Drag Handle Indicator */}
            <div className="absolute left-2 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="flex flex-col gap-1">
                    <div className="w-1 h-1 rounded-full bg-neutral-600" />
                    <div className="w-1 h-1 rounded-full bg-neutral-600" />
                    <div className="w-1 h-1 rounded-full bg-neutral-600" />
                </div>
            </div>
        </motion.div>
    );
}
