"use client";

import { Agent } from "@/types/agent";
import { useChat } from "@/hooks/useChat";
import ChatWindow from "./ChatWindow";

interface AgentChatSessionProps {
    agent: Agent;
    onClose: () => void;
}

export default function AgentChatSession({ agent, onClose }: AgentChatSessionProps) {
    const { messages, sendMessage, isLoading } = useChat(agent);

    // Update agent animation state based on loading
    const agentWithStatus = {
        ...agent,
        currentAnimation: isLoading ? "thinking" : "idle",
    } as Agent;

    return (
        <div className="fixed bottom-4 right-4 w-96 h-[600px] z-50 animate-summon">
            <ChatWindow
                agent={agentWithStatus}
                messages={messages}
                onSendMessage={sendMessage}
                onClose={onClose}
                className="h-full shadow-2xl border border-neutral-700 bg-neutral-900/95 backdrop-blur-xl bg-noise"
            />
        </div>
    );
}
