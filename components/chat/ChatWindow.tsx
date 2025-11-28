"use client";

import { useState, useRef, useEffect } from 'react';
import { Agent, AgentMessage, AnimationState } from '@/types/agent';
import { Avatar } from '@/components/ui/Avatar';
import { ChatMessage } from './ChatMessage';
import { TypingIndicator } from './TypingIndicator';
import { SparkleTrail } from '@/components/effects/SparkleTrail';
import ChatInput from './ChatInput';
import { MoreVertical, Minimize2, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';
import confetti from 'canvas-confetti';

interface ChatWindowProps {
    agent: Agent;
    messages: AgentMessage[];
    onSendMessage: (content: string) => void;
    onClose?: () => void;
    className?: string;
}

export default function ChatWindow({
    agent,
    messages,
    onSendMessage,
    onClose,
    className,
}: ChatWindowProps) {
    const isTyping = agent.currentAnimation === AnimationState.THINKING;
    const [showSparkles, setShowSparkles] = useState(false);
    const lastMessageCountRef = useRef(0);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const messagesContainerRef = useRef<HTMLDivElement>(null);

    // Auto-scroll to bottom when new messages arrive
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    // Detect new messages and trigger sparkles
    useEffect(() => {
        if (messages.length > lastMessageCountRef.current) {
            const newMessage = messages[messages.length - 1];
            if (newMessage.role === 'agent') {
                setTimeout(() => {
                    setShowSparkles(true);
                    setTimeout(() => setShowSparkles(false), 100);
                }, 0);

                // Check for task completion keywords
                const completionKeywords = ['completed', 'finished', 'done', 'success', 'achieved'];
                if (completionKeywords.some(keyword => newMessage.content.toLowerCase().includes(keyword))) {
                    confetti({
                        particleCount: 50,
                        spread: 60,
                        origin: { y: 0.7 },
                        colors: [agent.color, '#FFD700', '#FFA500']
                    });
                }
            }
        }
        lastMessageCountRef.current = messages.length;
    }, [messages, agent.color]);



    return (
        <div
            className={cn(
                'flex flex-col h-full rounded-2xl shadow-2xl overflow-hidden relative',
                className
            )}
        >
            {/* Parchment Background */}
            <div className="absolute inset-0 opacity-5 bg-cover bg-center pointer-events-none"
                style={{ backgroundImage: `url(${'/api/placeholder/400/600'})` }}
            />

            {/* Chat header */}
            <div
                className="relative flex items-center gap-3 p-4 border-b-2 bg-neutral-900/95 backdrop-blur-sm"
                style={{
                    borderBottomColor: `${agent.color}60`,
                }}
            >
                {/* Agent avatar with glow */}
                <div className="relative">
                    <Avatar
                        agent={agent}
                        size="md"
                        showLevel={true}
                        showStatus={true}
                        className="ring-2 transition-all duration-300"
                        style={{
                            '--tw-ring-color': isTyping ? agent.color : agent.color + '40'
                        } as React.CSSProperties}
                    />
                    {isTyping && (
                        <div
                            className="absolute inset-0 rounded-full animate-ping"
                            style={{ backgroundColor: agent.color + '40' }}
                        />
                    )}
                </div>

                {/* Agent info */}
                <div className="flex-1 min-w-0">
                    <h2 className="font-cinzel text-lg font-bold text-neutral-100 truncate flex items-center gap-2">
                        {agent.name}
                        {isTyping && (
                            <Sparkles className="w-4 h-4 animate-pulse" style={{ color: agent.color }} />
                        )}
                    </h2>
                    <p className="text-sm text-neutral-400 truncate">
                        {isTyping ? 'Thinking...' : agent.role}
                    </p>
                </div>

                {/* Header actions */}
                <div className="flex items-center gap-2">
                    <button
                        className="p-2 rounded-lg hover:bg-neutral-800 transition-colors"
                        aria-label="More options"
                    >
                        <MoreVertical className="w-5 h-5 text-neutral-400" />
                    </button>

                    {onClose && (
                        <button
                            onClick={onClose}
                            className="p-2 rounded-lg hover:bg-neutral-800 transition-colors"
                            aria-label="Minimize chat"
                        >
                            <Minimize2 className="w-5 h-5 text-neutral-400" />
                        </button>
                    )}
                </div>
            </div>

            {/* Messages container */}
            <div
                ref={messagesContainerRef}
                className="relative flex-1 overflow-y-auto p-4 space-y-4 bg-neutral-950/50"
                role="log"
                aria-live="polite"
                aria-label="Chat messages"
            >
                {/* Sparkle Trail */}
                {showSparkles && (
                    <SparkleTrail
                        trigger={showSparkles}
                        color={agent.color}
                        onComplete={() => setShowSparkles(false)}
                    />
                )}

                {messages.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-full text-center">
                        <Avatar agent={agent} size="xl" showLevel={false} showStatus={false} />
                        <h3 className="mt-4 font-cinzel text-xl text-neutral-100">
                            Start a conversation with {agent.name}
                        </h3>
                        <p className="mt-2 text-neutral-400 max-w-md">
                            {agent.description}
                        </p>
                    </div>
                ) : (
                    <>
                        {messages.map((message, index) => (
                            <ChatMessage
                                key={message.id}
                                sender={message.role}
                                content={message.content}
                                timestamp={message.timestamp}
                                agentColor={agent.color}
                                agentName={agent.name}
                                showSparkles={index === messages.length - 1 && message.role === 'agent'}
                            />
                        ))}

                        {/* Typing indicator */}
                        {isTyping && (
                            <TypingIndicator
                                agentColor={agent.color}
                                agentName={agent.name}
                            />
                        )}

                        <div ref={messagesEndRef} />
                    </>
                )}
            </div>

            {/* Chat input */}
            <ChatInput
                onSend={onSendMessage}
                agentColor={agent.color}
                placeholder={`Ask ${agent.name}...`}
                disabled={isTyping}
            />
        </div>
    );
}
