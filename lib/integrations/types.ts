export interface Integration {
    id: string;
    name: string;
    description: string;
    logo: string; // URL or path
    category: 'productivity' | 'communication' | 'crm' | 'storage' | 'other';
    status: 'connected' | 'disconnected' | 'error';
    connectedAt?: Date;
    lastSync?: Date;
    settings?: IntegrationSettings;
    stats?: {
        apiCalls: number;
        dataSync: number;
        errors: number;
    };
    oauth?: {
        authUrl: string;
        scopes: string[];
    };
}

export interface IntegrationSettings {
    enabled: boolean;
    autoSync: boolean;
    syncInterval?: number;
    notifications: boolean;
    [key: string]: any; // Service-specific settings
}

export const INTEGRATION_CATEGORIES = {
    productivity: {
        name: 'Productivity',
        color: '#3B82F6',
        icon: 'Briefcase'
    },
    communication: {
        name: 'Communication',
        color: '#10B981',
        icon: 'MessageSquare'
    },
    crm: {
        name: 'CRM',
        color: '#8B5CF6',
        icon: 'Users'
    },
    storage: {
        name: 'Storage',
        color: '#F59E0B',
        icon: 'Database'
    },
    other: {
        name: 'Other',
        color: '#6B7280',
        icon: 'Grid'
    }
};
