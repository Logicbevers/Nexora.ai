import { Integration } from './types';

export const mockIntegrations: Integration[] = [
    {
        id: 'google',
        name: 'Google Workspace',
        description: 'Connect Gmail, Calendar, and Drive for seamless productivity',
        logo: '/integrations/google.svg',
        category: 'productivity',
        status: 'connected',
        connectedAt: new Date('2025-01-15'),
        lastSync: new Date('2025-01-25T14:30:00'),
        settings: {
            enabled: true,
            autoSync: true,
            syncInterval: 15,
            notifications: true
        },
        stats: {
            apiCalls: 1250,
            dataSync: 450,
            errors: 2
        },
        oauth: {
            authUrl: 'https://accounts.google.com/o/oauth2/v2/auth',
            scopes: ['email', 'calendar', 'drive']
        }
    },
    {
        id: 'slack',
        name: 'Slack',
        description: 'Integrate team messaging and notifications',
        logo: '/integrations/slack.svg',
        category: 'communication',
        status: 'connected',
        connectedAt: new Date('2025-01-20'),
        lastSync: new Date('2025-01-25T15:00:00'),
        settings: {
            enabled: true,
            autoSync: true,
            syncInterval: 5,
            notifications: true
        },
        stats: {
            apiCalls: 890,
            dataSync: 320,
            errors: 0
        },
        oauth: {
            authUrl: 'https://slack.com/oauth/v2/authorize',
            scopes: ['channels:read', 'chat:write', 'users:read']
        }
    },
    {
        id: 'notion',
        name: 'Notion',
        description: 'Sync your workspace and databases',
        logo: '/integrations/notion.svg',
        category: 'productivity',
        status: 'disconnected',
        oauth: {
            authUrl: 'https://api.notion.com/v1/oauth/authorize',
            scopes: ['read', 'write']
        }
    },
    {
        id: 'microsoft',
        name: 'Microsoft 365',
        description: 'Connect Outlook, Teams, and OneDrive',
        logo: '/integrations/microsoft.svg',
        category: 'productivity',
        status: 'disconnected',
        oauth: {
            authUrl: 'https://login.microsoftonline.com/common/oauth2/v2.0/authorize',
            scopes: ['Mail.Read', 'Calendars.Read', 'Files.Read']
        }
    },
    {
        id: 'salesforce',
        name: 'Salesforce',
        description: 'Integrate your CRM data and workflows',
        logo: '/integrations/salesforce.svg',
        category: 'crm',
        status: 'error',
        connectedAt: new Date('2025-01-10'),
        lastSync: new Date('2025-01-24T10:00:00'),
        settings: {
            enabled: false,
            autoSync: false,
            notifications: false
        },
        stats: {
            apiCalls: 234,
            dataSync: 89,
            errors: 15
        },
        oauth: {
            authUrl: 'https://login.salesforce.com/services/oauth2/authorize',
            scopes: ['api', 'full']
        }
    },
    {
        id: 'hubspot',
        name: 'HubSpot',
        description: 'Connect your marketing and CRM platform',
        logo: '/integrations/hubspot.svg',
        category: 'crm',
        status: 'disconnected',
        oauth: {
            authUrl: 'https://app.hubspot.com/oauth/authorize',
            scopes: ['contacts', 'deals', 'companies']
        }
    },
    {
        id: 'dropbox',
        name: 'Dropbox',
        description: 'Access and sync your cloud files',
        logo: '/integrations/dropbox.svg',
        category: 'storage',
        status: 'disconnected',
        oauth: {
            authUrl: 'https://www.dropbox.com/oauth2/authorize',
            scopes: ['files.content.read', 'files.content.write']
        }
    },
    {
        id: 'zapier',
        name: 'Zapier',
        description: 'Automate workflows with 5000+ apps',
        logo: '/integrations/zapier.svg',
        category: 'other',
        status: 'disconnected',
        oauth: {
            authUrl: 'https://zapier.com/oauth/authorize',
            scopes: ['zap:read', 'zap:write']
        }
    }
];
