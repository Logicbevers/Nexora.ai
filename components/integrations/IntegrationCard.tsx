"use client";

import { motion } from 'framer-motion';
import { Integration } from '@/lib/integrations/types';
import { StatusBadge } from './StatusBadge';
import { Settings, Clock } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

interface IntegrationCardProps {
    integration: Integration;
    onConnect: () => void;
    onDisconnect: () => void;
    onSettings: () => void;
    isConnecting?: boolean;
}

export function IntegrationCard({ integration, onConnect, onDisconnect, onSettings, isConnecting = false }: IntegrationCardProps) {
    const isConnected = integration.status === 'connected';
    const hasError = integration.status === 'error';

    return (
        <motion.div
            className="relative group"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -8, transition: { duration: 0.2 } }}
        >
            {/* Stone card */}
            <div
                className="relative h-full bg-gradient-to-br from-stone-700 via-stone-800 to-stone-700 rounded-lg border-2 border-gold-600 shadow-xl overflow-hidden"
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence baseFrequency='0.65' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100' height='100' filter='url(%23noise)' opacity='0.15'/%3E%3C/svg%3E")`,
                }}
            >
                {/* Decorative top edge */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-gold-500 to-transparent opacity-50" />

                {/* Status badge (top-right) */}
                <div className="absolute top-3 right-3 z-10">
                    <StatusBadge status={integration.status} size="sm" />
                </div>

                {/* Settings button (top-left, only if connected) */}
                {isConnected && (
                    <button
                        onClick={onSettings}
                        className="absolute top-3 left-3 z-10 p-2 bg-stone-900/50 rounded-lg hover:bg-stone-900/70 transition-colors"
                    >
                        <Settings size={16} className="text-gold-400" />
                    </button>
                )}

                {/* Content */}
                <div className="p-6 pt-12 flex flex-col items-center text-center h-full">
                    {/* Logo placeholder */}
                    <div className="w-20 h-20 mb-4 rounded-lg bg-gradient-to-br from-stone-600 to-stone-700 flex items-center justify-center border-2 border-gold-600/30">
                        <span className="text-3xl font-bold text-gold-400">
                            {integration.name.charAt(0)}
                        </span>
                    </div>

                    {/* Name */}
                    <h3 className="font-cinzel font-bold text-xl text-stone-100 mb-2">
                        {integration.name}
                    </h3>

                    {/* Description */}
                    <p className="text-stone-400 text-sm mb-4 line-clamp-2 flex-grow">
                        {integration.description}
                    </p>

                    {/* Last sync (if connected) */}
                    {isConnected && integration.lastSync && (
                        <div className="flex items-center gap-1 text-xs text-stone-500 mb-4">
                            <Clock size={12} />
                            <span>Synced {formatDistanceToNow(integration.lastSync, { addSuffix: true })}</span>
                        </div>
                    )}

                    {/* Error message */}
                    {hasError && (
                        <div className="mb-4 px-3 py-2 bg-red-900/30 border border-red-600/50 rounded text-xs text-red-400">
                            Connection error - check settings
                        </div>
                    )}

                    {/* Connect/Disconnect button */}
                    <button
                        onClick={isConnected ? onDisconnect : onConnect}
                        disabled={isConnecting}
                        className={`w-full py-3 rounded-lg font-semibold transition-all hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center gap-2 ${isConnected
                                ? 'bg-gradient-to-br from-red-500 to-red-700 text-white hover:shadow-lg hover:shadow-red-500/50'
                                : 'bg-gradient-to-br from-gold-500 to-gold-700 text-stone-950 hover:shadow-lg hover:shadow-gold-500/50'
                            }`}
                    >
                        {isConnecting && (
                            <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                        )}
                        <span>{isConnecting ? 'Connecting...' : (isConnected ? 'Disconnect' : 'Connect')}</span>
                    </button>

                    {/* Stats (if connected) */}
                    {isConnected && integration.stats && (
                        <div className="mt-4 pt-4 border-t border-stone-600 w-full grid grid-cols-3 gap-2 text-center">
                            <div>
                                <div className="text-xs text-stone-500">API Calls</div>
                                <div className="text-sm font-bold text-stone-300">{integration.stats.apiCalls}</div>
                            </div>
                            <div>
                                <div className="text-xs text-stone-500">Synced</div>
                                <div className="text-sm font-bold text-stone-300">{integration.stats.dataSync}</div>
                            </div>
                            <div>
                                <div className="text-xs text-stone-500">Errors</div>
                                <div className={`text-sm font-bold ${integration.stats.errors > 0 ? 'text-red-400' : 'text-green-400'}`}>
                                    {integration.stats.errors}
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Decorative bottom edge */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-gold-500 to-transparent opacity-50" />
            </div>

            {/* Hover glow effect */}
            <motion.div
                className="absolute inset-0 rounded-lg pointer-events-none"
                animate={{
                    boxShadow: [
                        '0 0 20px rgba(212, 175, 55, 0)',
                        '0 0 30px rgba(212, 175, 55, 0.3)',
                        '0 0 20px rgba(212, 175, 55, 0)'
                    ]
                }}
                transition={{
                    repeat: Infinity,
                    duration: 3,
                    ease: 'easeInOut'
                }}
            />
        </motion.div>
    );
}
