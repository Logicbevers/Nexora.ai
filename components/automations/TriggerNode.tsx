"use client";

import { motion } from 'framer-motion';
import { Trigger } from '@/lib/automations/types';
import { Zap, Calendar, UserPlus, AlertTriangle } from 'lucide-react';

interface TriggerNodeProps {
    trigger: Trigger;
    selected?: boolean;
    onClick?: () => void;
}

const iconMap: Record<string, any> = {
    Zap, Calendar, UserPlus, AlertTriangle
};

export function TriggerNode({ trigger, selected, onClick }: TriggerNodeProps) {
    const Icon = iconMap[trigger.icon] || Zap;

    return (
        <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onClick}
            className={`relative w-64 p-4 rounded-xl border-2 cursor-pointer transition-all duration-300 ${selected
                    ? 'bg-gold-500/20 border-gold-500 shadow-[0_0_30px_rgba(234,179,8,0.3)]'
                    : 'bg-stone-900 border-stone-700 hover:border-gold-500/50'
                }`}
        >
            {/* Hexagon Shape Decoration */}
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-6 h-6 bg-stone-900 border-2 border-gold-500 rotate-45 flex items-center justify-center z-10">
                <div className="w-2 h-2 bg-gold-500 rounded-full" />
            </div>

            <div className="flex items-center gap-4 mt-2">
                <div className={`p-3 rounded-lg ${selected ? 'bg-gold-500 text-stone-900' : 'bg-stone-800 text-stone-400'
                    }`}>
                    <Icon size={24} />
                </div>
                <div>
                    <h4 className={`font-cinzel font-bold ${selected ? 'text-gold-400' : 'text-stone-300'
                        }`}>
                        {trigger.name}
                    </h4>
                    <p className="text-xs text-stone-500 mt-1">
                        {trigger.type.toUpperCase()}
                    </p>
                </div>
            </div>

            {/* Connector Point (Bottom) */}
            <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-4 h-4 bg-stone-900 border-2 border-stone-600 rounded-full z-10" />
        </motion.div>
    );
}
