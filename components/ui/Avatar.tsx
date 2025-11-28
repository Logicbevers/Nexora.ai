import Image from 'next/image';
import { Agent, AgentStatus, AnimationState } from '@/types/agent';
import { cn } from '@/lib/utils';

interface AvatarProps {
    agent: Agent;
    size?: 'sm' | 'md' | 'lg' | 'xl';
    showLevel?: boolean;
    showStatus?: boolean;
    className?: string;
    style?: React.CSSProperties;
    onClick?: () => void;
}

const sizeClasses = {
    sm: 'w-12 h-12',
    md: 'w-16 h-16',
    lg: 'w-24 h-24',
    xl: 'w-32 h-32',
};

const statusColors = {
    [AgentStatus.ONLINE]: 'bg-forest-green',
    [AgentStatus.BUSY]: 'bg-war-red',
    [AgentStatus.OFFLINE]: 'bg-stone-gray',
};

export function Avatar({
    agent,
    size = 'md',
    showLevel = true,
    showStatus = true,
    className,
    style,
    onClick,
}: AvatarProps) {
    const isActive = agent.status === AgentStatus.ONLINE;
    const isLevelingUp = agent.currentAnimation === AnimationState.LEVEL_UP;

    return (
        <div
            className={cn(
                'relative inline-flex items-center justify-center',
                onClick && 'cursor-pointer',
                className
            )}
            style={style}
            onClick={onClick}
            role={onClick ? 'button' : undefined}
            tabIndex={onClick ? 0 : undefined}
            onKeyDown={(e) => {
                if (onClick && (e.key === 'Enter' || e.key === ' ')) {
                    e.preventDefault();
                    onClick();
                }
            }}
        >
            {/* Avatar container with border */}
            <div
                className={cn(
                    'relative rounded-full overflow-hidden transition-all duration-300',
                    sizeClasses[size],
                    isActive && 'ring-4 ring-offset-2 animate-pulse-glow',
                    isLevelingUp && 'animate-level-up'
                )}
                style={{
                    borderColor: agent.color,
                    boxShadow: isActive ? `0 0 20px ${agent.color}40` : undefined,
                }}
            >
                {/* Avatar image */}
                <Image
                    src={agent.avatar}
                    alt={`${agent.name} - ${agent.role}`}
                    fill
                    className="object-cover"
                    priority
                />

                {/* Animated border overlay */}
                {isActive && (
                    <div
                        className="absolute inset-0 rounded-full border-2 animate-pulse"
                        style={{ borderColor: agent.color }}
                    />
                )}
            </div>

            {/* Status indicator */}
            {showStatus && (
                <div
                    className={cn(
                        'absolute bottom-0 right-0 w-4 h-4 rounded-full border-2 border-white',
                        statusColors[agent.status]
                    )}
                    role="status"
                    aria-label={`Status: ${agent.status}`}
                />
            )}

            {/* Level badge */}
            {showLevel && (
                <div
                    className="absolute -top-1 -right-1 level-badge"
                    style={{
                        background: `linear-gradient(135deg, ${agent.color}CC, ${agent.color})`,
                    }}
                    role="status"
                    aria-label={`Level ${agent.level}`}
                >
                    {agent.level}
                </div>
            )}

            {/* Level-up particle effect */}
            {isLevelingUp && (
                <div className="absolute inset-0 pointer-events-none">
                    {[...Array(8)].map((_, i) => (
                        <div
                            key={i}
                            className="absolute w-2 h-2 rounded-full animate-confetti"
                            style={{
                                background: agent.color,
                                left: '50%',
                                top: '50%',
                                animationDelay: `${i * 0.1}s`,
                                transform: `rotate(${i * 45}deg) translateY(-20px)`,
                            }}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}
