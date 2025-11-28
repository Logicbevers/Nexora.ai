"use client";

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { MessageSquare, Send, Sparkles } from 'lucide-react';

interface Message {
    id: string;
    sender: 'user' | 'agent';
    content: string;
    timestamp: Date;
}

const demoMessages: Omit<Message, 'id' | 'timestamp'>[] = [
    { sender: 'agent', content: "Greetings! I'm your Business Development Manager. How can I help accelerate your growth today?" },
    { sender: 'user', content: "I need help identifying new market opportunities for my SaaS product." },
    { sender: 'agent', content: "Excellent! I'll analyze your target market, identify untapped segments, and create a strategic expansion plan. Let me gather some data..." },
    { sender: 'agent', content: "Based on my analysis, I've identified 3 high-potential market segments with low competition and strong demand. Would you like me to create a detailed go-to-market strategy?" }
];

export function DemoChatWidget() {
    const [messages, setMessages] = useState<Message[]>([]);
    const [isTyping, setIsTyping] = useState(false);
    const [currentMessageIndex, setCurrentMessageIndex] = useState(0);

    useEffect(() => {
        if (currentMessageIndex < demoMessages.length) {
            const timer = setTimeout(() => {
                setIsTyping(true);

                setTimeout(() => {
                    const newMessage: Message = {
                        ...demoMessages[currentMessageIndex],
                        id: `msg-${currentMessageIndex}`,
                        timestamp: new Date()
                    };

                    setMessages(prev => [...prev, newMessage]);
                    setIsTyping(false);
                    setCurrentMessageIndex(prev => prev + 1);
                }, demoMessages[currentMessageIndex].sender === 'agent' ? 1500 : 800);
            }, currentMessageIndex === 0 ? 1000 : 2000);

            return () => clearTimeout(timer);
        }
    }, [currentMessageIndex]);

    return (
        <section className="relative py-24 px-4 md:px-8 overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 bg-gradient-to-b from-stone-950 via-stone-900 to-stone-950" />
            <div className="absolute inset-0 bg-grid-pattern opacity-10" />

            <div className="relative z-10 max-w-5xl mx-auto">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-12"
                >
                    <h2 className="text-4xl md:text-5xl font-cinzel font-bold text-gold-300 mb-4">
                        Experience the Magic
                    </h2>
                    <p className="text-xl text-neutral-400 max-w-2xl mx-auto">
                        Watch how our AI agents collaborate with you in real-time to solve complex business challenges.
                    </p>
                </motion.div>

                {/* Chat Widget */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="relative bg-neutral-900/90 backdrop-blur-xl border-2 border-gold-500/30 rounded-3xl overflow-hidden shadow-2xl"
                >
                    {/* Parchment Texture Overlay */}
                    <div className="absolute inset-0 opacity-5 bg-cover bg-center pointer-events-none"
                        style={{ backgroundImage: `url(${'/api/placeholder/800/600'})` }}
                    />

                    {/* Header */}
                    <div className="relative bg-gradient-to-r from-neutral-800 via-neutral-900 to-neutral-800 border-b border-gold-500/20 p-6">
                        <div className="flex items-center gap-4">
                            <div className="relative">
                                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-gold-500 to-gold-700 flex items-center justify-center">
                                    <Sparkles className="w-8 h-8 text-stone-950" />
                                </div>
                                <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-neutral-900 animate-pulse" />
                            </div>
                            <div>
                                <h3 className="text-xl font-cinzel font-bold text-gold-300">Business Development Manager</h3>
                                <p className="text-sm text-neutral-400">Online • Ready to assist</p>
                            </div>
                        </div>
                    </div>

                    {/* Messages */}
                    <div className="relative p-6 h-[400px] overflow-y-auto space-y-4">
                        {messages.map((message, index) => (
                            <motion.div
                                key={message.id}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.3 }}
                                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                            >
                                <div
                                    className={`max-w-[80%] rounded-2xl p-4 ${message.sender === 'user'
                                            ? 'bg-gold-500/20 border border-gold-500/30 rounded-tr-sm'
                                            : 'bg-neutral-800/80 border border-neutral-700 rounded-tl-sm'
                                        }`}
                                >
                                    <p className="text-neutral-100 leading-relaxed">{message.content}</p>
                                    <p className="text-xs text-neutral-500 mt-2">
                                        {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                    </p>
                                </div>
                            </motion.div>
                        ))}

                        {/* Typing Indicator */}
                        {isTyping && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="flex justify-start"
                            >
                                <div className="bg-neutral-800/80 border border-neutral-700 rounded-2xl rounded-tl-sm p-4">
                                    <div className="flex gap-1">
                                        <motion.div
                                            animate={{ y: [0, -5, 0] }}
                                            transition={{ repeat: Infinity, duration: 0.6, delay: 0 }}
                                            className="w-2 h-2 bg-gold-400 rounded-full"
                                        />
                                        <motion.div
                                            animate={{ y: [0, -5, 0] }}
                                            transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }}
                                            className="w-2 h-2 bg-gold-400 rounded-full"
                                        />
                                        <motion.div
                                            animate={{ y: [0, -5, 0] }}
                                            transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }}
                                            className="w-2 h-2 bg-gold-400 rounded-full"
                                        />
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </div>

                    {/* Input (Disabled for Demo) */}
                    <div className="relative border-t border-gold-500/20 p-4 bg-neutral-900/50">
                        <div className="flex gap-3">
                            <input
                                type="text"
                                placeholder="This is a demo - sign up to chat with real agents!"
                                disabled
                                className="flex-1 bg-neutral-800/50 border border-neutral-700 rounded-xl px-4 py-3 text-neutral-400 cursor-not-allowed"
                            />
                            <button
                                disabled
                                className="px-6 py-3 bg-gold-500/20 border border-gold-500/30 text-gold-400 rounded-xl cursor-not-allowed"
                            >
                                <Send className="w-5 h-5" />
                            </button>
                        </div>
                    </div>
                </motion.div>

                {/* CTA Below Chat */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                    className="text-center mt-8"
                >
                    <p className="text-neutral-400 mb-4">Ready to deploy your own AI workforce?</p>
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-8 py-4 bg-gradient-to-r from-gold-600 via-gold-500 to-gold-600 text-stone-950 font-cinzel font-bold text-lg rounded-xl shadow-2xl"
                    >
                        <span className="flex items-center gap-2">
                            <MessageSquare className="w-5 h-5" />
                            Start Your Free Trial
                        </span>
                    </motion.button>
                </motion.div>
            </div>
        </section>
    );
}
