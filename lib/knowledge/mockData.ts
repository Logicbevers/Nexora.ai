import { Document } from './types';

export const mockDocuments: Document[] = [
    {
        id: '1',
        title: 'Getting Started with Nexora',
        content: '# Welcome to Nexora\n\nLearn how to set up your first agent and start automating your workflow...',
        excerpt: 'Learn how to set up your first agent and start automating your workflow with our comprehensive getting started guide.',
        category: 'guides',
        tags: ['onboarding', 'setup', 'basics'],
        author: {
            id: 'user1',
            name: 'Admin',
            avatar: '/avatars/admin.png'
        },
        createdAt: new Date('2025-01-01'),
        updatedAt: new Date('2025-01-15'),
        sharedWith: ['agent1', 'agent2'],
        isPublic: true
    },
    {
        id: '2',
        title: 'Agent Configuration Best Practices',
        content: '# Agent Configuration\n\nOptimize your agents for maximum efficiency...',
        excerpt: 'Optimize your agents for maximum efficiency with these proven configuration strategies and best practices.',
        category: 'guides',
        tags: ['agents', 'configuration', 'optimization'],
        author: {
            id: 'user1',
            name: 'Admin'
        },
        createdAt: new Date('2025-01-05'),
        updatedAt: new Date('2025-01-20'),
        sharedWith: ['agent1'],
        isPublic: true
    },
    {
        id: '3',
        title: 'Frequently Asked Questions',
        content: '# FAQ\n\n## How do I create a new agent?\n\nTo create a new agent...',
        excerpt: 'Common questions and answers about using Nexora, including agent creation, billing, and troubleshooting.',
        category: 'faqs',
        tags: ['help', 'support', 'common-issues'],
        author: {
            id: 'user1',
            name: 'Support Team'
        },
        createdAt: new Date('2025-01-10'),
        updatedAt: new Date('2025-01-25'),
        sharedWith: [],
        isPublic: true
    },
    {
        id: '4',
        title: 'Privacy Policy',
        content: '# Privacy Policy\n\nYour privacy is important to us...',
        excerpt: 'Our commitment to protecting your data and privacy. Learn about how we collect, use, and safeguard your information.',
        category: 'policies',
        tags: ['privacy', 'legal', 'compliance'],
        author: {
            id: 'user1',
            name: 'Legal Team'
        },
        createdAt: new Date('2025-01-01'),
        updatedAt: new Date('2025-01-01'),
        sharedWith: [],
        isPublic: true
    },
    {
        id: '5',
        title: 'API Documentation',
        content: '# API Reference\n\nComplete API documentation for developers...',
        excerpt: 'Complete API documentation for developers. Learn how to integrate Nexora with your existing systems and workflows.',
        category: 'resources',
        tags: ['api', 'developers', 'integration'],
        author: {
            id: 'user1',
            name: 'Dev Team'
        },
        createdAt: new Date('2025-01-12'),
        updatedAt: new Date('2025-01-22'),
        sharedWith: ['agent3'],
        isPublic: false
    },
    {
        id: '6',
        title: 'Team Collaboration Guide',
        content: '# Team Collaboration\n\nWork together effectively with your team...',
        excerpt: 'Work together effectively with your team using Nexora. Best practices for collaboration, communication, and coordination.',
        category: 'guides',
        tags: ['team', 'collaboration', 'productivity'],
        author: {
            id: 'user2',
            name: 'Product Team'
        },
        createdAt: new Date('2025-01-18'),
        updatedAt: new Date('2025-01-28'),
        sharedWith: ['agent1', 'agent2', 'agent3'],
        isPublic: true
    }
];
