"use client";

import { motion } from 'framer-motion';
import { Trophy, Lock, Crown, Star, Target, Zap, Shield, Sword } from 'lucide-react';
import Masonry from 'react-masonry-css';

export interface Achievement {
    id: string;
    name: string;
    description: string;
    icon: 'trophy' | 'crown' | 'star' | 'target' | 'zap' | 'shield' | 'sword';
    unlocked: boolean;
    unlockedAt?: Date;
    progress?: number;
    maxProgress?: number;
    rarity: 'common' | 'rare' | 'epic' | 'legendary';
}

interface AchievementGridProps {
    achievements: Achievement[];
}

const iconMap = {
    trophy: Trophy,
    crown: Crown,
    star: Star,
    target: Target,
    zap: Zap,
    shield: Shield,
    sword: Sword,
};

const rarityColors = {
    common: '#94A3B8',
    rare: '#3B82F6',
    epic: '#9333EA',
    legendary: '#F59E0B',
};

export function AchievementGrid({ achievements }: AchievementGridProps) {
    const breakpointColumns = {
        default: 4,
        1100: 3,
        700: 2,
        500: 1
    };

    return (
        <div className="w-full">
            <Masonry
                breakpointCols={breakpointColumns}
                className="flex -ml-6 w-auto"
                columnClassName="pl-6 bg-clip-padding"
            >
                {achievements.map((achievement, index) => (
                    <motion.div
                        key={achievement.id}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className="mb-6"
                    >
                        <AchievementCard achievement={achievement} />
                    </motion.div>
                ))}
            </Masonry>
        </div>
    );
}

function AchievementCard({ achievement }: { achievement: Achievement }) {
    const Icon = iconMap[achievement.icon];
    const rarityColor = rarityColors[achievement.rarity];
    const isLocked = !achievement.unlocked;
    const progress = achievement.progress && achievement.maxProgress
        ? (achievement.progress / achievement.maxProgress) * 100
        : 0;

    return (
        <motion.div
            whileHover={{ scale: isLocked ? 1 : 1.03, y: -4 }}
            className={`
                relative rounded-2xl p-6 overflow-hidden cursor-pointer
                transition-all duration-300
                ${isLocked ? 'opacity-60' : ''}
            `}
            style={{
                background: `linear-gradient(135deg, ${rarityColor}20, ${rarityColor}10)`,
                border: `2px solid ${rarityColor}${isLocked ? '30' : '60'}`,
                boxShadow: isLocked
                    ? '0 4px 12px rgba(0,0,0,0.2)'
                    : `0 8px 24px ${rarityColor}40`
            }}
        >
            {/* Background texture */}
            <div
                className="absolute inset-0 opacity-5"
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence baseFrequency='0.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100' height='100' filter='url(%23noise)' opacity='0.5'/%3E%3C/svg%3E")`,
                }}
            />

            {/* Content */}
            <div className="relative z-10">
                {/* Icon */}
                <div className="flex items-center justify-between mb-4">
                    <div
                        className="w-16 h-16 rounded-xl flex items-center justify-center relative"
                        style={{
                            background: `linear-gradient(135deg, ${rarityColor}40, ${rarityColor}20)`,
                            border: `2px solid ${rarityColor}60`
                        }}
                    >
                        {isLocked ? (
                            <Lock className="w-8 h-8" style={{ color: rarityColor }} />
                        ) : (
                            <Icon className="w-8 h-8" style={{ color: rarityColor }} />
                        )}

                        {/* Glow effect for unlocked */}
                        {!isLocked && (
                            <motion.div
                                className="absolute inset-0 rounded-xl"
                                animate={{
                                    boxShadow: [
                                        `0 0 10px ${rarityColor}40`,
                                        `0 0 20px ${rarityColor}60`,
                                        `0 0 10px ${rarityColor}40`
                                    ]
                                }}
                                transition={{
                                    repeat: Infinity,
                                    duration: 2,
                                    ease: 'easeInOut'
                                }}
                            />
                        )}
                    </div>

                    {/* Rarity badge */}
                    <span
                        className="text-xs font-cinzel font-bold px-2 py-1 rounded-full uppercase"
                        style={{
                            background: `${rarityColor}20`,
                            color: rarityColor,
                            border: `1px solid ${rarityColor}60`
                        }}
                    >
                        {achievement.rarity}
                    </span>
                </div>

                {/* Title */}
                <h3 className="text-lg font-cinzel font-bold text-neutral-100 mb-2">
                    {achievement.name}
                </h3>

                {/* Description */}
                <p className="text-sm text-neutral-400 mb-4">
                    {achievement.description}
                </p>

                {/* Progress bar for incomplete achievements */}
                {!achievement.unlocked && achievement.progress !== undefined && achievement.maxProgress !== undefined && (
                    <div className="space-y-2">
                        <div className="flex justify-between text-xs text-neutral-500">
                            <span>Progress</span>
                            <span>{achievement.progress} / {achievement.maxProgress}</span>
                        </div>
                        <div className="h-2 bg-neutral-800 rounded-full overflow-hidden">
                            <motion.div
                                className="h-full rounded-full"
                                style={{
                                    background: `linear-gradient(90deg, ${rarityColor}, ${rarityColor}cc)`,
                                    boxShadow: `0 0 10px ${rarityColor}80`
                                }}
                                initial={{ width: 0 }}
                                animate={{ width: `${progress}%` }}
                                transition={{ duration: 1, ease: 'easeOut' }}
                            />
                        </div>
                    </div>
                )}

                {/* Unlocked date */}
                {achievement.unlocked && achievement.unlockedAt && (
                    <p className="text-xs text-neutral-500 mt-2">
                        Unlocked {new Date(achievement.unlockedAt).toLocaleDateString()}
                    </p>
                )}
            </div>

            {/* Shine effect on hover for unlocked */}
            {!isLocked && (
                <motion.div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
                    animate={{
                        backgroundPosition: ['0% 0%', '100% 100%']
                    }}
                    transition={{
                        repeat: Infinity,
                        duration: 3,
                        ease: 'linear'
                    }}
                    style={{
                        background: `linear-gradient(45deg, transparent 30%, ${rarityColor}20 50%, transparent 70%)`,
                        backgroundSize: '200% 200%'
                    }}
                />
            )}
        </motion.div>
    );
}
