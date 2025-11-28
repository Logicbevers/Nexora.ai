"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { DocumentEditor } from '@/components/knowledge/DocumentEditor';
import { Document } from '@/lib/knowledge/types';

export default function NewDocumentPage() {
    const router = useRouter();

    const handleSave = async (newDocument: Partial<Document>) => {
        // TODO: Implement actual save logic (API call)
        console.log('Creating new document:', newDocument);

        // Simulate save delay
        await new Promise((resolve) => setTimeout(resolve, 1000));

        // Navigate back to knowledge base
        router.push('/dashboard/knowledge');
    };

    const handleCancel = () => {
        router.push('/dashboard/knowledge');
    };

    return (
        <DashboardLayout>
            <div className="px-4 py-8">
                <DocumentEditor
                    onSave={handleSave}
                    onCancel={handleCancel}
                />
            </div>
        </DashboardLayout>
    );
}
