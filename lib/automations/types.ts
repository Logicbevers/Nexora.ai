export type WorkflowStatus = 'active' | 'paused' | 'draft';

export interface Trigger {
    id: string;
    type: 'schedule' | 'event' | 'webhook';
    config: Record<string, any>;
    name: string;
    icon: string;
}

export interface Action {
    id: string;
    type: 'email' | 'slack' | 'notification' | 'delay';
    config: Record<string, any>;
    name: string;
    icon: string;
}

export interface Workflow {
    id: string;
    name: string;
    description: string;
    status: WorkflowStatus;
    trigger: Trigger;
    actions: Action[];
    lastRun?: Date;
    stats: {
        runs: number;
        successRate: number;
    };
    createdAt: Date;
}
