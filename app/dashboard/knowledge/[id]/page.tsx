"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { DocumentViewer } from '@/components/knowledge/DocumentViewer';
import { mockDocuments } from '@/lib/knowledge/mockData';
import { ConfirmationModal } from '@/components/ui/ConfirmationModal';
import { ToastContainer, ToastItem, ToastType } from '@/components/ui/Toast';

export default function DocumentDetailPage({ params }: { params: { id: string } }) {
    const router = useRouter();
    const document = mockDocuments.find((doc) => doc.id === params.id);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [toasts, setToasts] = useState<ToastItem[]>([]);

    const addToast = (type: ToastType, message: string) => {
        const id = Date.now().toString();
        setToasts((prev) => [...prev, { id, type, message }]);
    };

    const removeToast = (id: string) => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
    };

    if (!document) {
        return (
            <DashboardLayout>
                <div className="max-w-4xl mx-auto px-4 py-20 text-center">
                    <h1 className="font-cinzel text-3xl font-bold text-stone-300 mb-4">
                        Document Not Found
                    </h1>
                    <p className="text-stone-400 mb-6">
                        The document you&apos;re looking for doesn&apos;t exist or has been removed.
                    </p>
                    <button
                        onClick={() => router.push('/dashboard/knowledge')}
                        className="px-6 py-3 bg-gradient-to-br from-gold-500 to-gold-700 text-stone-950 font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all hover:scale-105"
                    >
                        Back to Knowledge Base
                    </button>
                </div>
            </DashboardLayout>
        );
    }

    const handleEdit = () => {
        router.push(`/dashboard/knowledge/${params.id}/edit`);
    };

    const handleDelete = () => {
        setShowDeleteModal(true);
    };

    const confirmDelete = () => {
        // Simulate deletion
        addToast('success', 'Document deleted successfully');
        setTimeout(() => {
            router.push('/dashboard/knowledge');
        }, 1000);
    };

    const handleShare = () => {
        const url = window.location.href;
        navigator.clipboard.writeText(url);
        addToast('success', 'Link copied to clipboard');
    };

    return (
        <DashboardLayout>
            <div className="px-4 py-8">
                <ToastContainer toasts={toasts} onRemove={removeToast} />

                <ConfirmationModal
                    isOpen={showDeleteModal}
                    title="Delete Document"
                    message="Are you sure you want to delete this document? This action cannot be undone."
                    confirmLabel="Delete"
                    isDestructive={true}
                    onConfirm={confirmDelete}
                    onCancel={() => setShowDeleteModal(false)}
                />

                <DocumentViewer
                    document={document}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                    onShare={handleShare}
                />
            </div>
        </DashboardLayout>
    );
}
