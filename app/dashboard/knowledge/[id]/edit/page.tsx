"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { DocumentEditor } from '@/components/knowledge/DocumentEditor';
import { mockDocuments } from '@/lib/knowledge/mockData';
import { Document } from '@/lib/knowledge/types';

export default function EditDocumentPage({ params }: { params: { id: string } }) {
    const router = useRouter();
    const document = mockDocuments.find((doc) => doc.id === params.id);

    if (!document) {
        return (
            <DashboardLayout>
                <div className="max-w-4xl mx-auto px-4 py-20 text-center">
                    <h1 className="font-cinzel text-3xl font-bold text-stone-300 mb-4">
                        Document Not Found
                    </h1>
                    <p className="text-stone-400 mb-6">
                        The document you&apos;re trying to edit doesn&apos;t exist.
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

    const handleSave = async (updatedDocument: Partial<Document>) => {
        // TODO: Implement actual save logic (API call)
        console.log('Saving document:', updatedDocument);

        // Simulate save delay
        await new Promise((resolve) => setTimeout(resolve, 1000));

        // Navigate back to document view
        router.push(`/dashboard/knowledge/${params.id}`);
    };

    const handleCancel = () => {
        router.push(`/dashboard/knowledge/${params.id}`);
    };

    return (
        <DashboardLayout>
            <div className="px-4 py-8">
                <DocumentEditor
                    document={document}
                    onSave={handleSave}
                    onCancel={handleCancel}
                />
            </div>
        </DashboardLayout>
    );
}
