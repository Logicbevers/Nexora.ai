"use client";

import { useState } from 'react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { IntegrationGrid } from '@/components/integrations/IntegrationGrid';
import { SettingsPanel } from '@/components/integrations/SettingsPanel';
import { ToastContainer, ToastType } from '@/components/ui/Toast';
import { mockIntegrations } from '@/lib/integrations/mockData';
import { Integration, IntegrationSettings } from '@/lib/integrations/types';
import { Search } from 'lucide-react';
import { motion } from 'framer-motion';

interface Toast {
    id: string;
    type: ToastType;
    message: string;
}

export default function IntegrationsPage() {
    const [integrations, setIntegrations] = useState(mockIntegrations);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState<string>('all');
    const [selectedIntegration, setSelectedIntegration] = useState<Integration | null>(null);
    const [toasts, setToasts] = useState<Toast[]>([]);
    const [connectingId, setConnectingId] = useState<string | undefined>();

    const addToast = (type: ToastType, message: string) => {
        const id = Date.now().toString();
        setToasts([...toasts, { id, type, message }]);
    };

    const removeToast = (id: string) => {
        setToasts(toasts.filter(t => t.id !== id));
    };

    const filteredIntegrations = integrations.filter((integration) => {
        const matchesSearch =
            integration.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            integration.description.toLowerCase().includes(searchQuery.toLowerCase());

        const matchesCategory =
            selectedCategory === 'all' || integration.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    const handleConnect = async (id: string) => {
        const integration = integrations.find(i => i.id === id);
        if (!integration) return;

        setConnectingId(id);
        addToast('warning', `Connecting to ${integration.name}...`);

        // Simulate delay
        await new Promise(resolve => setTimeout(resolve, 1500));

        setIntegrations(integrations.map(int =>
            int.id === id
                ? {
                    ...int,
                    status: 'connected' as const,
                    connectedAt: new Date(),
                    lastSync: new Date(),
                    settings: {
                        enabled: true,
                        autoSync: true,
                        syncInterval: 15,
                        notifications: true
                    },
                    stats: {
                        apiCalls: 0,
                        dataSync: 0,
                        errors: 0
                    }
                }
                : int
        ));

        setConnectingId(undefined);
        addToast('success', `Successfully connected to ${integration.name}!`);
    };

    const handleDisconnect = (id: string) => {
        const integration = integrations.find(i => i.id === id);
        if (!integration) return;

        setIntegrations(integrations.map(int =>
            int.id === id
                ? {
                    ...int,
                    status: 'disconnected' as const,
                    connectedAt: undefined,
                    lastSync: undefined,
                    settings: undefined,
                    stats: undefined
                }
                : int
        ));

        addToast('success', `Disconnected from ${integration.name}`);
    };

    const handleSettings = (id: string) => {
        const integration = integrations.find(i => i.id === id);
        if (integration) {
            setSelectedIntegration(integration);
        }
    };

    const handleSaveSettings = (settings: IntegrationSettings) => {
        if (!selectedIntegration) return;

        setIntegrations(integrations.map(int =>
            int.id === selectedIntegration.id
                ? { ...int, settings }
                : int
        ));

        addToast('success', `Settings saved for ${selectedIntegration.name}`);
    };

    const connectedCount = integrations.filter(i => i.status === 'connected').length;
    const errorCount = integrations.filter(i => i.status === 'error').length;

    return (
        <DashboardLayout>
            <div className="max-w-7xl mx-auto px-4 py-8">
                {/* Toast notifications */}
                <ToastContainer toasts={toasts} onRemove={removeToast} />

                {/* Settings panel */}
                {selectedIntegration && (
                    <SettingsPanel
                        integration={selectedIntegration}
                        onSave={handleSaveSettings}
                        onClose={() => setSelectedIntegration(null)}
                    />
                )}

                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-8"
                >
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h1 className="font-cinzel text-4xl font-bold text-stone-300 mb-2">
                                Integrations
                            </h1>
                            <p className="text-stone-500">
                                Connect your favorite tools and services
                            </p>
                        </div>
                    </div>

                    {/* Search bar */}
                    <div className="relative mb-6">
                        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-500">
                            <Search size={20} />
                        </div>
                        <input
                            type="text"
                            placeholder="Search integrations..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-12 pr-4 py-4 bg-stone-800 border-2 border-gold-600/30 rounded-lg text-stone-300 placeholder-stone-500 focus:outline-none focus:ring-2 focus:ring-gold-500 focus:border-transparent transition-all"
                        />
                    </div>

                    {/* Category filters */}
                    <div className="flex gap-3 overflow-x-auto pb-2">
                        {['all', 'productivity', 'communication', 'crm', 'storage', 'other'].map((category) => (
                            <button
                                key={category}
                                onClick={() => setSelectedCategory(category)}
                                className={`px-4 py-2 rounded-lg font-semibold whitespace-nowrap transition-all ${selectedCategory === category
                                        ? 'bg-gradient-to-br from-gold-500 to-gold-700 text-stone-950'
                                        : 'bg-stone-800 text-stone-400 hover:bg-stone-700'
                                    }`}
                            >
                                {category.charAt(0).toUpperCase() + category.slice(1)}
                            </button>
                        ))}
                    </div>
                </motion.div>

                {/* Stats */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8"
                >
                    {[
                        { label: 'Total Integrations', value: integrations.length, color: 'from-blue-500 to-blue-700' },
                        { label: 'Connected', value: connectedCount, color: 'from-green-500 to-green-700' },
                        { label: 'Errors', value: errorCount, color: 'from-red-500 to-red-700' },
                    ].map((stat) => (
                        <div
                            key={stat.label}
                            className="p-4 bg-stone-800 border-2 border-gold-600/30 rounded-lg"
                        >
                            <div className={`inline-block px-3 py-1 bg-gradient-to-br ${stat.color} text-white font-bold rounded-full text-2xl mb-2`}>
                                {stat.value}
                            </div>
                            <p className="text-sm text-stone-500 font-medium">{stat.label}</p>
                        </div>
                    ))}
                </motion.div>

                {/* Integration grid */}
                <IntegrationGrid
                    integrations={filteredIntegrations}
                    onConnect={handleConnect}
                    onDisconnect={handleDisconnect}
                    onSettings={handleSettings}
                    connectingId={connectingId}
                />
            </div>
        </DashboardLayout>
    );
}
