"use client";

import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle } from 'lucide-react';

interface ConfirmationModalProps {
    isOpen: boolean;
    title: string;
    message: string;
    confirmLabel?: string;
    cancelLabel?: string;
    isDestructive?: boolean;
    onConfirm: () => void;
    onCancel: () => void;
}

export function ConfirmationModal({
    isOpen,
    title,
    message,
    confirmLabel = 'Confirm',
    cancelLabel = 'Cancel',
    isDestructive = false,
    onConfirm,
    onCancel
}: ConfirmationModalProps) {
    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4"
                onClick={onCancel}
            >
                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.9, opacity: 0 }}
                    onClick={(e) => e.stopPropagation()}
                    className="relative max-w-md w-full bg-gradient-to-br from-stone-800 to-stone-900 rounded-lg border-2 border-gold-600 shadow-2xl overflow-hidden p-6 text-center"
                >
                    {/* Icon */}
                    <div className="mx-auto w-16 h-16 mb-4 rounded-full bg-red-900/30 flex items-center justify-center border-2 border-red-500/50">
                        <AlertTriangle className="w-8 h-8 text-red-500" />
                    </div>

                    {/* Content */}
                    <h3 className="font-cinzel text-xl font-bold text-stone-100 mb-2">
                        {title}
                    </h3>
                    <p className="text-stone-400 mb-6">
                        {message}
                    </p>

                    {/* Buttons */}
                    <div className="flex gap-3">
                        <button
                            onClick={onCancel}
                            className="flex-1 px-4 py-2 bg-stone-700 text-stone-300 font-semibold rounded-lg hover:bg-stone-600 transition-colors"
                        >
                            {cancelLabel}
                        </button>
                        <button
                            onClick={onConfirm}
                            className={`flex-1 px-4 py-2 font-semibold rounded-lg transition-colors ${isDestructive
                                    ? 'bg-red-600 text-white hover:bg-red-700'
                                    : 'bg-gold-600 text-stone-950 hover:bg-gold-700'
                                }`}
                        >
                            {confirmLabel}
                        </button>
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
}
