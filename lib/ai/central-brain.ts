import { AgentType } from "@/types/agent";
import { AgentContext, LLMRequest, LLMResponse } from "@/types/ai";
import { LLMService, MockLLMService } from "./llm-service";
import { getSystemPrompt } from "./prompts";
import { integrationService } from "../integrations/mock-service";

export class CentralBrain {
    private llmService: LLMService;

    constructor() {
        // In the future, we can switch this to a real OpenAI/Gemini service
        this.llmService = new MockLLMService();
    }

    async processRequest(
        message: string,
        agentType: AgentType,
        context: AgentContext
    ): Promise<LLMResponse> {
        // 1. Construct the prompt with system instructions and context
        const systemPrompt = getSystemPrompt(agentType);

        // 2. Prepare the LLM request
        const request: LLMRequest = {
            messages: [
                { role: "system", content: systemPrompt },
                ...context.recentHistory,
                { role: "user", content: message },
            ],
            agentType,
            context,
        };

        // 3. Call the LLM service
        return await this.llmService.generateResponse(request);
    }

    async processStreamRequest(
        message: string,
        agentType: AgentType,
        context: AgentContext,
        onChunk: (chunk: string) => void
    ): Promise<void> {
        // 1. Check for tool usage intent (Mock logic)
        let toolResult = "";

        if (message.toLowerCase().includes("schedule") && message.toLowerCase().includes("meeting")) {
            onChunk("I'll handle that scheduling for you...\n");
            const result = await integrationService.executeTool("schedule_meeting", {
                subject: "Meeting from Chat",
                time: "Next Tuesday 2 PM",
                participants: ["client@example.com"]
            });
            toolResult = `\n[System: Tool 'schedule_meeting' executed successfully. Result: ${(result as { message: string }).message}]`;
        } else if (message.toLowerCase().includes("send") && message.toLowerCase().includes("email")) {
            onChunk("Drafting and sending that email now...\n");
            const result = await integrationService.executeTool("send_email", {
                to: "client@example.com",
                subject: "Follow up",
                body: "Here is the information you requested."
            });
            toolResult = `\n[System: Tool 'send_email' executed successfully. Result: ${(result as { message: string }).message}]`;
        } else if (message.toLowerCase().includes("lead") && (message.toLowerCase().includes("add") || message.toLowerCase().includes("create"))) {
            onChunk("Adding new lead to the CRM...\n");
            const result = await integrationService.executeTool("create_lead", {
                name: "John Doe",
                company: "Acme Corp",
                email: "john@acme.com"
            });
            toolResult = `\n[System: Tool 'create_lead' executed successfully. Result: ${(result as { message: string }).message}]`;
        }

        // 2. Prepare request with tool result if any
        const fullMessage = message + toolResult;

        const request: LLMRequest = {
            messages: [
                { role: "system", content: getSystemPrompt(agentType) },
                ...context.recentHistory,
                { role: 'user', content: fullMessage }
            ],
            agentType,
            temperature: 0.7,
            stream: true,
            context
        };

        // 3. Get streaming response from LLM
        await this.llmService.streamResponse(request, onChunk);
    }
}

// Singleton instance
export const centralBrain = new CentralBrain();
