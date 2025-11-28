import { AgentType } from "./agent";

export interface TaskHandoff {
    taskId: string;
    fromAgent: AgentType;
    toAgent: AgentType;
    reason: string;
    context: unknown;
    status: "pending" | "accepted" | "rejected" | "completed";
    timestamp: Date;
}

export interface CollaborationRequest {
    id: string;
    requester: AgentType;
    target: AgentType;
    type: "query" | "task" | "review";
    content: string;
    priority: "low" | "medium" | "high";
    status: "pending" | "in_progress" | "completed";
}

export interface SharedContext {
    sessionId: string;
    activeAgents: AgentType[];
    keyInsights: string[];
    artifacts: Record<string, any>; // Shared documents, data, etc.
    lastUpdate: Date;
}

export interface CollaborationEvent {
    type: "handoff" | "request" | "update" | "completion";
    source: AgentType;
    payload: unknown;
    timestamp: Date;
}
