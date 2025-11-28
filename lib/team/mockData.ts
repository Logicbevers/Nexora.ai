import { TeamMember, PendingInvite } from './types';

export const mockTeamMembers: TeamMember[] = [
    {
        id: '1',
        name: 'You',
        email: 'you@nexora.ai',
        role: 'guild_master',
        joinedAt: new Date('2024-01-15'),
        lastActive: new Date(),
        status: 'active'
    },
    {
        id: '2',
        name: 'Sarah Chen',
        email: 'sarah.chen@nexora.ai',
        role: 'knight',
        joinedAt: new Date('2024-02-20'),
        lastActive: new Date(Date.now() - 1000 * 60 * 30), // 30 minutes ago
        status: 'active'
    },
    {
        id: '3',
        name: 'Marcus Rodriguez',
        email: 'marcus.r@nexora.ai',
        role: 'squire',
        joinedAt: new Date('2024-03-10'),
        lastActive: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
        status: 'active'
    },
    {
        id: '4',
        name: 'Emily Watson',
        email: 'emily.watson@nexora.ai',
        role: 'squire',
        joinedAt: new Date('2024-04-05'),
        lastActive: new Date(Date.now() - 1000 * 60 * 60 * 24), // 1 day ago
        status: 'active'
    },
    {
        id: '5',
        name: 'David Kim',
        email: 'david.kim@nexora.ai',
        role: 'apprentice',
        joinedAt: new Date('2024-05-12'),
        lastActive: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3), // 3 days ago
        status: 'inactive'
    }
];

export const mockPendingInvites: PendingInvite[] = [
    {
        id: 'inv-1',
        email: 'john.doe@example.com',
        role: 'knight',
        sentAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2), // 2 days ago
        expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 24 * 5), // 5 days from now
        sentBy: 'You',
        message: 'Welcome to the team! Looking forward to working with you.'
    },
    {
        id: 'inv-2',
        email: 'alice.johnson@example.com',
        role: 'squire',
        sentAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5), // 5 days ago
        expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 24 * 2), // 2 days from now
        sentBy: 'Sarah Chen'
    }
];
