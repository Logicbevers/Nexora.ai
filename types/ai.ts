import { AgentType } from "./agent";

export type MessageRole = "user" | "agent" | "system";

export interface LLMRequest {
    messages: {
        role: MessageRole;
        content: string;
    }[];
    agentType: AgentType;
    context?: unknown;
    temperature?: number;
    stream?: boolean;
}

export interface LLMResponse {
    content: string;
    metadata?: {
        model: string;
        tokens: number;
        processingTime: number;
    };
}

export interface AgentContext {
    userId: string;
    agentId: string;
    recentHistory: {
        role: MessageRole;
        content: string;
    }[];
    userProfile?: {
        name: string;
        preferences?: Record<string, any>;
    };
}
