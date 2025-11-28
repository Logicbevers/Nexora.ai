"use client";

import { motion } from 'framer-motion';
import { Document } from '@/lib/knowledge/types';
import { CategoryBadge } from './CategoryBadge';
import { Clock, User } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

interface DocumentCardProps {
    document: Document;
    onClick: () => void;
}

export function DocumentCard({ document, onClick }: DocumentCardProps) {
    return (
        <motion.div
            className="relative cursor-pointer group"
            onClick={onClick}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -8, transition: { duration: 0.2 } }}
        >
            {/* Parchment card */}
            <div
                className="relative h-full bg-gradient-to-br from-amber-50 via-amber-100 to-amber-50 rounded-lg border-2 border-gold-600 shadow-lg overflow-hidden"
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence baseFrequency='0.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100' height='100' filter='url(%23noise)' opacity='0.05'/%3E%3C/svg%3E")`,
                }}
            >
                {/* Torn edge effect (top) */}
                <svg className="absolute top-0 left-0 right-0 h-4" viewBox="0 0 400 16" preserveAspectRatio="none">
                    <path
                        d="M0,8 Q10,12 20,8 T40,8 T60,8 T80,8 T100,8 T120,8 T140,8 T160,8 T180,8 T200,8 T220,8 T240,8 T260,8 T280,8 T300,8 T320,8 T340,8 T360,8 T380,8 T400,8 L400,0 L0,0 Z"
                        fill="#B8941F"
                        opacity="0.3"
                    />
                </svg>

                {/* Category badge (top-right) */}
                <div className="absolute top-2 right-2 z-10">
                    <CategoryBadge category={document.category} size="sm" />
                </div>

                {/* Content */}
                <div className="p-6 pt-8">
                    {/* Title */}
                    <h3 className="font-cinzel font-bold text-xl text-stone-900 mb-3 pr-16 line-clamp-2">
                        {document.title}
                    </h3>

                    {/* Excerpt */}
                    <p className="text-stone-700 text-sm mb-4 line-clamp-3">
                        {document.excerpt}
                    </p>

                    {/* Tags */}
                    {document.tags.length > 0 && (
                        <div className="flex flex-wrap gap-2 mb-4">
                            {document.tags.slice(0, 3).map((tag) => (
                                <span
                                    key={tag}
                                    className="px-2 py-1 text-xs font-medium bg-stone-200 text-stone-700 rounded-full border border-stone-300"
                                >
                                    #{tag}
                                </span>
                            ))}
                            {document.tags.length > 3 && (
                                <span className="px-2 py-1 text-xs font-medium text-stone-500">
                                    +{document.tags.length - 3} more
                                </span>
                            )}
                        </div>
                    )}

                    {/* Metadata */}
                    <div className="flex items-center justify-between text-xs text-stone-600 pt-4 border-t border-stone-300">
                        <div className="flex items-center gap-1">
                            <User size={12} />
                            <span>{document.author.name}</span>
                        </div>
                        <div className="flex items-center gap-1">
                            <Clock size={12} />
                            <span>{formatDistanceToNow(document.updatedAt, { addSuffix: true })}</span>
                        </div>
                    </div>
                </div>

                {/* Torn edge effect (bottom) */}
                <svg className="absolute bottom-0 left-0 right-0 h-4" viewBox="0 0 400 16" preserveAspectRatio="none">
                    <path
                        d="M0,8 Q10,4 20,8 T40,8 T60,8 T80,8 T100,8 T120,8 T140,8 T160,8 T180,8 T200,8 T220,8 T240,8 T260,8 T280,8 T300,8 T320,8 T340,8 T360,8 T380,8 T400,8 L400,16 L0,16 Z"
                        fill="#B8941F"
                        opacity="0.3"
                    />
                </svg>
            </div>

            {/* Hover glow effect */}
            <motion.div
                className="absolute inset-0 rounded-lg pointer-events-none"
                animate={{
                    boxShadow: [
                        '0 0 20px rgba(212, 175, 55, 0)',
                        '0 0 30px rgba(212, 175, 55, 0.4)',
                        '0 0 20px rgba(212, 175, 55, 0)'
                    ]
                }}
                transition={{
                    repeat: Infinity,
                    duration: 2,
                    ease: 'easeInOut'
                }}
            />
        </motion.div>
    );
}
