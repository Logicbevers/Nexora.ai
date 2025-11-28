"use client";

import { motion, AnimatePresence } from 'framer-motion';
import { Role, ROLE_CONFIG } from '@/lib/team/types';
import { X, Mail, Send } from 'lucide-react';
import { useState } from 'react';

interface InviteModalProps {
    onClose: () => void;
    onSend: (email: string, role: Role, message?: string) => void;
}

export function InviteModal({ onClose, onSend }: InviteModalProps) {
    const [email, setEmail] = useState('');
    const [role, setRole] = useState<Role>('squire');
    const [message, setMessage] = useState('');
    const [errors, setErrors] = useState<{ email?: string }>({});

    const validateEmail = (email: string) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        // Validation
        const newErrors: { email?: string } = {};
        if (!email) {
            newErrors.email = 'Email is required';
        } else if (!validateEmail(email)) {
            newErrors.email = 'Please enter a valid email address';
        }

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        onSend(email, role, message || undefined);
        onClose();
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
                    {/* Scroll top edge */}
                    <svg className="absolute top-0 left-0 right-0 h-6" viewBox="0 0 400 24" preserveAspectRatio="none">
                        <path
                            d="M0,12 Q10,16 20,12 T40,12 T60,12 T80,12 T100,12 T120,12 T140,12 T160,12 T180,12 T200,12 T220,12 T240,12 T260,12 T280,12 T300,12 T320,12 T340,12 T360,12 T380,12 T400,12 L400,0 L0,0 Z"
                            fill="#B8941F"
                            opacity="0.4"
                        />
                    </svg>

                    {/* Close button */}
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 z-10 p-2 bg-stone-200 rounded-lg hover:bg-stone-300 transition-colors"
                    >
                        <X size={20} className="text-stone-700" />
                    </button>

                    {/* Header */}
                    <div className="pt-10 px-8 pb-6 border-b-2 border-gold-600/30">
                        <h2 className="font-cinzel text-3xl font-bold text-stone-900 mb-2">
                            Summon New Member
                        </h2>
                        <p className="text-stone-600">
                            Send an invitation to join your guild
                        </p>
                    </div>

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="p-8 space-y-6">
                        {/* Email input */}
                        <div>
                            <label className="block text-sm font-semibold text-stone-700 mb-2">
                                Email Address *
                            </label>
                            <div className="relative">
                                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-500">
                                    <Mail size={18} />
                                </div>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => {
                                        setEmail(e.target.value);
                                        setErrors({});
                                    }}
                                    placeholder="member@example.com"
                                    className={`w-full pl-10 pr-4 py-3 bg-white border-2 ${errors.email ? 'border-red-500' : 'border-gold-600/30'
                                        } rounded-lg text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-gold-500 focus:border-transparent transition-all`}
                                />
                            </div>
                            {errors.email && (
                                <p className="mt-1 text-sm text-red-600">{errors.email}</p>
                            )}
                        </div>

                        {/* Role selector */}
                        <div>
                            <label className="block text-sm font-semibold text-stone-700 mb-2">
                                Role *
                            </label>
                            <select
                                value={role}
                                onChange={(e) => setRole(e.target.value as Role)}
                                className="w-full px-4 py-3 bg-white border-2 border-gold-600/30 rounded-lg text-stone-900 focus:outline-none focus:ring-2 focus:ring-gold-500 focus:border-transparent transition-all"
                            >
                                {Object.entries(ROLE_CONFIG).map(([key, config]) => (
                                    <option key={key} value={key}>
                                        {config.name} - {config.description}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Optional message */}
                        <div>
                            <label className="block text-sm font-semibold text-stone-700 mb-2">
                                Personal Message (Optional)
                            </label>
                            <textarea
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                placeholder="Add a personal welcome message..."
                                rows={4}
                                className="w-full px-4 py-3 bg-white border-2 border-gold-600/30 rounded-lg text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-gold-500 focus:border-transparent transition-all resize-none"
                            />
                        </div>

                        {/* Footer buttons */}
                        <div className="flex gap-3 pt-4">
                            <button
                                type="button"
                                onClick={onClose}
                                className="flex-1 px-6 py-3 bg-stone-200 text-stone-700 font-semibold rounded-lg hover:bg-stone-300 transition-all"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-br from-gold-500 to-gold-700 text-stone-950 font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all hover:scale-105"
                            >
                                <Send size={18} />
                                <span>Send Invitation</span>
                            </button>
                        </div>
                    </form>

                    {/* Scroll bottom edge */}
                    <svg className="absolute bottom-0 left-0 right-0 h-6" viewBox="0 0 400 24" preserveAspectRatio="none">
                        <path
                            d="M0,12 Q10,8 20,12 T40,12 T60,12 T80,12 T100,12 T120,12 T140,12 T160,12 T180,12 T200,12 T220,12 T240,12 T260,12 T280,12 T300,12 T320,12 T340,12 T360,12 T380,12 T400,12 L400,24 L0,24 Z"
                            fill="#B8941F"
                            opacity="0.4"
                        />
                    </svg>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
}
