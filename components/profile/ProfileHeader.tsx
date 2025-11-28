"use client";

import { motion } from 'framer-motion';
import { Edit, Crown } from 'lucide-react';
import Image from 'next/image';

interface ProfileHeaderProps {
    user: {
        name: string;
        title?: string;
        avatar?: string;
        level?: number;
    };
    onEdit?: () => void;
}

export function ProfileHeader({ user, onEdit }: ProfileHeaderProps) {
    const { name, title = '', avatar = '/default-avatar.png', level = 0 } = user;
    return (
        <div className="relative h-80 overflow-hidden">
            {/* Medieval Flag Banner Background */}
            <div className="absolute inset-0">
                {/* Flag fabric texture */}
                <div
                    className="absolute inset-0 bg-gradient-to-b from-gold-700 via-gold-600 to-gold-700"
                    style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence baseFrequency='0.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100' height='100' filter='url(%23noise)' opacity='0.1'/%3E%3C/svg%3E\")`,
                    }}
                />
                {/* Flag shadow/depth */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/40" />
                {/* Decorative border pattern */}
                <svg className="absolute top-0 left-0 right-0 h-8" viewBox="0 0 1200 32" preserveAspectRatio="none">
                    <pattern id="border-pattern" x="0" y="0" width="40" height="32" patternUnits="userSpaceOnUse">
                        <path d="M0,16 L20,0 L40,16 L20,32 Z" fill="#B8941F" opacity="0.3" />
                    </pattern>
                    <rect width="1200" height="32" fill="url(#border-pattern)" />
                </svg>
                {/* Flag waves effect */}
                <motion.div
                    className="absolute inset-0 opacity-20"
                    animate={{ backgroundPosition: ['0% 0%', '100% 100%'] }}
                    transition={{ repeat: Infinity, duration: 10, ease: 'linear' }}
                    style={{
                        background: 'repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(0,0,0,0.1) 10px, rgba(0,0,0,0.1) 20px)',
                        backgroundSize: '200% 200%',
                    }}
                />
            </div>

            {/* Content */}
            <div className="relative z-10 h-full flex flex-col items-center justify-center px-4">
                {/* Crown icon for high-level users */}
                {level >= 10 && (
                    <motion.div initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="mb-4">
                        <Crown className="w-12 h-12 text-gold-300" />
                    </motion.div>
                )}

                {/* Avatar */}
                <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.2 }} className="relative mb-6">
                    <div className="w-32 h-32 rounded-full border-4 border-gold-300 shadow-2xl overflow-hidden bg-stone-900">
                        <Image src={avatar} alt={name} width={128} height={128} className="w-full h-full object-cover" />
                    </div>
                    {/* Glow ring */}
                    <motion.div
                        className="absolute inset-0 rounded-full"
                        animate={{
                            boxShadow: [
                                '0 0 20px rgba(212, 175, 55, 0.5)',
                                '0 0 40px rgba(212, 175, 55, 0.8)',
                                '0 0 20px rgba(212, 175, 55, 0.5)',
                            ],
                        }}
                        transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
                    />
                    {/* Edit button */}
                    {onEdit && (
                        <button
                            onClick={onEdit}
                            className="absolute -bottom-2 -right-2 w-10 h-10 rounded-full bg-gradient-to-br from-gold-500 to-gold-700 flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
                        >
                            <Edit className="w-5 h-5 text-stone-950" />
                        </button>
                    )}
                </motion.div>

                {/* Name */}
                <motion.h1
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="text-4xl md:text-5xl font-cinzel font-bold text-stone-950 mb-2 text-center"
                    style={{ textShadow: '0 2px 4px rgba(0,0,0,0.2)' }}
                >
                    {name}
                </motion.h1>

                {/* Title */}
                {title && (
                    <motion.p
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.4 }}
                        className="text-xl text-stone-800 font-medium italic"
                    >
                        {title}
                    </motion.p>
                )}
            </div>

            {/* Bottom decorative edge (torn flag effect) */}
            <svg className="absolute bottom-0 left-0 right-0 h-8" viewBox="0 0 1200 32" preserveAspectRatio="none">
                <path d="M0,0 Q50,20 100,0 T200,0 T300,0 T400,0 T500,0 T600,0 T700,0 T800,0 T900,0 T1000,0 T1100,0 T1200,0 L1200,32 L0,32 Z" fill="#0C0A09" opacity="0.5" />
            </svg>
        </div>
    );
}
