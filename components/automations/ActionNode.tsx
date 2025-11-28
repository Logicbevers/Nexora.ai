"use client";

import { motion } from 'framer-motion';
import { Action } from '@/lib/automations/types';
import { Mail, MessageSquare, FileText, Bell, Clock } from 'lucide-react';

interface ActionNodeProps {
    action: Action;
    selected?: boolean;
    onClick?: () => void;
    isLast?: boolean;
}

const iconMap: Record<string, any> = {
    Mail, MessageSquare, FileText, Bell, Clock
};

export function ActionNode({ action, selected, onClick, isLast }: ActionNodeProps) {
    const Icon = iconMap[action.icon] || Mail;

    return (
        <div className="flex flex-col items-center">
            {/* Connector Line (Top) */}
            <div className="w-0.5 h-8 bg-gradient-to-b from-stone-600 to-stone-600/50" />

            <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onClick}
                className={`relative w-64 p-4 rounded-lg border-2 cursor-pointer transition-all duration-300 ${selected
                        ? 'bg-purple-500/20 border-purple-500 shadow-[0_0_30px_rgba(168,85,247,0.3)]'
                        : 'bg-stone-900 border-stone-700 hover:border-purple-500/50'
                    }`}
            >
                <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-lg ${selected ? 'bg-purple-500 text-white' : 'bg-stone-800 text-stone-400'
                        }`}>
                        <Icon size={24} />
                    </div>
                    <div>
                        <h4 className={`font-cinzel font-bold ${selected ? 'text-purple-400' : 'text-stone-300'
                            }`}>
                            {action.name}
                        </h4>
                        <p className="text-xs text-stone-500 mt-1">
                            {action.type.toUpperCase()}
                        </p>
                    </div>
                </div>

                {/* Connector Point (Bottom - only if not last) */}
                {!isLast && (
                    <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-3 h-3 bg-stone-900 border-2 border-stone-600 rounded-full z-10" />
                )}
            </motion.div>
        </div>
    );
}
