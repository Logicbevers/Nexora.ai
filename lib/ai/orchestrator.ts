import { AgentType } from "@/types/agent";
import { AgentContext, LLMResponse } from "@/types/ai";
import { centralBrain } from "./central-brain";
import { taskManager } from "../collaboration/task-manager";
import { messageBus } from "../collaboration/message-bus";

export class Orchestrator {
    async handleComplexRequest(
        message: string,
        context: AgentContext,
        onChunk: (chunk: string) => void
    ): Promise<void> {
        // 1. Analyze request for multi-agent needs
        const subtasks = taskManager.decomposeRequest(message);

        if (subtasks.length > 0) {
            onChunk("I see this is a complex request. I'll coordinate with the team to handle this.\n\n");

            // 2. Execute subtasks sequentially (mocked for now)
            for (const task of subtasks) {
                onChunk(`**Assigning task to ${task.assignedTo}:** ${task.title}...\n`);

                // Simulate processing time
                await new Promise(resolve => setTimeout(resolve, 1000));

                // Get response from the specific agent
                const response = await centralBrain.processRequest(
                    `Execute task: ${task.title}. Context: ${message}`,
                    task.assignedTo,
                    context
                );

                taskManager.updateTaskStatus(task.id, "completed", response.content);

                onChunk(`\n**${task.assignedTo} says:**\n${response.content}\n\n---\n\n`);
            }

            onChunk("All tasks completed successfully.");
        } else {
            // Single agent flow
            await centralBrain.processStreamRequest(
                message,
                context.agentId as AgentType || AgentType.BUSINESS_DEVELOPMENT,
                context,
                onChunk
            );
        }
    }
}

export const orchestrator = new Orchestrator();
