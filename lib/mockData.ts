import { Agent, AgentType, AgentStatus, AnimationState, AGENT_CONFIGS } from '@/types/agent';

// Mock data generator for development
export function createMockAgent(type: AgentType, overrides?: Partial<Agent>): Agent {
    const config = AGENT_CONFIGS[type];
    const baseAgent: Agent = {
        id: `agent-${type}-${Date.now()}`,
        ...config,
        level: Math.floor(Math.random() * 20) + 1,
        experience: Math.floor(Math.random() * 800),
        experienceToNextLevel: 1000,
        status: AgentStatus.ONLINE,
        currentAnimation: AnimationState.IDLE,
        workload: Math.floor(Math.random() * 100),
        currentTask: undefined,
        createdAt: new Date(),
        updatedAt: new Date(),
    };

    return { ...baseAgent, ...overrides };
}

export function createMockAgents(): Agent[] {
    return [
        createMockAgent(AgentType.BUSINESS_DEVELOPMENT, {
            currentTask: 'Analyzing Q4 pipeline opportunities',
            workload: 65,
        }),
        createMockAgent(AgentType.CUSTOMER_SUPPORT, {
            currentTask: 'Resolving customer tickets',
            workload: 85,
            status: AgentStatus.BUSY,
        }),
        createMockAgent(AgentType.SOCIAL_MEDIA, {
            currentTask: 'Scheduling weekly content',
            workload: 45,
        }),
        createMockAgent(AgentType.DATA_ANALYST, {
            currentTask: 'Generating monthly reports',
            workload: 70,
        }),
        createMockAgent(AgentType.EMAIL_MARKETING, {
            currentTask: 'A/B testing campaign variants',
            workload: 55,
        }),
    ];
}
