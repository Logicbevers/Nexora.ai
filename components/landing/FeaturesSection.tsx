"use client";

import { motion } from 'framer-motion';
import { Shield, Sword, Scroll, Trophy, Zap, Target } from 'lucide-react';
import { useState } from 'react';

interface Feature {
    id: string;
    title: string;
    description: string;
    icon: React.ReactNode;
    color: string;
    benefits: string[];
}

const features: Feature[] = [
    {
        id: 'strategy',
        title: 'Strategic Planning',
        description: 'Deploy the Business Development Manager to craft winning strategies and identify growth opportunities.',
        icon: <Shield className="w-12 h-12" />,
        color: '#D4AF37',
        benefits: ['Market Analysis', 'Growth Strategy', 'Competitive Intelligence']
    },
    {
        id: 'execution',
        title: 'Rapid Execution',
        description: 'Unleash the Sales Specialist to close deals faster and maximize revenue with data-driven insights.',
        icon: <Sword className="w-12 h-12" />,
        color: '#E63946',
        benefits: ['Lead Generation', 'Deal Closing', 'Pipeline Management']
    },
    {
        id: 'content',
        title: 'Content Mastery',
        description: 'Summon the Content Strategist to create compelling narratives that captivate your audience.',
        icon: <Scroll className="w-12 h-12" />,
        color: '#2A9D8F',
        benefits: ['Content Creation', 'SEO Optimization', 'Brand Storytelling']
    },
    {
        id: 'analytics',
        title: 'Data Intelligence',
        description: 'Command the Data Analyst to transform raw data into actionable insights and strategic advantages.',
        icon: <Target className="w-12 h-12" />,
        color: '#457B9D',
        benefits: ['Data Visualization', 'Predictive Analytics', 'Performance Tracking']
    },
    {
        id: 'marketing',
        title: 'Marketing Power',
        description: 'Activate the Email Marketing Specialist to engage customers and drive conversions at scale.',
        icon: <Zap className="w-12 h-12" />,
        color: '#FFA500',
        benefits: ['Campaign Automation', 'Audience Segmentation', 'ROI Optimization']
    },
    {
        id: 'achievement',
        title: 'Proven Results',
        description: 'Join thousands of businesses achieving unprecedented growth with AI-powered workforce.',
        icon: <Trophy className="w-12 h-12" />,
        color: '#FFD700',
        benefits: ['10x Productivity', '24/7 Availability', 'Scalable Growth']
    }
];

export function FeaturesSection() {
    const [hoveredFeature, setHoveredFeature] = useState<string | null>(null);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15
            }
        }
    };

    const cardVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                type: 'spring' as const,
                damping: 15,
                stiffness: 100
            }
        }
    };

    return (
        <section className="relative py-24 px-4 md:px-8 overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 bg-gradient-to-b from-stone-900 via-stone-950 to-stone-900" />
            <div className="absolute inset-0 bg-grid-pattern opacity-10" />
            <div className="absolute inset-0 bg-noise opacity-20" />

            <div className="relative z-10 max-w-7xl mx-auto">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-cinzel font-bold text-gold-300 mb-4">
                        Legendary Capabilities
                    </h2>
                    <p className="text-xl text-neutral-400 max-w-3xl mx-auto">
                        Each AI agent brings specialized skills and powers to conquer your business challenges. Deploy them individually or as a coordinated team.
                    </p>
                </motion.div>

                {/* Feature Cards Grid */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                    {features.map((feature) => (
                        <motion.div
                            key={feature.id}
                            variants={cardVariants}
                            onHoverStart={() => setHoveredFeature(feature.id)}
                            onHoverEnd={() => setHoveredFeature(null)}
                            className="group relative"
                        >
                            {/* Card Container */}
                            <div className="relative h-full bg-neutral-900/80 backdrop-blur-sm border-2 border-neutral-700 rounded-2xl p-8 overflow-hidden transition-all duration-300 hover:border-opacity-100"
                                style={{
                                    borderColor: hoveredFeature === feature.id ? feature.color : undefined,
                                    boxShadow: hoveredFeature === feature.id ? `0 0 30px ${feature.color}40` : undefined
                                }}
                            >
                                {/* Stone Texture Overlay */}
                                <div
                                    className="absolute inset-0 opacity-10 bg-cover bg-center"
                                    style={{ backgroundImage: `url(${'/api/placeholder/400/400'})` }}
                                />

                                {/* Gradient Overlay on Hover */}
                                <div
                                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                                    style={{
                                        background: `radial-gradient(circle at top right, ${feature.color}15, transparent)`
                                    }}
                                />

                                {/* Content */}
                                <div className="relative z-10">
                                    {/* Icon */}
                                    <motion.div
                                        animate={{
                                            scale: hoveredFeature === feature.id ? 1.1 : 1,
                                            rotate: hoveredFeature === feature.id ? 5 : 0
                                        }}
                                        transition={{ type: 'spring', damping: 10 }}
                                        className="mb-6 inline-block p-4 rounded-xl"
                                        style={{
                                            background: `linear-gradient(135deg, ${feature.color}20, ${feature.color}10)`,
                                            color: feature.color
                                        }}
                                    >
                                        {feature.icon}
                                    </motion.div>

                                    {/* Title */}
                                    <h3 className="text-2xl font-cinzel font-bold text-neutral-100 mb-3 group-hover:text-gold-300 transition-colors">
                                        {feature.title}
                                    </h3>

                                    {/* Description */}
                                    <p className="text-neutral-400 mb-6 leading-relaxed">
                                        {feature.description}
                                    </p>

                                    {/* Benefits */}
                                    <ul className="space-y-2">
                                        {feature.benefits.map((benefit, index) => (
                                            <motion.li
                                                key={index}
                                                initial={{ opacity: 0, x: -10 }}
                                                whileInView={{ opacity: 1, x: 0 }}
                                                transition={{ delay: index * 0.1 }}
                                                className="flex items-center gap-2 text-sm text-neutral-300"
                                            >
                                                <div
                                                    className="w-1.5 h-1.5 rounded-full"
                                                    style={{ backgroundColor: feature.color }}
                                                />
                                                {benefit}
                                            </motion.li>
                                        ))}
                                    </ul>
                                </div>

                                {/* Decorative Corner */}
                                <div
                                    className="absolute top-0 right-0 w-20 h-20 opacity-10"
                                    style={{
                                        background: `radial-gradient(circle at top right, ${feature.color}, transparent)`
                                    }}
                                />
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
