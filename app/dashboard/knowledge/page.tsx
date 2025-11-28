"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { DocumentGrid } from '@/components/knowledge/DocumentGrid';
import { mockDocuments } from '@/lib/knowledge/mockData';
import { Plus, Search } from 'lucide-react';
import { motion } from 'framer-motion';

export default function KnowledgePage() {
    const router = useRouter();
    const [documents] = useState(mockDocuments);
    const [searchQuery, setSearchQuery] = useState('');

    const filteredDocuments = documents.filter((doc) =>
        doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        doc.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
        doc.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()))
    );

    const handleDocumentClick = (id: string) => {
        router.push(`/dashboard/knowledge/${id}`);
    };

    return (
        <DashboardLayout>
            <div className="max-w-7xl mx-auto px-4 py-8">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-8"
                >
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h1 className="font-cinzel text-4xl font-bold text-stone-900 mb-2">
                                Knowledge Base
                            </h1>
                        </div>
                        <input
                            type="text"
                            placeholder="Search documents, tags, or content..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-12 pr-4 py-4 bg-gradient-to-br from-amber-50 via-amber-100 to-amber-50 border-2 border-gold-600 rounded-lg text-stone-900 placeholder-stone-500 focus:outline-none focus:ring-2 focus:ring-gold-500 focus:border-transparent transition-all"
                            style={{
                                backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence baseFrequency='0.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100' height='100' filter='url(%23noise)' opacity='0.05'/%3E%3C/svg%3E")`,
                            }}
                        />
                    </div>
                </motion.div>

                {/* Stats */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8"
                >
                    {[
                        { label: 'Total Documents', value: documents.length, color: 'from-blue-500 to-blue-700' },
                        { label: 'Guides', value: documents.filter(d => d.category === 'guides').length, color: 'from-green-500 to-green-700' },
                        { label: 'FAQs', value: documents.filter(d => d.category === 'faqs').length, color: 'from-purple-500 to-purple-700' },
                        { label: 'Policies', value: documents.filter(d => d.category === 'policies').length, color: 'from-red-500 to-red-700' },
                    ].map((stat, index) => (
                        <div
                            key={stat.label}
                            className="p-4 bg-gradient-to-br from-amber-50 via-amber-100 to-amber-50 border-2 border-gold-600 rounded-lg"
                        >
                            <div className={`inline-block px-3 py-1 bg-gradient-to-br ${stat.color} text-white font-bold rounded-full text-2xl mb-2`}>
                                {stat.value}
                            </div>
                            <p className="text-sm text-stone-600 font-medium">{stat.label}</p>
                        </div>
                    ))}
                </motion.div>

                {/* Document grid */}
                <DocumentGrid
                    documents={filteredDocuments}
                    onDocumentClick={handleDocumentClick}
                />
            </div>
        </DashboardLayout>
    );
}
