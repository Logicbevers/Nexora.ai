"use client";

import { useState, useRef, useEffect } from 'react';
import { Send, Paperclip, Smile } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';

interface ChatInputProps {
    onSend: (message: string) => void;
    agentColor?: string;
    placeholder?: string;
    disabled?: boolean;
}

export default function ChatInput({
    onSend,
    agentColor,
    placeholder = 'Type your message...',
    disabled = false,
}: ChatInputProps) {
    const [message, setMessage] = useState('');
    const textareaRef = useRef<HTMLTextAreaElement>(null);

    // Auto-resize textarea
    useEffect(() => {
        if (textareaRef.current) {
            textareaRef.current.style.height = 'auto';
            textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
        }
    }, [message]);

    const handleSend = () => {
        if (message.trim() && !disabled) {
            onSend(message.trim());
            setMessage('');
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    return (
        <div className="border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 p-4">
            <div className="flex items-end gap-2">
                {/* File attachment button */}
                <button
                    className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors flex-shrink-0"
                    aria-label="Attach file"
                    title="Attach file"
                >
                    <Paperclip className="w-5 h-5 text-gray-500" />
                </button>

                {/* Message input */}
                <div className="flex-1 relative">
                    <textarea
                        ref={textareaRef}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder={placeholder}
                        disabled={disabled}
                        rows={1}
                        className={cn(
                            'w-full px-4 py-3 pr-12 rounded-2xl resize-none',
                            'border-2 border-gray-300 dark:border-gray-600',
                            'focus:outline-none focus:ring-2 focus:ring-offset-2',
                            'bg-gray-50 dark:bg-gray-800',
                            'text-gray-900 dark:text-gray-100',
                            'placeholder:text-gray-500',
                            'transition-all',
                            'max-h-32 overflow-y-auto',
                            disabled && 'opacity-50 cursor-not-allowed'
                        )}
                        style={{
                            // focusRing: agentColor ? `2px solid ${agentColor}` : undefined,
                        }}
                        aria-label="Message input"
                    />

                    {/* Emoji button */}
                    <button
                        className="absolute right-3 bottom-3 p-1 rounded hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                        aria-label="Add emoji"
                        title="Add emoji"
                    >
                        <Smile className="w-5 h-5 text-gray-500" />
                    </button>
                </div>

                {/* Send button */}
                <Button
                    onClick={handleSend}
                    disabled={!message.trim() || disabled}
                    variant="primary"
                    size="lg"
                    agentColor={agentColor}
                    className="flex-shrink-0"
                    aria-label="Send message"
                >
                    <Send className="w-5 h-5" />
                </Button>
            </div>

            {/* Keyboard shortcut hint */}
            <p className="text-xs text-gray-500 mt-2 text-center">
                Press <kbd className="px-1 py-0.5 bg-gray-200 dark:bg-gray-700 rounded text-xs">Enter</kbd> to send, <kbd className="px-1 py-0.5 bg-gray-200 dark:bg-gray-700 rounded text-xs">Shift+Enter</kbd> for new line
            </p>
        </div>
    );
}
