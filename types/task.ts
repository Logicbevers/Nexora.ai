// Task Types and Interfaces

export enum TaskStatus {
    PENDING = "pending",
    IN_PROGRESS = "in_progress",
    COMPLETED = "completed",
    FAILED = "failed",
    CANCELLED = "cancelled",
}

export enum TaskPriority {
    LOW = "low",
    MEDIUM = "medium",
    HIGH = "high",
    URGENT = "urgent",
}

export interface Task {
    id: string;
    title: string;
    description: string;
    status: TaskStatus;
    priority: TaskPriority;
    assignedAgentId?: string;
    createdBy: string;
    workspaceId: string;
    dependencies: string[]; // Task IDs that must be completed first
    tags: string[];
    dueDate?: Date;
    completedAt?: Date;
    createdAt: Date;
    updatedAt: Date;
}

export interface TaskHandoff {
    id: string;
    taskId: string;
    fromAgentId: string;
    toAgentId: string;
    reason: string;
    sharedData: Record<string, any>;
    handoffAt: Date;
}

export interface TaskResult {
    taskId: string;
    agentId: string;
    result: unknown;
    success: boolean;
    error?: string;
    completedAt: Date;
}
