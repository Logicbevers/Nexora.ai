export interface Document {
    id: string;
    title: string;
    content: string; // Markdown or HTML
    excerpt: string; // First 150 chars
    category: 'faqs' | 'guides' | 'policies' | 'resources' | 'general';
    tags: string[];
    author: {
        id: string;
        name: string;
        avatar?: string;
    };
    createdAt: Date;
    updatedAt: Date;
    sharedWith: string[]; // Agent IDs
    isPublic: boolean;
}

export interface Category {
    id: string;
    name: string;
    color: string;
    icon: string;
    count: number;
}

export const CATEGORIES: Record<string, Category> = {
    faqs: {
        id: 'faqs',
        name: 'FAQs',
        color: '#3B82F6',
        icon: 'HelpCircle',
        count: 0
    },
    guides: {
        id: 'guides',
        name: 'Guides',
        color: '#10B981',
        icon: 'BookOpen',
        count: 0
    },
    policies: {
        id: 'policies',
        name: 'Policies',
        color: '#EF4444',
        icon: 'Shield',
        count: 0
    },
    resources: {
        id: 'resources',
        name: 'Resources',
        color: '#8B5CF6',
        icon: 'Package',
        count: 0
    },
    general: {
        id: 'general',
        name: 'General',
        color: '#D4AF37',
        icon: 'FileText',
        count: 0
    }
};
