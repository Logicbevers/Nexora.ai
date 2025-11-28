"use client";

import { motion } from 'framer-motion';
import { Trophy, Users, Zap, TrendingUp, Award, Star } from 'lucide-react';

const stats = [
    {
        id: 'users',
        icon: <Users className="w-8 h-8" />,
        value: '10,000+',
        label: 'Active Users',
        color: '#D4AF37'
    },
    {
        id: 'tasks',
        icon: <Zap className="w-8 h-8" />,
        value: '1M+',
        label: 'Tasks Completed',
        color: '#FFA500'
    },
    {
        id: 'growth',
        icon: <TrendingUp className="w-8 h-8" />,
        value: '10x',
        label: 'Productivity Boost',
        color: '#2A9D8F'
    },
    {
        id: 'satisfaction',
        icon: <Star className="w-8 h-8" />,
        value: '4.9/5',
        label: 'User Rating',
        color: '#FFD700'
    }
];

const testimonials = [
    {
        id: 1,
        quote: "Nexora AI transformed our workflow. The agents are like having an entire team working 24/7.",
        author: "Sarah Chen",
        role: "CEO, TechStart Inc",
        achievement: "Increased revenue by 300%"
    },
    {
        id: 2,
        quote: "The Business Development Manager agent identified opportunities we never knew existed.",
        author: "Marcus Rodriguez",
        role: "Founder, GrowthLabs",
        achievement: "Expanded to 5 new markets"
    },
    {
        id: 3,
        quote: "Best investment we've made. The ROI was visible within the first month.",
        author: "Emily Watson",
        role: "CMO, ScaleUp Co",
        achievement: "Reduced costs by 60%"
    }
];

export function SocialProofSection() {
    return (
        <section className="relative py-24 px-4 md:px-8 overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 bg-gradient-to-b from-stone-950 via-stone-900 to-stone-950" />
            <div className="absolute inset-0 bg-grid-pattern opacity-10" />

            {/* Trophy Banner Background */}
            <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-gold-900/20 to-transparent" />

            <div className="relative z-10 max-w-7xl mx-auto">
                {/* Trophy Banner Header */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <div className="inline-flex items-center gap-3 mb-4">
                        <Trophy className="w-12 h-12 text-gold-400" />
                        <h2 className="text-4xl md:text-5xl font-cinzel font-bold text-gold-300">
                            Trusted by Champions
                        </h2>
                        <Trophy className="w-12 h-12 text-gold-400" />
                    </div>
                    <p className="text-xl text-neutral-400">
                        Join thousands of businesses achieving legendary results
                    </p>
                </motion.div>

                {/* Stats Grid */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ staggerChildren: 0.1 }}
                    className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20"
                >
                    {stats.map((stat, index) => (
                        <motion.div
                            key={stat.id}
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ scale: 1.05, y: -5 }}
                            className="relative group"
                        >
                            <div
                                className="bg-neutral-900/80 backdrop-blur-sm border-2 rounded-2xl p-6 text-center transition-all duration-300"
                                style={{
                                    borderColor: stat.color + '40',
                                    boxShadow: `0 0 20px ${stat.color}20`
                                }}
                            >
                                {/* Icon */}
                                <div
                                    className="inline-flex items-center justify-center w-16 h-16 rounded-full mb-4 transition-transform group-hover:rotate-12"
                                    style={{
                                        background: `linear-gradient(135deg, ${stat.color}20, ${stat.color}10)`,
                                        color: stat.color
                                    }}
                                >
                                    {stat.icon}
                                </div>

                                {/* Value */}
                                <div
                                    className="text-4xl font-cinzel font-bold mb-2"
                                    style={{ color: stat.color }}
                                >
                                    {stat.value}
                                </div>

                                {/* Label */}
                                <div className="text-sm text-neutral-400 font-medium">
                                    {stat.label}
                                </div>

                                {/* Glow Effect */}
                                <div
                                    className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                                    style={{
                                        background: `radial-gradient(circle at center, ${stat.color}15, transparent)`
                                    }}
                                />
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Testimonials */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-8"
                >
                    {testimonials.map((testimonial, index) => (
                        <motion.div
                            key={testimonial.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.15 }}
                            className="relative group"
                        >
                            {/* Card */}
                            <div className="bg-neutral-900/80 backdrop-blur-sm border border-gold-500/20 rounded-2xl p-6 h-full hover:border-gold-500/40 transition-all duration-300">
                                {/* Achievement Badge */}
                                <div className="flex items-center gap-2 mb-4">
                                    <Award className="w-5 h-5 text-gold-400" />
                                    <span className="text-sm font-semibold text-gold-400">
                                        {testimonial.achievement}
                                    </span>
                                </div>

                                {/* Quote */}
                                <p className="text-neutral-300 mb-6 italic leading-relaxed">
                                    &quot;{testimonial.quote}&quot;
                                </p>

                                {/* Author */}
                                <div className="border-t border-neutral-700 pt-4">
                                    <div className="font-semibold text-neutral-100">
                                        {testimonial.author}
                                    </div>
                                    <div className="text-sm text-neutral-400">
                                        {testimonial.role}
                                    </div>
                                </div>

                                {/* Decorative Quote Mark */}
                                <div className="absolute top-4 right-4 text-6xl text-gold-500/10 font-serif">
                                    &quot;
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
