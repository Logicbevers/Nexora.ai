export type IntegrationType = "google_calendar" | "gmail" | "crm" | "analytics";

export type IntegrationStatus = "connected" | "disconnected" | "error";

export interface ToolCall {
    id: string;
    tool: string;
    parameters: Record<string, unknown>;
    status: "pending" | "success" | "failure";
    result?: unknown;
    timestamp: Date;
}

export interface IntegrationConfig {
    type: IntegrationType;
    name: string;
    status: IntegrationStatus;
    lastSync?: Date;
}
