"use client";

import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, XCircle, AlertCircle, X } from 'lucide-react';
import { useEffect } from 'react';

export type ToastType = 'success' | 'error' | 'warning';

interface ToastProps {
    type: ToastType;
    message: string;
    onClose: () => void;
    duration?: number;
}

export interface ToastItem {
    id: string;
    type: ToastType;
    message: string;
}

export function Toast({ type, message, onClose, duration = 3000 }: ToastProps) {
    useEffect(() => {
        const timer = setTimeout(onClose, duration);
        return () => clearTimeout(timer);
    }, [duration, onClose]);

    const config = {
        success: {
            icon: CheckCircle,
            color: 'from-green-500 to-green-700',
            borderColor: 'border-green-600'
        },
        error: {
            icon: XCircle,
            color: 'from-red-500 to-red-700',
            borderColor: 'border-red-600'
        },
        warning: {
            icon: AlertCircle,
            color: 'from-amber-500 to-amber-700',
            borderColor: 'border-amber-600'
        }
    };

    const { icon: Icon, color, borderColor } = config[type];

    return (
        <motion.div
            initial={{ opacity: 0, y: -50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -50, scale: 0.9 }}
            className={`flex items-center gap-3 px-4 py-3 bg-gradient-to-br ${color} text-white rounded-lg shadow-lg border-2 ${borderColor} min-w-[300px]`}
        >
            <Icon size={24} />
            <p className="flex-1 font-medium">{message}</p>
            <button
                onClick={onClose}
                className="p-1 hover:bg-white/20 rounded transition-colors"
            >
                <X size={16} />
            </button>
        </motion.div>
    );
}

interface ToastContainerProps {
    toasts: ToastItem[];
    onRemove: (id: string) => void;
}

export function ToastContainer({ toasts, onRemove }: ToastContainerProps) {
    return (
        <div className="fixed top-4 right-4 z-50 space-y-2">
            <AnimatePresence>
                {toasts.map((toast) => (
                    <Toast
                        key={toast.id}
                        type={toast.type}
                        message={toast.message}
                        onClose={() => onRemove(toast.id)}
                    />
                ))}
            </AnimatePresence>
        </div>
    );
}
