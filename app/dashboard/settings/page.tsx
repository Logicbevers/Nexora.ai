"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, Save, Bell, Lock, Palette, Globe } from 'lucide-react';

export default function SettingsPage() {
    const [notifications, setNotifications] = useState(true);
    const [soundEffects, setSoundEffects] = useState(false);
    const [autoSave, setAutoSave] = useState(true);

    return (
        <div className="min-h-screen p-8">
            {/* Header */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-8"
            >
                <h1 className="text-4xl font-cinzel font-bold text-gold-300 mb-2 flex items-center gap-3">
                    <Shield className="w-10 h-10" />
                    Guild Settings
                </h1>
                <p className="text-neutral-400">
                    Customize your command center preferences
                </p>
            </motion.div>

            {/* Settings Sections */}
            <div className="max-w-4xl space-y-6">
                {/* Notifications */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="bg-neutral-900/80 backdrop-blur-sm border border-gold-500/20 rounded-2xl p-6"
                >
                    <h2 className="text-2xl font-cinzel font-bold text-neutral-100 mb-6 flex items-center gap-2">
                        <Bell className="w-6 h-6 text-gold-400" />
                        Notifications
                    </h2>

                    <div className="space-y-4">
                        <ShieldToggle
                            label="Enable Notifications"
                            description="Receive alerts for agent activities and milestones"
                            checked={notifications}
                            onChange={setNotifications}
                            color="#D4AF37"
                        />
                        <ShieldToggle
                            label="Sound Effects"
                            description="Play audio feedback for actions and celebrations"
                            checked={soundEffects}
                            onChange={setSoundEffects}
                            color="#2A9D8F"
                        />
                    </div>
                </motion.div>

                {/* Preferences */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="bg-neutral-900/80 backdrop-blur-sm border border-gold-500/20 rounded-2xl p-6"
                >
                    <h2 className="text-2xl font-cinzel font-bold text-neutral-100 mb-6 flex items-center gap-2">
                        <Palette className="w-6 h-6 text-gold-400" />
                        Preferences
                    </h2>

                    <div className="space-y-4">
                        <ShieldToggle
                            label="Auto-Save"
                            description="Automatically save your progress and settings"
                            checked={autoSave}
                            onChange={setAutoSave}
                            color="#457B9D"
                        />

                        <ParchmentInput
                            label="Guild Name"
                            placeholder="Enter your guild name..."
                            defaultValue="Nexora Champions"
                        />

                        <ScrollDropdown
                            label="Language"
                            options={['English', 'Spanish', 'French', 'German']}
                            defaultValue="English"
                        />
                    </div>
                </motion.div>

                {/* Security */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="bg-neutral-900/80 backdrop-blur-sm border border-gold-500/20 rounded-2xl p-6"
                >
                    <h2 className="text-2xl font-cinzel font-bold text-neutral-100 mb-6 flex items-center gap-2">
                        <Lock className="w-6 h-6 text-gold-400" />
                        Security
                    </h2>

                    <div className="space-y-4">
                        <ParchmentInput
                            label="Current Password"
                            type="password"
                            placeholder="Enter current password..."
                        />
                        <ParchmentInput
                            label="New Password"
                            type="password"
                            placeholder="Enter new password..."
                        />
                    </div>
                </motion.div>

                {/* Save Button */}
                <motion.button
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.4 }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full py-4 bg-gradient-to-r from-gold-600 via-gold-500 to-gold-600 text-stone-950 font-cinzel font-bold text-lg rounded-xl shadow-2xl relative overflow-hidden group"
                >
                    <span className="relative z-10 flex items-center justify-center gap-2">
                        <Save className="w-6 h-6" />
                        Save Settings
                    </span>
                    <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                        animate={{ x: ['-100%', '100%'] }}
                        transition={{ repeat: Infinity, duration: 2, ease: 'linear' }}
                    />
                </motion.button>
            </div>
        </div>
    );
}

// Shield Toggle Component
function ShieldToggle({ label, description, checked, onChange, color }: any) {
    return (
        <div className="flex items-center justify-between p-4 rounded-xl bg-neutral-800/50 hover:bg-neutral-800 transition-colors">
            <div className="flex-1">
                <h3 className="text-neutral-100 font-medium mb-1">{label}</h3>
                <p className="text-sm text-neutral-500">{description}</p>
            </div>
            <motion.button
                onClick={() => onChange(!checked)}
                className="relative w-16 h-16"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
            >
                <motion.svg
                    viewBox="0 0 100 120"
                    className="w-full h-full"
                    animate={{ rotateY: checked ? 0 : 180 }}
                    transition={{ duration: 0.6, type: 'spring' }}
                >
                    <path
                        d="M 50 5 L 90 20 L 90 60 Q 90 90, 50 115 Q 10 90, 10 60 L 10 20 Z"
                        fill={checked ? color : '#6B7B8C'}
                        stroke="#1C1917"
                        strokeWidth="2"
                    />
                </motion.svg>
            </motion.button>
        </div>
    );
}

// Parchment Input Component
function ParchmentInput({ label, type = 'text', placeholder, defaultValue }: any) {
    return (
        <div>
            <label className="block text-neutral-300 font-medium mb-2">{label}</label>
            <input
                type={type}
                placeholder={placeholder}
                defaultValue={defaultValue}
                className="w-full px-4 py-3 bg-neutral-800/50 border-2 border-neutral-700 rounded-xl text-neutral-100 placeholder-neutral-500 focus:outline-none focus:border-gold-500/50 transition-colors"
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence baseFrequency='0.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100' height='100' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E")`
                }}
            />
        </div>
    );
}

// Scroll Dropdown Component
function ScrollDropdown({ label, options, defaultValue }: any) {
    return (
        <div>
            <label className="block text-neutral-300 font-medium mb-2">{label}</label>
            <select
                defaultValue={defaultValue}
                className="w-full px-4 py-3 bg-neutral-800/50 border-2 border-neutral-700 rounded-xl text-neutral-100 focus:outline-none focus:border-gold-500/50 transition-colors cursor-pointer"
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence baseFrequency='0.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100' height='100' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E")`
                }}
            >
                {options.map((option: string) => (
                    <option key={option} value={option}>
                        {option}
                    </option>
                ))}
            </select>
        </div>
    );
}
