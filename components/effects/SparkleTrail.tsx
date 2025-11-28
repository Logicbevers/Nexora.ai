"use client";

import { useEffect, useRef } from 'react';

interface Sparkle {
    x: number;
    y: number;
    vx: number;
    vy: number;
    size: number;
    life: number;
    maxLife: number;
    color: string;
}

interface SparkleTrailProps {
    trigger: boolean;
    color?: string;
    onComplete?: () => void;
}

export function SparkleTrail({ trigger, color = '#FFD700', onComplete }: SparkleTrailProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const sparklesRef = useRef<Sparkle[]>([]);
    const animationRef = useRef<number | undefined>(undefined);

    useEffect(() => {
        if (!trigger) return;

        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        // Set canvas size
        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;

        // Create sparkles
        const createSparkles = () => {
            const count = 20;
            for (let i = 0; i < count; i++) {
                sparklesRef.current.push({
                    x: Math.random() * canvas.width,
                    y: canvas.height,
                    vx: (Math.random() - 0.5) * 2,
                    vy: -(Math.random() * 3 + 2),
                    size: Math.random() * 3 + 1,
                    life: 100,
                    maxLife: 100,
                    color
                });
            }
        };

        const drawSparkle = (sparkle: Sparkle) => {
            const alpha = sparkle.life / sparkle.maxLife;
            ctx.save();
            ctx.globalAlpha = alpha;

            // Draw star shape
            ctx.fillStyle = sparkle.color;
            ctx.beginPath();
            for (let i = 0; i < 5; i++) {
                const angle = (Math.PI * 2 * i) / 5 - Math.PI / 2;
                const x = sparkle.x + Math.cos(angle) * sparkle.size;
                const y = sparkle.y + Math.sin(angle) * sparkle.size;
                if (i === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }
            ctx.closePath();
            ctx.fill();

            // Add glow
            const gradient = ctx.createRadialGradient(
                sparkle.x, sparkle.y, 0,
                sparkle.x, sparkle.y, sparkle.size * 2
            );
            gradient.addColorStop(0, sparkle.color);
            gradient.addColorStop(1, 'transparent');
            ctx.fillStyle = gradient;
            ctx.beginPath();
            ctx.arc(sparkle.x, sparkle.y, sparkle.size * 2, 0, Math.PI * 2);
            ctx.fill();

            ctx.restore();
        };

        const updateSparkle = (sparkle: Sparkle) => {
            sparkle.x += sparkle.vx;
            sparkle.y += sparkle.vy;
            sparkle.vy += 0.1; // Gravity
            sparkle.life -= 2;
        };

        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            sparklesRef.current = sparklesRef.current.filter(sparkle => {
                updateSparkle(sparkle);
                if (sparkle.life > 0) {
                    drawSparkle(sparkle);
                    return true;
                }
                return false;
            });

            if (sparklesRef.current.length > 0) {
                animationRef.current = requestAnimationFrame(animate);
            } else {
                onComplete?.();
            }
        };

        createSparkles();
        animate();

        return () => {
            if (animationRef.current) {
                cancelAnimationFrame(animationRef.current);
            }
        };
    }, [trigger, color, onComplete]);

    return (
        <canvas
            ref={canvasRef}
            className="absolute inset-0 pointer-events-none"
            style={{ width: '100%', height: '100%' }}
        />
    );
}
