"use client";

import { AgentMessage } from '@/types/agent';
import { cn } from '@/lib/utils';
import { formatDate } from '@/lib/utils';
import { Copy, RotateCcw } from 'lucide-react';
import { Button } from '../ui/Button';

interface MessageBubbleProps {
    message: AgentMessage;
    agentColor?: string;
    agentAvatar?: string;
    onRetry?: () => void;
}

export default function MessageBubble({
    message,
    agentColor,
    agentAvatar,
    onRetry,
}: MessageBubbleProps) {
    const isAgent = message.role === 'agent';

    const handleCopy = () => {
        navigator.clipboard.writeText(message.content);
    };

    return (
        <div
            className={cn(
                'flex gap-3 mb-4',
                isAgent ? 'justify-start' : 'justify-end'
            )}
        >
            {/* Agent avatar (left side) */}
            {isAgent && agentAvatar && (
                <div className="flex-shrink-0">
                    <img
                        src={agentAvatar}
                        alt="Agent"
                        className="w-10 h-10 rounded-full"
                    />
                </div>
            )}

            {/* Message content */}
            <div
                className={cn(
                    'flex flex-col',
                    isAgent ? 'items-start' : 'items-end',
                    'max-w-[80%] md:max-w-[70%]'
                )}
            >
                {/* Message bubble */}
                <div
                    className={cn(
                        'px-4 py-3 rounded-2xl',
                        isAgent ? 'chat-bubble-agent' : 'chat-bubble-user'
                    )}
                    style={
                        isAgent && agentColor
                            ? {
                                background: `${agentColor}1A`,
                                borderColor: agentColor,
                            }
                            : undefined
                    }
                >
                    <p className="text-sm md:text-base leading-relaxed whitespace-pre-wrap">
                        {message.content}
                    </p>
                </div>

                {/* Timestamp and actions */}
                <div className="flex items-center gap-2 mt-1 px-2">
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                        {formatDate(message.timestamp)}
                    </span>

                    {/* Action buttons */}
                    <div className="flex gap-1">
                        <button
                            onClick={handleCopy}
                            className="p-1 rounded hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                            aria-label="Copy message"
                            title="Copy message"
                        >
                            <Copy className="w-3 h-3 text-gray-500" />
                        </button>

                        {isAgent && onRetry && (
                            <button
                                onClick={onRetry}
                                className="p-1 rounded hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                                aria-label="Retry message"
                                title="Retry message"
                            >
                                <RotateCcw className="w-3 h-3 text-gray-500" />
                            </button>
                        )}
                    </div>
                </div>

                {/* Metadata (if available) */}
                {message.metadata && (
                    <div className="text-xs text-gray-400 mt-1 px-2">
                        {message.metadata.processingTime && (
                            <span>{message.metadata.processingTime}ms</span>
                        )}
                        {message.metadata.model && (
                            <span className="ml-2">• {message.metadata.model}</span>
                        )}
                    </div>
                )}
            </div>

            {/* User avatar placeholder (right side) */}
            {!isAgent && (
                <div className="flex-shrink-0">
                    <div className="w-10 h-10 rounded-full bg-stone-gray flex items-center justify-center text-white font-medium">
                        U
                    </div>
                </div>
            )}
        </div>
    );
}
