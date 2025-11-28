"use client";

import { motion } from 'framer-motion';
import { useState } from 'react';
import { Mail, Send, Sparkles } from 'lucide-react';

export function NewsletterSection() {
    const [email, setEmail] = useState('');
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('loading');

        // Simulate API call
        setTimeout(() => {
            setStatus('success');
            setEmail('');
            setTimeout(() => setStatus('idle'), 3000);
        }, 1500);
    };

    return (
        <section className="relative py-24 px-4 md:px-8 overflow-hidden">
            {/* Parchment Background */}
            <div className="absolute inset-0 bg-gradient-to-b from-stone-900 via-amber-950/20 to-stone-900" />
            <div className="absolute inset-0 opacity-10 bg-cover bg-center"
                style={{ backgroundImage: `url(${'/api/placeholder/1920/400'})` }}
            />

            {/* Decorative Scrolls */}
            <div className="absolute top-0 left-0 w-64 h-64 bg-gradient-radial from-gold-500/10 to-transparent rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-gradient-radial from-gold-500/10 to-transparent rounded-full blur-3xl" />

            <div className="relative z-10 max-w-4xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center"
                >
                    {/* Icon */}
                    <motion.div
                        animate={{ rotate: [0, 10, -10, 0] }}
                        transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                        className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-gold-500 to-gold-700 mb-6 shadow-2xl"
                    >
                        <Mail className="w-10 h-10 text-stone-950" />
                    </motion.div>

                    {/* Heading */}
                    <h2 className="text-4xl md:text-5xl font-cinzel font-bold text-gold-300 mb-4">
                        Join the Guild
                    </h2>
                    <p className="text-xl text-neutral-400 mb-8 max-w-2xl mx-auto">
                        Receive exclusive strategies, agent updates, and legendary insights delivered to your inbox
                    </p>

                    {/* Newsletter Form */}
                    <form onSubmit={handleSubmit} className="max-w-xl mx-auto">
                        <div className="relative">
                            {/* Parchment-style input container */}
                            <div className="relative bg-neutral-900/80 backdrop-blur-sm border-2 border-gold-500/30 rounded-2xl p-2 shadow-2xl">
                                <div className="flex gap-2">
                                    <div className="relative flex-1">
                                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-500" />
                                        <input
                                            type="email"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            placeholder="Enter your email address..."
                                            required
                                            disabled={status === 'loading' || status === 'success'}
                                            className="w-full bg-neutral-800/50 border border-neutral-700 rounded-xl pl-12 pr-4 py-4 text-neutral-100 placeholder-neutral-500 focus:outline-none focus:border-gold-500/50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                        />
                                    </div>

                                    <motion.button
                                        type="submit"
                                        disabled={status === 'loading' || status === 'success'}
                                        whileHover={{ scale: status === 'idle' ? 1.05 : 1 }}
                                        whileTap={{ scale: status === 'idle' ? 0.95 : 1 }}
                                        className="px-8 py-4 bg-gradient-to-r from-gold-600 via-gold-500 to-gold-600 text-stone-950 font-bold rounded-xl shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                                    >
                                        {status === 'loading' ? (
                                            <motion.div
                                                animate={{ rotate: 360 }}
                                                transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                                            >
                                                <Sparkles className="w-6 h-6" />
                                            </motion.div>
                                        ) : status === 'success' ? (
                                            <span className="flex items-center gap-2">
                                                ✓ Joined!
                                            </span>
                                        ) : (
                                            <Send className="w-6 h-6" />
                                        )}
                                    </motion.button>
                                </div>
                            </div>

                            {/* Success Message */}
                            {status === 'success' && (
                                <motion.div
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="absolute -bottom-12 left-0 right-0 text-center"
                                >
                                    <p className="text-green-400 font-semibold">
                                        🎉 Welcome to the guild! Check your inbox for a special gift.
                                    </p>
                                </motion.div>
                            )}
                        </div>
                    </form>

                    {/* Trust Indicators */}
                    <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-sm text-neutral-500">
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                            <span>10,000+ subscribers</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-gold-500 rounded-full" />
                            <span>Weekly insights</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-blue-500 rounded-full" />
                            <span>Unsubscribe anytime</span>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
