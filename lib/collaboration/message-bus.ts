import { AgentType } from "@/types/agent";
import { CollaborationEvent } from "@/types/collaboration";

type EventHandler = (event: CollaborationEvent) => void;

export class MessageBus {
    private subscribers: Map<string, EventHandler[]> = new Map();
    private eventLog: CollaborationEvent[] = [];

    subscribe(eventType: string, handler: EventHandler) {
        if (!this.subscribers.has(eventType)) {
            this.subscribers.set(eventType, []);
        }
        this.subscribers.get(eventType)?.push(handler);
    }

    unsubscribe(eventType: string, handler: EventHandler) {
        const handlers = this.subscribers.get(eventType);
        if (handlers) {
            this.subscribers.set(
                eventType,
                handlers.filter((h) => h !== handler)
            );
        }
    }

    publish(event: CollaborationEvent) {
        this.eventLog.push(event);

        // Notify specific event subscribers
        const handlers = this.subscribers.get(event.type);
        if (handlers) {
            handlers.forEach((handler) => handler(event));
        }

        // Notify wildcard subscribers (all events)
        const allHandlers = this.subscribers.get("*");
        if (allHandlers) {
            allHandlers.forEach((handler) => handler(event));
        }

        console.log(`[MessageBus] Event: ${event.type} from ${event.source}`, event.payload);
    }

    getHistory(): CollaborationEvent[] {
        return this.eventLog;
    }

    clearHistory() {
        this.eventLog = [];
    }
}

// Singleton instance
export const messageBus = new MessageBus();
