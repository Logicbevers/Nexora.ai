import { NextRequest, NextResponse } from "next/server";
import { centralBrain } from "@/lib/ai/central-brain";
import { AgentType } from "@/types/agent";
import { AgentContext } from "@/types/ai";
import { orchestrator } from "@/lib/ai/orchestrator";

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        const { message, agentId, agentType, history } = body;

        if (!message || !agentType) {
            return NextResponse.json(
                { error: "Missing required fields: message, agentType" },
                { status: 400 }
            );
        }

        // Mock context for now
        const context: AgentContext = {
            userId: "user-123", // Mock user ID
            agentId: agentType, // Use agentType instead of agentId
            recentHistory: history || [],
            userProfile: {
                name: "Admin",
            },
        };

        // Use streaming response
        const encoder = new TextEncoder();
        const stream = new ReadableStream({
            async start(controller) {
                try {
                    await orchestrator.handleComplexRequest(
                        message,
                        context,
                        (chunk) => {
                            controller.enqueue(encoder.encode(chunk));
                        }
                    );
                    controller.close();
                } catch (error) {
                    console.error("Error in stream:", error);
                    controller.error(error);
                }
            },
        });

        return new NextResponse(stream, {
            headers: {
                "Content-Type": "text/plain; charset=utf-8",
                "Transfer-Encoding": "chunked",
            },
        });

    } catch (error) {
        console.error("Error in chat API:", error);
        return NextResponse.json(
            { error: "Internal server error" },
            { status: 500 }
        );
    }
}
