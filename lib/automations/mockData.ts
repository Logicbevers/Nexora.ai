import { Workflow } from './types';

export const mockWorkflows: Workflow[] = [
    {
        id: 'wf-1',
        name: 'New Lead Welcome',
        description: 'Send a welcome email when a new lead is added to the CRM.',
        status: 'active',
        trigger: {
            id: 'trig-1',
            type: 'event',
            name: 'New Lead Created',
            icon: 'UserPlus',
            config: {}
        },
        actions: [
            {
                id: 'act-1',
                type: 'delay',
                name: 'Wait 5 Minutes',
                icon: 'Clock',
                config: { duration: 300 }
            },
            {
                id: 'act-2',
                type: 'email',
                name: 'Send Welcome Email',
                icon: 'Mail',
                config: { templateId: 'welcome-v1' }
            }
        ],
        lastRun: new Date(Date.now() - 1000 * 60 * 30), // 30 mins ago
        stats: {
            runs: 1245,
            successRate: 98.5
        },
        createdAt: new Date('2025-10-15')
    },
    {
        id: 'wf-2',
        name: 'Weekly Report Generation',
        description: 'Generate and email the weekly performance report to the team.',
        status: 'active',
        trigger: {
            id: 'trig-2',
            type: 'schedule',
            name: 'Every Monday at 9am',
            icon: 'Calendar',
            config: { cron: '0 9 * * 1' }
        },
        actions: [
            {
                id: 'act-3',
                type: 'notification',
                name: 'Generate Report',
                icon: 'FileText',
                config: {}
            },
            {
                id: 'act-4',
                type: 'slack',
                name: 'Post to #general',
                icon: 'MessageSquare',
                config: { channel: 'general' }
            }
        ],
        lastRun: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2), // 2 days ago
        stats: {
            runs: 48,
            successRate: 100
        },
        createdAt: new Date('2025-09-01')
    },
    {
        id: 'wf-3',
        name: 'High Priority Ticket Alert',
        description: 'Notify the support lead when a high priority ticket is created.',
        status: 'paused',
        trigger: {
            id: 'trig-3',
            type: 'webhook',
            name: 'Ticket Created (High)',
            icon: 'AlertTriangle',
            config: {}
        },
        actions: [
            {
                id: 'act-5',
                type: 'slack',
                name: 'Urgent Alert',
                icon: 'Bell',
                config: {}
            }
        ],
        lastRun: new Date(Date.now() - 1000 * 60 * 60 * 24 * 10), // 10 days ago
        stats: {
            runs: 12,
            successRate: 92
        },
        createdAt: new Date('2025-11-01')
    }
];
