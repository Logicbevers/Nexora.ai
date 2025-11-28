import { useState, useCallback } from "react";
import { Agent, AgentMessage } from "@/types/agent";

export const useChat = (agent: Agent) => {
    const [messages, setMessages] = useState<AgentMessage[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const sendMessage = useCallback(async (content: string) => {
        if (!content.trim()) return;

        // Add user message immediately
        const userMsg: AgentMessage = {
            id: Date.now().toString(),
            agentId: agent.id,
            content,
            role: "user",
            timestamp: new Date(),
        };

        setMessages((prev) => [...prev, userMsg]);
        setIsLoading(true);
        setError(null);

        try {
            const response = await fetch("/api/chat", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    message: content,
                    agentId: agent.id,
                    agentType: agent.type,
                    history: messages.map(m => ({ role: m.role, content: m.content })),
                }),
            });

            if (!response.ok) throw new Error("Failed to send message");

            // Create placeholder for agent response
            const agentMsgId = (Date.now() + 1).toString();
            const agentMsg: AgentMessage = {
                id: agentMsgId,
                agentId: agent.id,
                content: "",
                role: "agent",
                timestamp: new Date(),
                metadata: { processingTime: 0 },
            };

            setMessages((prev) => [...prev, agentMsg]);

            // Handle streaming response
            const reader = response.body?.getReader();
            const decoder = new TextDecoder();

            if (!reader) throw new Error("No response body");

            let fullContent = "";
            const startTime = Date.now();

            while (true) {
                const { done, value } = await reader.read();
                if (done) break;

                const chunk = decoder.decode(value, { stream: true });
                fullContent += chunk;

                setMessages((prev) =>
                    prev.map((msg) =>
                        msg.id === agentMsgId
                            ? { ...msg, content: fullContent }
                            : msg
                    )
                );
            }

            // Final update with metadata
            const endTime = Date.now();
            setMessages((prev) =>
                prev.map((msg) =>
                    msg.id === agentMsgId
                        ? {
                            ...msg,
                            metadata: {
                                ...msg.metadata,
                                processingTime: endTime - startTime,
                            },
                        }
                        : msg
                )
            );

        } catch (err) {
            console.error("Chat error:", err);
            setError("Failed to get response from agent.");
        } finally {
            setIsLoading(false);
        }
    }, [agent, messages]);

    return {
        messages,
        isLoading,
        error,
        sendMessage,
    };
};
