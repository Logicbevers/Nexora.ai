"use client";

import { motion } from 'framer-motion';
import { Document } from '@/lib/knowledge/types';
import { CategoryBadge } from './CategoryBadge';
import { Clock, User, Share2, Edit, Trash2, ArrowLeft } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { useRouter } from 'next/navigation';

interface DocumentViewerProps {
    document: Document;
    onEdit?: () => void;
    onDelete?: () => void;
    onShare?: () => void;
}

export function DocumentViewer({ document, onEdit, onDelete, onShare }: DocumentViewerProps) {
    const router = useRouter();

    return (
        <div className="max-w-4xl mx-auto">
            {/* Back button */}
            <motion.button
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                onClick={() => router.back()}
                className="flex items-center gap-2 text-stone-400 hover:text-gold-500 transition-colors mb-6"
            >
                <ArrowLeft size={20} />
                <span className="font-medium">Back to Knowledge Base</span>
            </motion.button>

            {/* Document container */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="relative bg-gradient-to-br from-amber-50 via-amber-100 to-amber-50 rounded-lg border-2 border-gold-600 shadow-2xl overflow-hidden"
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence baseFrequency='0.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100' height='100' filter='url(%23noise)' opacity='0.05'/%3E%3C/svg%3E")`,
                }}
            >
                {/* Torn edge effect (top) */}
                <svg className="absolute top-0 left-0 right-0 h-6" viewBox="0 0 400 24" preserveAspectRatio="none">
                    <path
                        d="M0,12 Q10,16 20,12 T40,12 T60,12 T80,12 T100,12 T120,12 T140,12 T160,12 T180,12 T200,12 T220,12 T240,12 T260,12 T280,12 T300,12 T320,12 T340,12 T360,12 T380,12 T400,12 L400,0 L0,0 Z"
                        fill="#B8941F"
                        opacity="0.3"
                    />
                </svg>

                {/* Header */}
                <div className="relative p-8 pt-12 border-b-2 border-gold-600/30">
                    {/* Category badge */}
                    <div className="absolute top-4 right-4">
                        <CategoryBadge category={document.category} size="md" />
                    </div>

                    {/* Title */}
                    <h1 className="font-cinzel text-4xl font-bold text-stone-900 mb-4 pr-24">
                        {document.title}
                    </h1>

                    {/* Metadata */}
                    <div className="flex flex-wrap items-center gap-4 text-sm text-stone-600 mb-4">
                        <div className="flex items-center gap-2">
                            <User size={16} />
                            <span className="font-medium">{document.author.name}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Clock size={16} />
                            <span>Updated {formatDistanceToNow(document.updatedAt, { addSuffix: true })}</span>
                        </div>
                    </div>

                    {/* Tags */}
                    {document.tags.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                            {document.tags.map((tag) => (
                                <span
                                    key={tag}
                                    className="px-3 py-1 text-xs font-medium bg-stone-200 text-stone-700 rounded-full border border-stone-300"
                                >
                                    #{tag}
                                </span>
                            ))}
                        </div>
                    )}
                </div>

                {/* Content */}
                <div className="p-8">
                    <div className="prose prose-stone max-w-none">
                        <div
                            className="text-stone-800 leading-relaxed whitespace-pre-wrap"
                            dangerouslySetInnerHTML={{ __html: document.content.replace(/\n/g, '<br/>') }}
                        />
                    </div>
                </div>

                {/* Action buttons */}
                <div className="p-6 border-t-2 border-gold-600/30 flex items-center justify-between">
                    <div className="flex gap-3">
                        {onEdit && (
                            <button
                                onClick={onEdit}
                                className="flex items-center gap-2 px-4 py-2 bg-gradient-to-br from-blue-500 to-blue-700 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all hover:scale-105"
                            >
                                <Edit size={16} />
                                <span>Edit</span>
                            </button>
                        )}
                        {onShare && (
                            <button
                                onClick={onShare}
                                className="flex items-center gap-2 px-4 py-2 bg-gradient-to-br from-green-500 to-green-700 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all hover:scale-105"
                            >
                                <Share2 size={16} />
                                <span>Share</span>
                            </button>
                        )}
                    </div>
                    {onDelete && (
                        <button
                            onClick={onDelete}
                            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-br from-red-500 to-red-700 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all hover:scale-105"
                        >
                            <Trash2 size={16} />
                            <span>Delete</span>
                        </button>
                    )}
                </div>

                {/* Torn edge effect (bottom) */}
                <svg className="absolute bottom-0 left-0 right-0 h-6" viewBox="0 0 400 24" preserveAspectRatio="none">
                    <path
                        d="M0,12 Q10,8 20,12 T40,12 T60,12 T80,12 T100,12 T120,12 T140,12 T160,12 T180,12 T200,12 T220,12 T240,12 T260,12 T280,12 T300,12 T320,12 T340,12 T360,12 T380,12 T400,12 L400,24 L0,24 Z"
                        fill="#B8941F"
                        opacity="0.3"
                    />
                </svg>
            </motion.div>
        </div>
    );
}
