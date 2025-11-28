import { useRef, useState } from 'react';
import { Agent } from '@/types/agent';
import { Avatar } from '@/components/ui/Avatar';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { LevelBadge } from '@/components/ui/LevelBadge';
import { ResourceToken } from '@/components/ui/ResourceToken';
import { Button } from '@/components/ui/Button';
import { MessageSquare, Zap, Brain, Target, TrendingUp } from 'lucide-react';
import { cn } from '@/lib/utils';
import confetti from 'canvas-confetti';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

interface AgentCardProps {
    agent: Agent;
    onChat?: () => void;
    onQuickAction?: () => void;
    className?: string;
}

// Map capability names to icons
const capabilityIcons: Record<string, any> = {
    'Market Analysis': Target,
    'Growth Strategy': TrendingUp,
    'Competitive Intelligence': Brain,
    'Lead Generation': Zap,
    'Deal Closing': Target,
    'Pipeline Management': TrendingUp,
    'Content Creation': Brain,
    'SEO Optimization': Target,
    'Brand Storytelling': Brain,
    'Data Visualization': TrendingUp,
    'Predictive Analytics': Brain,
    'Performance Tracking': Target,
    'Campaign Automation': Zap,
    'Audience Segmentation': Target,
    'ROI Optimization': TrendingUp
};

export default function AgentCard({ agent, onChat, onQuickAction, className }: AgentCardProps) {
    const ref = useRef<HTMLDivElement>(null);
    const [isHovered, setIsHovered] = useState(false);

    // 3D Tilt Logic
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseX = useSpring(x, { stiffness: 500, damping: 30 });
    const mouseY = useSpring(y, { stiffness: 500, damping: 30 });

    const rotateX = useTransform(mouseY, [-0.5, 0.5], ["7deg", "-7deg"]);
    const rotateY = useTransform(mouseX, [-0.5, 0.5], ["-7deg", "7deg"]);

    const glareX = useTransform(mouseX, [-0.5, 0.5], ["0%", "100%"]);
    const glareY = useTransform(mouseY, [-0.5, 0.5], ["0%", "100%"]);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!ref.current) return;

        const rect = ref.current.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;

        const mouseXFromCenter = e.clientX - rect.left - width / 2;
        const mouseYFromCenter = e.clientY - rect.top - height / 2;

        x.set(mouseXFromCenter / width);
        y.set(mouseYFromCenter / height);
    };

    const handleMouseLeave = () => {
        setIsHovered(false);
        x.set(0);
        y.set(0);
    };

    const handleMouseEnter = () => {
        setIsHovered(true);
    };

    const workloadPercentage = agent.workload;
    const workloadColor =
        workloadPercentage > 80
            ? '#E63946' // War Red - overloaded
            : workloadPercentage > 50
                ? '#D4AF37' // Gold - busy
                : '#2A9D8F'; // Green - available

    const handleClick = () => {
        onChat?.();
    };

    const handleLevelBadgeClick = (e: React.MouseEvent) => {
        e.stopPropagation();
        // Trigger confetti celebration
        confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 },
            colors: [agent.color, '#FFD700', '#FFA500']
        });
    };

    return (
        <motion.div
            ref={ref}
            onClick={handleClick}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            onMouseEnter={handleMouseEnter}
            style={{
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
            }}
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            whileHover={{ scale: 1.02 }}
            className={cn(
                "group relative bg-neutral-900/90 backdrop-blur-sm border border-neutral-700 rounded-2xl p-6 cursor-pointer",
                "shadow-xl",
                className
            )}
        >
            {/* Dynamic Border Glow */}
            <div
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                    background: `radial-gradient(800px circle at var(--mouse-x) var(--mouse-y), ${agent.color}40, transparent 40%)`,
                    zIndex: 0
                }}
            />

            {/* Holographic Glare */}
            <motion.div
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-20 pointer-events-none z-20"
                style={{
                    background: `linear-gradient(135deg, transparent 0%, ${agent.color} 50%, transparent 100%)`,
                    backgroundPosition: `${glareX.get()} ${glareY.get()}`, // This needs to be dynamic, but useTransform returns a MotionValue
                    // Simplified glare for now to avoid complex type issues with backgroundPosition
                    backgroundImage: `linear-gradient(115deg, transparent 40%, rgba(255,255,255,0.4) 50%, transparent 60%)`,
                    backgroundSize: '200% 200%',
                    backgroundPositionX: glareX,
                    backgroundPositionY: glareY,
                    mixBlendMode: 'overlay'
                }}
            />

            {/* Stone Texture Background */}
            <div className="absolute inset-0 opacity-5 bg-cover bg-center pointer-events-none rounded-2xl z-0"
                style={{ backgroundImage: `url(${'/api/placeholder/400/400'})` }}
            />

            {/* Content Container - Pushed forward in 3D space */}
            <div style={{ transform: "translateZ(20px)" }} className="relative z-10">
                <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                        <div className="relative">
                            <Avatar
                                agent={agent}
                                size="lg"
                                showLevel={false}
                                showStatus={false}
                                className="ring-2 ring-neutral-700 group-hover:ring-opacity-100 transition-all duration-300 shadow-lg"
                                style={{ '--tw-ring-color': agent.color + '50' } as React.CSSProperties}
                            />
                            <div className={cn(
                                "absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-neutral-900",
                                agent.status === 'online' ? "bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]" : "bg-neutral-500",
                                agent.status === 'online' && "animate-pulse"
                            )} />
                        </div>
                        <div>
                            <h3 className="font-cinzel font-bold text-lg text-neutral-100 group-hover:text-gold-300 transition-colors drop-shadow-md">
                                {agent.name}
                            </h3>
                            <p className="text-xs text-neutral-400">{agent.role}</p>
                        </div>
                    </div>

                    {/* Level Badge */}
                    <div onClick={handleLevelBadgeClick} className="hover:scale-110 transition-transform cursor-pointer">
                        <LevelBadge
                            level={agent.level}
                            size="md"
                            color={agent.color}
                        />
                    </div>
                </div>

                {/* Agent info */}
                <div className="mb-4">
                    <p className="text-xs text-neutral-400 line-clamp-2 leading-relaxed">
                        {agent.description}
                    </p>
                </div>

                {/* Current task */}
                {agent.currentTask && (
                    <div className="mb-4 p-3 rounded-lg bg-neutral-800/50 border border-neutral-700 backdrop-blur-md shadow-inner">
                        <p className="text-xs text-neutral-500 mb-1">Current Quest:</p>
                        <p className="text-sm text-neutral-200 line-clamp-2">
                            {agent.currentTask}
                        </p>
                    </div>
                )}

                {/* XP Progress */}
                <div className="mb-4">
                    <ProgressBar
                        current={agent.experience}
                        max={agent.experienceToNextLevel}
                        color={agent.color}
                        label="Experience"
                        size="md"
                        showShieldBadge={true}
                        level={agent.level}
                    />
                </div>

                {/* Workload indicator */}
                <div className="mb-4">
                    <ProgressBar
                        current={workloadPercentage}
                        max={100}
                        color={workloadColor}
                        label="Workload"
                        size="sm"
                    />
                </div>

                {/* Capabilities as Resource Tokens */}
                <div className="mb-4">
                    <p className="text-xs text-neutral-500 mb-2 font-medium">Abilities:</p>
                    <div className="flex flex-wrap gap-2">
                        {agent.capabilities.slice(0, 3).map((capability) => {
                            const IconComponent = capabilityIcons[capability.name] || Brain;
                            return (
                                <ResourceToken
                                    key={capability.id}
                                    icon={IconComponent}
                                    label={capability.name}
                                    color={agent.color}
                                    size="sm"
                                />
                            );
                        })}
                        {agent.capabilities.length > 3 && (
                            <div
                                className="px-3 py-1.5 rounded-full text-xs font-medium backdrop-blur-sm"
                                style={{
                                    background: `${agent.color}20`,
                                    color: agent.color,
                                    border: `1.5px solid ${agent.color}40`
                                }}
                            >
                                +{agent.capabilities.length - 3} more
                            </div>
                        )}
                    </div>
                </div>

                {/* Action buttons */}
                <div className="flex gap-2 pt-2">
                    <Button
                        variant="primary"
                        size="md"
                        agentColor={agent.color}
                        className="flex-1 shadow-lg hover:shadow-xl transition-all"
                        onClick={(e) => {
                            e.stopPropagation();
                            onChat?.();
                        }}
                    >
                        <MessageSquare className="w-4 h-4 mr-2" />
                        Chat
                    </Button>

                    <Button
                        variant="outline"
                        size="md"
                        onClick={(e) => {
                            e.stopPropagation();
                            onQuickAction?.();
                        }}
                        style={{ borderColor: agent.color }}
                        className="hover:bg-neutral-800/80"
                    >
                        <Zap className="w-4 h-4" />
                    </Button>
                </div>
            </div>

            {/* Decorative Corner Accent */}
            <div
                className="absolute top-0 right-0 w-24 h-24 opacity-10 pointer-events-none rounded-tr-2xl"
                style={{
                    background: `radial-gradient(circle at top right, ${agent.color}, transparent)`
                }}
            />
        </motion.div>
    );
}
