import { ToolCall } from "@/types/integration";

export class MockIntegrationService {
    private toolCalls: ToolCall[] = [];

    async executeTool(tool: string, params: unknown): Promise<unknown> {
        console.log(`[MockIntegrationService] Executing tool: ${tool}`, params);

        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 1500));

        let result;
        switch (tool) {
            case 'calendar_schedule_meeting':
                const scheduleParams = params as { subject: string; time: string; participants: string[] };
                result = this.scheduleMeeting(scheduleParams);
                break;
            case 'gmail_send_email':
                const emailParams = params as { to: string; subject: string; body: string };
                result = this.sendEmail(emailParams);
                break;
            case 'crm_create_lead':
                const leadParams = params as { name: string; company: string; email: string };
                result = this.createLead(leadParams);
                break;
            case 'analytics_get_metrics':
                const analyticsParams = params as { metric: string; period: string };
                result = this.getAnalytics(analyticsParams);
                break;
            default:
                throw new Error(`Unknown tool: ${tool}`);
        }

        this.logToolCall(tool, params, result);
        return result;
    }

    private scheduleMeeting(params: { subject: string; time: string; participants: string[] }) {
        return {
            status: "success",
            message: `Meeting '${params.subject}' scheduled for ${params.time} with ${params.participants.join(", ")}`,
            eventId: "evt_" + Math.random().toString(36).substring(7),
            link: "https://meet.google.com/abc-defg-hij"
        };
    }

    private sendEmail(params: { to: string; subject: string; body: string }) {
        return {
            status: "success",
            message: `Email sent to ${params.to}`,
            messageId: "msg_" + Math.random().toString(36).substring(7)
        };
    }

    private createLead(params: { name: string; company: string; email: string }) {
        return {
            status: "success",
            message: `Lead ${params.name} from ${params.company} added to CRM`,
            leadId: "lead_" + Math.random().toString(36).substring(7)
        };
    }

    private getAnalytics(params: { metric: string; period: string }) {
        // Mock data generation
        const value = Math.floor(Math.random() * 1000) + 500;
        const growth = Math.floor(Math.random() * 20) + 5;
        return {
            metric: params.metric,
            period: params.period,
            value: value,
            growth: `+${growth}%`,
            chartData: [100, 120, 115, 134, 168, 190, 210]
        };
    }

    private logToolCall(tool: string, params: unknown, result: unknown) {
        this.toolCalls.push({
            id: Math.random().toString(36).substring(7),
            tool,
            parameters: params as Record<string, unknown>,
            status: "success",
            result,
            timestamp: new Date()
        });
    }

    getHistory(): ToolCall[] {
        return this.toolCalls;
    }
}

export const integrationService = new MockIntegrationService();
