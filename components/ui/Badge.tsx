import { cn } from '@/lib/utils';

interface BadgeProps {
    children: React.ReactNode;
    variant?: 'default' | 'achievement' | 'level';
    color?: string;
    className?: string;
}

export function Badge({ children, variant = 'default', color, className }: BadgeProps) {
    const variantClasses = {
        default: 'px-2 py-1 text-xs rounded-full bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200',
        achievement: 'achievement-badge',
        level: 'level-badge',
    };

    const style = color && variant !== 'default'
        ? {
            background: `linear-gradient(135deg, ${color}CC, ${color})`,
            borderColor: color,
        }
        : undefined;

    return (
        <span className={cn(variantClasses[variant], className)} style={style}>
            {children}
        </span>
    );
}
