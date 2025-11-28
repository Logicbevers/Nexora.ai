import { AgentType } from "@/types/agent";
import { TaskHandoff } from "@/types/collaboration";
import { messageBus } from "./message-bus";

export interface SubTask {
    id: string;
    title: string;
    assignedTo: AgentType;
    status: "pending" | "in_progress" | "completed";
    result?: string;
}

export class TaskManager {
    private tasks: Map<string, SubTask> = new Map();

    createTask(title: string, assignedTo: AgentType): SubTask {
        const id = Math.random().toString(36).substring(7);
        const task: SubTask = {
            id,
            title,
            assignedTo,
            status: "pending",
        };
        this.tasks.set(id, task);

        // Notify via message bus
        messageBus.publish({
            type: "request",
            source: AgentType.BUSINESS_DEVELOPMENT, // Default source for now
            payload: task,
            timestamp: new Date(),
        });

        return task;
    }

    updateTaskStatus(id: string, status: SubTask["status"], result?: string) {
        const task = this.tasks.get(id);
        if (task) {
            task.status = status;
            if (result) task.result = result;
            this.tasks.set(id, task);

            messageBus.publish({
                type: status === "completed" ? "completion" : "update",
                source: task.assignedTo,
                payload: task,
                timestamp: new Date(),
            });
        }
    }

    getTask(id: string): SubTask | undefined {
        return this.tasks.get(id);
    }

    decomposeRequest(userMessage: string): SubTask[] {
        // Mock logic to decompose complex requests
        // In a real system, this would use an LLM
        const subtasks: SubTask[] = [];

        if (userMessage.toLowerCase().includes("marketing plan") && userMessage.toLowerCase().includes("roi")) {
            subtasks.push(this.createTask("Create marketing strategy", AgentType.BUSINESS_DEVELOPMENT));
            subtasks.push(this.createTask("Analyze potential ROI", AgentType.DATA_ANALYST));
        } else if (userMessage.toLowerCase().includes("social media") && userMessage.toLowerCase().includes("email")) {
            subtasks.push(this.createTask("Draft social media posts", AgentType.SOCIAL_MEDIA));
            subtasks.push(this.createTask("Create email campaign", AgentType.EMAIL_MARKETING));
        }

        return subtasks;
    }
}

export const taskManager = new TaskManager();
