"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Integration, IntegrationSettings } from '@/lib/integrations/types';
import { X, Save, ToggleLeft, ToggleRight } from 'lucide-react';

interface SettingsPanelProps {
    integration: Integration;
    onSave: (settings: IntegrationSettings) => void;
    onClose: () => void;
}

export function SettingsPanel({ integration, onSave, onClose }: SettingsPanelProps) {
    const [settings, setSettings] = useState<IntegrationSettings>(
        integration.settings || {
            enabled: true,
            autoSync: true,
            syncInterval: 15,
            notifications: true
        }
    );

    const handleSave = () => {
        onSave(settings);
        onClose();
    };

    const toggleSetting = (key: keyof IntegrationSettings) => {
        setSettings({ ...settings, [key]: !settings[key] });
    };

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4"
                onClick={onClose}
            >
                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.9, opacity: 0 }}
                    onClick={(e) => e.stopPropagation()}
                    className="relative max-w-2xl w-full bg-gradient-to-br from-amber-50 via-amber-100 to-amber-50 rounded-lg border-2 border-gold-600 shadow-2xl overflow-hidden"
                    style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence baseFrequency='0.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100' height='100' filter='url(%23noise)' opacity='0.05'/%3E%3C/svg%3E")`,
                    }}
                >
                    {/* Torn edge effect (top) */}
                    <svg className="absolute top-0 left-0 right-0 h-6" viewBox="0 0 400 24" preserveAspectRatio="none">
                        <path
                            d="M0,12 Q10,16 20,12 T40,12 T60,12 T80,12 T100,12 T120,12 T140,12 T160,12 T180,12 T200,12 T220,12 T240,12 T260,12 T280,12 T300,12 T320,12 T340,12 T360,12 T380,12 T400,12 L400,0 L0,0 Z"
                            fill="#B8941F"
                            opacity="0.3"
                        />
                    </svg>

                    {/* Header */}
                    <div className="relative p-6 pt-10 border-b-2 border-gold-600/30">
                        <button
                            onClick={onClose}
                            className="absolute top-4 right-4 p-2 hover:bg-stone-200 rounded-lg transition-colors"
                        >
                            <X size={20} className="text-stone-700" />
                        </button>

                        <h2 className="font-cinzel text-2xl font-bold text-stone-900">
                            {integration.name} Settings
                        </h2>
                        <p className="text-stone-600 text-sm mt-1">
                            Configure how this integration works with your account
                        </p>
                    </div>

                    {/* Settings */}
                    <div className="p-6 space-y-6">
                        {/* Enable/Disable */}
                        <div className="flex items-center justify-between p-4 bg-white/50 rounded-lg border border-stone-300">
                            <div>
                                <h3 className="font-semibold text-stone-900">Enable Integration</h3>
                                <p className="text-sm text-stone-600">Allow this integration to sync data</p>
                            </div>
                            <button
                                onClick={() => toggleSetting('enabled')}
                                className="relative"
                            >
                                {settings.enabled ? (
                                    <ToggleRight size={48} className="text-green-600" />
                                ) : (
                                    <ToggleLeft size={48} className="text-gray-400" />
                                )}
                            </button>
                        </div>

                        {/* Auto Sync */}
                        <div className="flex items-center justify-between p-4 bg-white/50 rounded-lg border border-stone-300">
                            <div>
                                <h3 className="font-semibold text-stone-900">Auto Sync</h3>
                                <p className="text-sm text-stone-600">Automatically sync data at regular intervals</p>
                            </div>
                            <button
                                onClick={() => toggleSetting('autoSync')}
                                className="relative"
                            >
                                {settings.autoSync ? (
                                    <ToggleRight size={48} className="text-green-600" />
                                ) : (
                                    <ToggleLeft size={48} className="text-gray-400" />
                                )}
                            </button>
                        </div>

                        {/* Sync Interval */}
                        {settings.autoSync && (
                            <div className="p-4 bg-white/50 rounded-lg border border-stone-300">
                                <h3 className="font-semibold text-stone-900 mb-2">Sync Interval</h3>
                                <p className="text-sm text-stone-600 mb-3">How often to sync data (in minutes)</p>
                                <input
                                    type="number"
                                    value={settings.syncInterval || 15}
                                    onChange={(e) => setSettings({ ...settings, syncInterval: parseInt(e.target.value) })}
                                    min="5"
                                    max="1440"
                                    className="w-full px-4 py-2 bg-white border-2 border-gold-600/30 rounded-lg text-stone-900 focus:outline-none focus:ring-2 focus:ring-gold-500"
                                />
                            </div>
                        )}

                        {/* Notifications */}
                        <div className="flex items-center justify-between p-4 bg-white/50 rounded-lg border border-stone-300">
                            <div>
                                <h3 className="font-semibold text-stone-900">Notifications</h3>
                                <p className="text-sm text-stone-600">Receive notifications about sync status</p>
                            </div>
                            <button
                                onClick={() => toggleSetting('notifications')}
                                className="relative"
                            >
                                {settings.notifications ? (
                                    <ToggleRight size={48} className="text-green-600" />
                                ) : (
                                    <ToggleLeft size={48} className="text-gray-400" />
                                )}
                            </button>
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="p-6 border-t-2 border-gold-600/30 flex justify-end gap-3">
                        <button
                            onClick={onClose}
                            className="px-6 py-3 bg-stone-300 text-stone-700 font-semibold rounded-lg hover:bg-stone-400 transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            onClick={handleSave}
                            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-br from-gold-500 to-gold-700 text-stone-950 font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all hover:scale-105"
                        >
                            <Save size={16} />
                            <span>Save Settings</span>
                        </button>
                    </div>

                    {/* Torn edge effect (bottom) */}
                    <svg className="absolute bottom-0 left-0 right-0 h-6" viewBox="0 0 400 24" preserveAspectRatio="none">
                        <path
                            d="M0,12 Q10,8 20,12 T40,12 T60,12 T80,12 T100,12 T120,12 T140,12 T160,12 T180,12 T200,12 T220,12 T240,12 T260,12 T280,12 T300,12 T320,12 T340,12 T360,12 T380,12 T400,12 L400,24 L0,24 Z"
                            fill="#B8941F"
                            opacity="0.3"
                        />
                    </svg>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
}
