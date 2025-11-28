export type Role = 'guild_master' | 'knight' | 'squire' | 'apprentice';

export interface TeamMember {
    id: string;
    name: string;
    email: string;
    avatar?: string;
    role: Role;
    joinedAt: Date;
    lastActive: Date;
    status: 'active' | 'inactive';
}

export interface PendingInvite {
    id: string;
    email: string;
    role: Role;
    sentAt: Date;
    expiresAt: Date;
    sentBy: string;
    message?: string;
}

export const ROLE_CONFIG = {
    guild_master: {
        name: 'Guild Master',
        color: '#D4AF37',
        icon: 'Crown',
        permissions: ['all'],
        description: 'Full access to all features and settings'
    },
    knight: {
        name: 'Knight',
        color: '#C0C0C0',
        icon: 'Sword',
        permissions: ['manage_members', 'edit_settings', 'view', 'edit'],
        description: 'Can manage members and edit settings'
    },
    squire: {
        name: 'Squire',
        color: '#CD7F32',
        icon: 'Shield',
        permissions: ['view', 'edit'],
        description: 'Standard access with view and edit permissions'
    },
    apprentice: {
        name: 'Apprentice',
        color: '#78716C',
        icon: 'BookOpen',
        permissions: ['view'],
        description: 'Read-only access to view content'
    }
};
