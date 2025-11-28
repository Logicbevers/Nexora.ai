"use client";

import { motion } from 'framer-motion';
import { Integration } from '@/lib/integrations/types';
import { IntegrationCard } from './IntegrationCard';

interface IntegrationGridProps {
    integrations: Integration[];
    onConnect: (id: string) => void;
    onDisconnect: (id: string) => void;
    onSettings: (id: string) => void;
    connectingId?: string;
}

export function IntegrationGrid({ integrations, onConnect, onDisconnect, onSettings, connectingId }: IntegrationGridProps) {
    if (integrations.length === 0) {
        return (
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center py-20"
            >
                <div className="max-w-md mx-auto">
                    <div className="w-32 h-32 mx-auto mb-6 bg-gradient-to-br from-stone-700 to-stone-800 rounded-full flex items-center justify-center border-2 border-gold-600">
                        <svg
                            className="w-16 h-16 text-gold-500"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M13 10V3L4 14h7v7l9-11h-7z"
                            />
                        </svg>
                    </div>
                    <h3 className="font-cinzel text-2xl font-bold text-stone-300 mb-2">
                        No Integrations Found
                    </h3>
                    <p className="text-stone-500">
                        Try adjusting your search or filters to find integrations.
                    </p>
                </div>
            </motion.div>
        );
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {integrations.map((integration, index) => (
                <motion.div
                    key={integration.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                >
                    <IntegrationCard
                        integration={integration}
                        onConnect={() => onConnect(integration.id)}
                        onDisconnect={() => onDisconnect(integration.id)}
                        onSettings={() => onSettings(integration.id)}
                        isConnecting={connectingId === integration.id}
                    />
                </motion.div>
            ))}
        </div>
    );
}
