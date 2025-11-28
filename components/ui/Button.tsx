import { ButtonHTMLAttributes, forwardRef, useState, useRef } from 'react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'token';
    size?: 'sm' | 'md' | 'lg';
    agentColor?: string;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = 'primary', size = 'md', agentColor, children, onClick, ...props }, ref) => {
        const [ripples, setRipples] = useState<Array<{ x: number; y: number; id: number }>>([]);
        const buttonRef = useRef<HTMLButtonElement>(null);

        const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
            const button = buttonRef.current;
            if (button) {
                const rect = button.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const id = Date.now();

                setRipples(prev => [...prev, { x, y, id }]);

                setTimeout(() => {
                    setRipples(prev => prev.filter(ripple => ripple.id !== id));
                }, 600);
            }

            onClick?.(e);
        };

        const baseClasses = 'relative inline-flex items-center justify-center rounded-game font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none overflow-hidden';

        const variantClasses = {
            primary: agentColor
                ? 'text-white shadow-md hover:shadow-xl active:scale-95 transform transition-all duration-200'
                : 'bg-gold text-white shadow-md hover:shadow-glow-gold hover:scale-105 active:scale-95 transform transition-all duration-200',
            secondary: 'bg-stone-gray text-white shadow-md hover:shadow-xl hover:scale-105 active:scale-95 transform transition-all duration-200',
            outline: 'border-2 bg-transparent hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-200',
            ghost: 'hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-200',
            token: 'quick-reply-token hover:shadow-glow-gold transition-all duration-200',
        };

        const sizeClasses = {
            sm: 'h-9 px-3 text-sm',
            md: 'h-11 px-4 text-base',
            lg: 'h-touch px-6 text-lg',
        };

        const style = agentColor && variant === 'primary'
            ? {
                background: `linear-gradient(135deg, ${agentColor}, ${agentColor}CC)`,
                boxShadow: `0 4px 14px ${agentColor}40`,
            }
            : undefined;

        return (
            <button
                ref={(node) => {
                    (buttonRef as any).current = node;
                    if (typeof ref === 'function') {
                        ref(node);
                    } else if (ref) {
                        ref.current = node;
                    }
                }}
                className={cn(baseClasses, variantClasses[variant], sizeClasses[size], className)}
                style={style}
                onClick={handleClick}
                {...props}
            >
                {/* Ripple Effect */}
                {ripples.map(ripple => (
                    <motion.span
                        key={ripple.id}
                        className="absolute rounded-full bg-white/30 pointer-events-none"
                        style={{
                            left: ripple.x,
                            top: ripple.y,
                            width: 0,
                            height: 0,
                        }}
                        initial={{ width: 0, height: 0, opacity: 1 }}
                        animate={{
                            width: 300,
                            height: 300,
                            opacity: 0,
                            x: -150,
                            y: -150,
                        }}
                        transition={{ duration: 0.6, ease: 'easeOut' }}
                    />
                ))}
                {children}
            </button>
        );
    }
);

Button.displayName = 'Button';

export { Button };
