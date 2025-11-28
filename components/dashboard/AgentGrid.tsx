"use client";

import { Agent } from '@/types/agent';
import AgentCard from './AgentCard';
import { cn } from '@/lib/utils';

interface AgentGridProps {
    agents: Agent[];
    onAgentClick?: (agent: Agent) => void;
    className?: string;
}

export function AgentGrid({ agents, onAgentClick, className }: AgentGridProps) {
    return (
        <div
            className={cn(
                'grid gap-6',
                'grid-cols-1',
                'sm:grid-cols-2',
                'lg:grid-cols-3',
                'xl:grid-cols-4',
                className
            )}
        >
            {agents.map((agent, index) => (
                <div
                    key={agent.id}
                    className="animate-slide-in-left"
                    style={{
                        animationDelay: `${index * 0.1}s`,
                        animationFillMode: 'backwards',
                    }}
                >
                    <AgentCard agent={agent} onChat={() => onAgentClick?.(agent)} />
                </div>
            ))}
        </div>
    );
}
