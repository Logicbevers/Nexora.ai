"use client";

import { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, Star, Zap, Award } from 'lucide-react';

export type MilestoneType = 'level-up' | 'task-complete' | 'achievement' | 'xp-gain';

interface MilestoneData {
    type: MilestoneType;
    title: string;
    description: string;
    color: string;
    icon?: React.ReactNode;
}

interface MilestoneCelebrationProps {
    milestone: MilestoneData | null;
    onComplete?: () => void;
}

const milestoneIcons = {
    'level-up': Trophy,
    'task-complete': Star,
    'achievement': Award,
    'xp-gain': Zap
};

export function MilestoneCelebration({ milestone, onComplete }: MilestoneCelebrationProps) {
    useEffect(() => {
        if (!milestone) return;

        // Trigger confetti based on milestone type
        const triggerConfetti = () => {
            const colors = [milestone.color, '#FFD700', '#FFA500'];

            switch (milestone.type) {
                case 'level-up':
                    // Epic celebration for level up
                    const duration = 3000;
                    const end = Date.now() + duration;

                    const frame = () => {
                        confetti({
                            particleCount: 3,
                            angle: 60,
                            spread: 55,
                            origin: { x: 0 },
                            colors
                        });
                        confetti({
                            particleCount: 3,
                            angle: 120,
                            spread: 55,
                            origin: { x: 1 },
                            colors
                        });

                        if (Date.now() < end) {
                            requestAnimationFrame(frame);
                        }
                    };
                    frame();
                    break;

                case 'achievement':
                    // Burst from center
                    confetti({
                        particleCount: 100,
                        spread: 70,
                        origin: { y: 0.6 },
                        colors
                    });
                    break;

                case 'task-complete':
                    // Small celebration
                    confetti({
                        particleCount: 50,
                        spread: 60,
                        origin: { y: 0.7 },
                        colors
                    });
                    break;

                case 'xp-gain':
                    // Sparkle effect
                    confetti({
                        particleCount: 30,
                        spread: 40,
                        startVelocity: 20,
                        origin: { y: 0.8 },
                        colors
                    });
                    break;
            }
        };

        triggerConfetti();

        // Auto-dismiss after 5 seconds
        const timer = setTimeout(() => {
            onComplete?.();
        }, 5000);

        return () => clearTimeout(timer);
    }, [milestone, onComplete]);

    if (!milestone) return null;

    const IconComponent = milestoneIcons[milestone.type];

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0, y: -50, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -50, scale: 0.8 }}
                transition={{ type: 'spring', damping: 15 }}
                className="fixed top-8 left-1/2 -translate-x-1/2 z-50 pointer-events-none"
            >
                <div
                    className="bg-neutral-900/95 backdrop-blur-xl border-2 rounded-2xl p-6 shadow-2xl min-w-[320px]"
                    style={{
                        borderColor: milestone.color,
                        boxShadow: `0 0 40px ${milestone.color}60`
                    }}
                >
                    {/* Icon */}
                    <div className="flex items-center gap-4 mb-3">
                        <motion.div
                            animate={{ rotate: [0, 360] }}
                            transition={{ duration: 1, ease: 'easeInOut' }}
                            className="flex items-center justify-center w-16 h-16 rounded-full"
                            style={{
                                background: `linear-gradient(135deg, ${milestone.color}, ${milestone.color}CC)`,
                                boxShadow: `0 0 20px ${milestone.color}80`
                            }}
                        >
                            <IconComponent className="w-8 h-8 text-stone-950" />
                        </motion.div>

                        <div className="flex-1">
                            <h3 className="text-xl font-cinzel font-bold text-neutral-100 mb-1">
                                {milestone.title}
                            </h3>
                            <p className="text-sm text-neutral-400">
                                {milestone.description}
                            </p>
                        </div>
                    </div>

                    {/* Progress Bar Animation */}
                    <motion.div
                        className="h-1 rounded-full overflow-hidden"
                        style={{ backgroundColor: `${milestone.color}30` }}
                    >
                        <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: '100%' }}
                            transition={{ duration: 5, ease: 'linear' }}
                            className="h-full"
                            style={{ backgroundColor: milestone.color }}
                        />
                    </motion.div>
                </div>
            </motion.div>
        </AnimatePresence>
    );
}

// Hook for triggering celebrations
export function useMilestoneCelebration() {
    const celebrate = (data: MilestoneData) => {
        // This would typically dispatch to a global state or context
        // For now, we'll just trigger the confetti
        const colors = [data.color, '#FFD700', '#FFA500'];

        confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 },
            colors
        });
    };

    return { celebrate };
}
