"use client";

import { Workflow } from '@/lib/automations/types';
import { motion } from 'framer-motion';
import { Play, Pause, Clock, Zap, Mail, MessageSquare, FileText, AlertTriangle, MoreVertical, Calendar, UserPlus, Bell } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

interface WorkflowCardProps {
    workflow: Workflow;
    onToggle: (id: string) => void;
    onEdit: (id: string) => void;
}

const iconMap: Record<string, any> = {
    Clock, Zap, Mail, MessageSquare, FileText, AlertTriangle, Calendar, UserPlus, Bell
};

export function WorkflowCard({ workflow, onToggle, onEdit }: WorkflowCardProps) {
    const TriggerIcon = iconMap[workflow.trigger.icon] || Zap;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -5 }}
            className={`relative group overflow-hidden rounded-xl border-2 transition-all duration-300 ${workflow.status === 'active'
                    ? 'border-gold-500/50 shadow-lg shadow-gold-500/10'
                    : 'border-stone-700 shadow-none'
                }`}
        >
            {/* Background Texture */}
            <div className="absolute inset-0 bg-stone-900"
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence baseFrequency='0.6' numOctaves='3' type='fractalNoise'/%3E%3C/filter%3E%3Crect width='100' height='100' filter='url(%23noise)' opacity='0.05'/%3E%3C/svg%3E")`,
                }}
            />

            {/* Status Glow */}
            {workflow.status === 'active' && (
                <div className="absolute top-0 right-0 w-32 h-32 bg-gold-500/10 blur-3xl rounded-full -translate-y-1/2 translate-x-1/2" />
            )}

            <div className="relative p-6">
                {/* Header */}
                <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-3">
                        <div className={`p-3 rounded-lg border ${workflow.status === 'active'
                                ? 'bg-gold-500/10 border-gold-500/30 text-gold-400'
                                : 'bg-stone-800 border-stone-700 text-stone-500'
                            }`}>
                            <TriggerIcon size={24} />
                        </div>
                        <div>
                            <h3 className={`font-cinzel font-bold text-lg ${workflow.status === 'active' ? 'text-stone-200' : 'text-stone-500'
                                }`}>
                                {workflow.name}
                            </h3>
                            <p className="text-xs text-stone-500 font-mono mt-1">
                                ID: {workflow.id}
                            </p>
                        </div>
                    </div>

                    <button
                        onClick={() => onEdit(workflow.id)}
                        className="p-2 text-stone-500 hover:text-gold-400 transition-colors"
                    >
                        <MoreVertical size={20} />
                    </button>
                </div>

                {/* Description */}
                <p className="text-stone-400 text-sm mb-6 line-clamp-2 h-10">
                    {workflow.description}
                </p>

                {/* Flow Visualization (Mini) */}
                <div className="flex items-center gap-2 mb-6 text-stone-600">
                    <div className="flex items-center gap-2 text-xs font-semibold bg-stone-800 px-2 py-1 rounded border border-stone-700">
                        <TriggerIcon size={12} />
                        <span>Trigger</span>
                    </div>
                    <div className="h-px w-4 bg-stone-700" />
                    {workflow.actions.slice(0, 2).map((action, i) => {
                        const ActionIcon = iconMap[action.icon] || Zap;
                        return (
                            <div key={i} className="flex items-center gap-2">
                                <div className="flex items-center gap-2 text-xs font-semibold bg-stone-800 px-2 py-1 rounded border border-stone-700">
                                    <ActionIcon size={12} />
                                    <span>{action.type}</span>
                                </div>
                                {i < workflow.actions.length - 1 && (
                                    <div className="h-px w-4 bg-stone-700" />
                                )}
                            </div>
                        );
                    })}
                    {workflow.actions.length > 2 && (
                        <>
                            <div className="h-px w-4 bg-stone-700" />
                            <div className="text-xs text-stone-500">+{workflow.actions.length - 2}</div>
                        </>
                    )}
                </div>

                {/* Footer Stats */}
                <div className="flex items-center justify-between pt-4 border-t border-stone-800">
                    <div className="flex gap-4 text-xs text-stone-500">
                        <span className="flex items-center gap-1">
                            <Play size={12} />
                            {workflow.stats.runs} runs
                        </span>
                        <span className="flex items-center gap-1">
                            <Clock size={12} />
                            {workflow.lastRun ? formatDistanceToNow(workflow.lastRun, { addSuffix: true }) : 'Never'}
                        </span>
                    </div>

                    {/* Toggle Switch */}
                    <button
                        onClick={() => onToggle(workflow.id)}
                        className={`relative w-12 h-6 rounded-full transition-colors duration-300 focus:outline-none ${workflow.status === 'active' ? 'bg-gold-600' : 'bg-stone-700'
                            }`}
                    >
                        <div
                            className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-white shadow-md transform transition-transform duration-300 ${workflow.status === 'active' ? 'translate-x-6' : 'translate-x-0'
                                }`}
                        />
                    </button>
                </div>
            </div>
        </motion.div>
    );
}
