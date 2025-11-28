"use client";

import { motion } from 'framer-motion';
import { Search, X } from 'lucide-react';
import { useState } from 'react';

interface SearchBarProps {
    onSearch: (query: string) => void;
    placeholder?: string;
}

export function SearchBar({ onSearch, placeholder = "Search documents..." }: SearchBarProps) {
    const [query, setQuery] = useState('');
    const [isFocused, setIsFocused] = useState(false);

    const handleChange = (value: string) => {
        setQuery(value);
        onSearch(value);
    };

    const handleClear = () => {
        setQuery('');
        onSearch('');
    };

    return (
        <motion.div
            className="relative"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
        >
            {/* Scroll-style container */}
            <div
                className={`relative bg-gradient-to-br from-amber-50 via-amber-100 to-amber-50 border-2 rounded-lg transition-all duration-300 ${isFocused ? 'border-gold-500 shadow-lg' : 'border-gold-600'
                    }`}
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence baseFrequency='0.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100' height='100' filter='url(%23noise)' opacity='0.05'/%3E%3C/svg%3E")`,
                }}
            >
                {/* Decorative scroll edges */}
                <svg className="absolute top-0 left-0 right-0 h-2" viewBox="0 0 400 8" preserveAspectRatio="none">
                    <path
                        d="M0,4 Q10,6 20,4 T40,4 T60,4 T80,4 T100,4 T120,4 T140,4 T160,4 T180,4 T200,4 T220,4 T240,4 T260,4 T280,4 T300,4 T320,4 T340,4 T360,4 T380,4 T400,4 L400,0 L0,0 Z"
                        fill="#B8941F"
                        opacity="0.2"
                    />
                </svg>

                {/* Search icon */}
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gold-700">
                    <Search size={20} />
                </div>

                {/* Input */}
                <input
                    type="text"
                    value={query}
                    onChange={(e) => handleChange(e.target.value)}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    placeholder={placeholder}
                    className="w-full pl-12 pr-12 py-4 bg-transparent text-stone-900 placeholder-stone-500 focus:outline-none font-medium"
                />

                {/* Clear button */}
                {query && (
                    <motion.button
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        onClick={handleClear}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-stone-500 hover:text-stone-700 transition-colors"
                    >
                        <X size={20} />
                    </motion.button>
                )}

                {/* Bottom decorative edge */}
                <svg className="absolute bottom-0 left-0 right-0 h-2" viewBox="0 0 400 8" preserveAspectRatio="none">
                    <path
                        d="M0,4 Q10,2 20,4 T40,4 T60,4 T80,4 T100,4 T120,4 T140,4 T160,4 T180,4 T200,4 T220,4 T240,4 T260,4 T280,4 T300,4 T320,4 T340,4 T360,4 T380,4 T400,4 L400,8 L0,8 Z"
                        fill="#B8941F"
                        opacity="0.2"
                    />
                </svg>
            </div>

            {/* Glow effect on focus */}
            {isFocused && (
                <motion.div
                    className="absolute inset-0 rounded-lg pointer-events-none"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    style={{
                        boxShadow: '0 0 20px rgba(212, 175, 55, 0.4)',
                    }}
                />
            )}
        </motion.div>
    );
}
