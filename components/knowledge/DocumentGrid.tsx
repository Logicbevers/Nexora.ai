"use client";

import { motion } from 'framer-motion';
import { Document } from '@/lib/knowledge/types';
import { DocumentCard } from './DocumentCard';
import Masonry from 'react-masonry-css';

interface DocumentGridProps {
    documents: Document[];
    onDocumentClick: (id: string) => void;
    loading?: boolean;
}

export function DocumentGrid({ documents, onDocumentClick, loading = false }: DocumentGridProps) {
    const breakpointColumns = {
        default: 3,
        1280: 2,
        768: 1
    };

    if (loading) {
        return (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                    <div
                        key={i}
                        className="h-80 bg-gradient-to-br from-amber-50 via-amber-100 to-amber-50 rounded-lg border-2 border-gold-600 animate-pulse"
                    />
                ))}
            </div>
        );
    }

    if (documents.length === 0) {
        return (
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center py-20"
            >
                <div className="max-w-md mx-auto">
                    <div className="w-32 h-32 mx-auto mb-6 bg-gradient-to-br from-amber-100 to-amber-200 rounded-full flex items-center justify-center">
                        <svg
                            className="w-16 h-16 text-gold-600"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                            />
                        </svg>
                    </div>
                    <h3 className="font-cinzel text-2xl font-bold text-stone-900 mb-2">
                        No Documents Found
                    </h3>
                    <p className="text-stone-600 mb-6">
                        Start building your knowledge base by creating your first document.
                    </p>
                    <button className="px-6 py-3 bg-gradient-to-br from-gold-500 to-gold-700 text-stone-950 font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all hover:scale-105">
                        Create Document
                    </button>
                </div>
            </motion.div>
        );
    }

    return (
        <Masonry
            breakpointCols={breakpointColumns}
            className="flex -ml-6 w-auto"
            columnClassName="pl-6 bg-clip-padding"
        >
            {documents.map((document, index) => (
                <motion.div
                    key={document.id}
                    className="mb-6"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                >
                    <DocumentCard
                        document={document}
                        onClick={() => onDocumentClick(document.id)}
                    />
                </motion.div>
            ))}
        </Masonry>
    );
}
