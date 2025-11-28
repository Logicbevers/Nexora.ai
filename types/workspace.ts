// Workspace and User Types

export enum UserRole {
    OWNER = "owner",
    ADMIN = "admin",
    MEMBER = "member",
    VIEWER = "viewer",
}

export interface User {
    id: string;
    email: string;
    name: string;
    avatar?: string;
    role: UserRole;
    workspaceIds: string[];
    createdAt: Date;
    updatedAt: Date;
}

export interface Workspace {
    id: string;
    name: string;
    description?: string;
    ownerId: string;
    members: WorkspaceMember[];
    settings: WorkspaceSettings;
    createdAt: Date;
    updatedAt: Date;
}

export interface WorkspaceMember {
    userId: string;
    role: UserRole;
    joinedAt: Date;
}

export interface WorkspaceSettings {
    enabledAgents: string[]; // Agent IDs
    integrations: {
        googleCalendar: boolean;
        gmail: boolean;
        facebook: boolean;
        notion: boolean;
        crm: boolean;
    };
    notifications: {
        email: boolean;
        inApp: boolean;
    };
}

export interface Team {
    id: string;
    name: string;
    workspaceId: string;
    memberIds: string[];
    agentIds: string[];
    createdAt: Date;
    updatedAt: Date;
}
