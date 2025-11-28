"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Document, CATEGORIES } from '@/lib/knowledge/types';
import { Save, X, Plus } from 'lucide-react';

interface DocumentEditorProps {
    document?: Document;
    onSave: (document: Partial<Document>) => void;
    onCancel: () => void;
}

export function DocumentEditor({ document, onSave, onCancel }: DocumentEditorProps) {
    const [title, setTitle] = useState(document?.title || '');
    const [content, setContent] = useState(document?.content || '');
    const [category, setCategory] = useState<Document['category']>(document?.category || 'general');
    const [tags, setTags] = useState<string[]>(document?.tags || []);
    const [newTag, setNewTag] = useState('');
    const [isSaving, setIsSaving] = useState(false);

    const handleAddTag = () => {
        if (newTag.trim() && !tags.includes(newTag.trim())) {
            setTags([...tags, newTag.trim()]);
            setNewTag('');
        }
    };

    const handleRemoveTag = (tagToRemove: string) => {
        setTags(tags.filter((tag) => tag !== tagToRemove));
    };

    const handleSave = async () => {
        setIsSaving(true);

        const documentData: Partial<Document> = {
            id: document?.id,
            title,
            content,
            excerpt: content.substring(0, 150),
            category,
            tags,
            updatedAt: new Date()
        };

        await onSave(documentData);
        setIsSaving(false);
    };

    const isValid = title.trim().length > 0 && content.trim().length > 0;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-5xl mx-auto"
        >
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
                <h1 className="font-cinzel text-3xl font-bold text-stone-300">
                    {document ? 'Edit Document' : 'New Document'}
                </h1>
                <div className="flex gap-3">
                    <button
                        onClick={onCancel}
                        className="flex items-center gap-2 px-4 py-2 bg-stone-700 text-stone-300 font-semibold rounded-lg hover:bg-stone-600 transition-colors"
                    >
                        <X size={16} />
                        <span>Cancel</span>
                    </button>
                    <button
                        onClick={handleSave}
                        disabled={!isValid || isSaving}
                        className="flex items-center gap-2 px-6 py-2 bg-gradient-to-br from-gold-500 to-gold-700 text-stone-950 font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                    >
                        <Save size={16} />
                        <span>{isSaving ? 'Saving...' : 'Save Document'}</span>
                    </button>
                </div>
            </div>

            {/* Editor container */}
            <div
                className="bg-gradient-to-br from-amber-50 via-amber-100 to-amber-50 rounded-lg border-2 border-gold-600 shadow-2xl overflow-hidden"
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

                <div className="p-8 pt-12 space-y-6">
                    {/* Title input */}
                    <div>
                        <label className="block font-cinzel font-bold text-stone-900 mb-2">
                            Document Title
                        </label>
                        <input
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="Enter document title..."
                            className="w-full px-4 py-3 bg-white/50 border-2 border-gold-600/30 rounded-lg text-stone-900 placeholder-stone-500 focus:outline-none focus:ring-2 focus:ring-gold-500 focus:border-transparent font-cinzel text-2xl font-bold"
                        />
                    </div>

                    {/* Category selector */}
                    <div>
                        <label className="block font-cinzel font-bold text-stone-900 mb-2">
                            Category
                        </label>
                        <div className="grid grid-cols-5 gap-3">
                            {Object.values(CATEGORIES).map((cat) => (
                                <button
                                    key={cat.id}
                                    onClick={() => setCategory(cat.id as Document['category'])}
                                    className={`p-3 rounded-lg border-2 transition-all ${category === cat.id
                                            ? 'border-gold-600 bg-gold-100 shadow-lg scale-105'
                                            : 'border-stone-300 bg-white/50 hover:border-gold-400'
                                        }`}
                                >
                                    <div className="font-semibold text-sm text-stone-900">{cat.name}</div>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Tags input */}
                    <div>
                        <label className="block font-cinzel font-bold text-stone-900 mb-2">
                            Tags
                        </label>
                        <div className="flex flex-wrap gap-2 mb-3">
                            {tags.map((tag) => (
                                <span
                                    key={tag}
                                    className="flex items-center gap-2 px-3 py-1 bg-stone-200 text-stone-700 rounded-full border border-stone-300"
                                >
                                    <span className="text-sm font-medium">#{tag}</span>
                                    <button
                                        onClick={() => handleRemoveTag(tag)}
                                        className="text-stone-500 hover:text-stone-700"
                                    >
                                        <X size={14} />
                                    </button>
                                </span>
                            ))}
                        </div>
                        <div className="flex gap-2">
                            <input
                                type="text"
                                value={newTag}
                                onChange={(e) => setNewTag(e.target.value)}
                                onKeyPress={(e) => e.key === 'Enter' && handleAddTag()}
                                placeholder="Add a tag..."
                                className="flex-1 px-4 py-2 bg-white/50 border-2 border-gold-600/30 rounded-lg text-stone-900 placeholder-stone-500 focus:outline-none focus:ring-2 focus:ring-gold-500 focus:border-transparent"
                            />
                            <button
                                onClick={handleAddTag}
                                className="px-4 py-2 bg-gradient-to-br from-gold-500 to-gold-700 text-stone-950 font-semibold rounded-lg hover:shadow-lg transition-all"
                            >
                                <Plus size={16} />
                            </button>
                        </div>
                    </div>

                    {/* Content textarea */}
                    <div>
                        <label className="block font-cinzel font-bold text-stone-900 mb-2">
                            Content
                        </label>
                        <textarea
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                            placeholder="Write your document content here... (Markdown supported)"
                            rows={20}
                            className="w-full px-4 py-3 bg-white/50 border-2 border-gold-600/30 rounded-lg text-stone-900 placeholder-stone-500 focus:outline-none focus:ring-2 focus:ring-gold-500 focus:border-transparent font-mono text-sm resize-y"
                        />
                        <p className="text-xs text-stone-600 mt-2">
                            {content.length} characters
                        </p>
                    </div>
                </div>

                {/* Torn edge effect (bottom) */}
                <svg className="absolute bottom-0 left-0 right-0 h-6" viewBox="0 0 400 24" preserveAspectRatio="none">
                    <path
                        d="M0,12 Q10,8 20,12 T40,12 T60,12 T80,12 T100,12 T120,12 T140,12 T160,12 T180,12 T200,12 T220,12 T240,12 T260,12 T280,12 T300,12 T320,12 T340,12 T360,12 T380,12 T400,12 L400,24 L0,24 Z"
                        fill="#B8941F"
                        opacity="0.3"
                    />
                </svg>
            </div>
        </motion.div>
    );
}
