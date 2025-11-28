import { centralBrain } from '@/lib/ai/central-brain';
import { AgentType } from '@/types/agent';
import { AgentContext } from '@/types/ai';

const GOLDEN_QUESTIONS = {
    [AgentType.BUSINESS_DEVELOPMENT]: "How can we increase our B2B sales pipeline?",
    [AgentType.CUSTOMER_SUPPORT]: "I can't login to my account.",
    [AgentType.SOCIAL_MEDIA]: "Write a tweet about our new AI launch.",
    [AgentType.DATA_ANALYST]: "Analyze the user retention trends.",
    [AgentType.EMAIL_MARKETING]: "Draft a newsletter subject line for Black Friday."
};

async function validateAgents() {
    console.log("Starting AI Agent Validation...\n");

    for (const [type, question] of Object.entries(GOLDEN_QUESTIONS)) {
        const agentType = type as AgentType;
        console.log(`--- Testing Agent: ${agentType} ---`);
        console.log(`Question: ${question}`);

        const context: AgentContext = {
            userId: "test-user",
            agentId: "test-agent",
            recentHistory: []
        };

        try {
            const start = Date.now();
            const response = await centralBrain.processRequest(question, agentType, context);
            const duration = Date.now() - start;

            console.log(`Response (${duration}ms):`);
            console.log(response.content);
            console.log("\n");
        } catch (error) {
            console.error(`Error testing ${agentType}:`, error);
        }
    }
}

validateAgents();
