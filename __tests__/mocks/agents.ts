import { Agent, AgentType, AgentStatus, AnimationState } from '@/types/agent'

export const mockAgent: Agent = {
    id: 'test-agent-1',
    type: AgentType.BUSINESS_DEVELOPMENT,
    name: 'Marcus',
    role: 'Business Development Manager',
    description: 'Expert in lead generation and client acquisition',
    avatar: '/avatars/bdm-marcus-1.png',
    color: '#E63946',
    level: 5,
    experience: 2500,
    experienceToNextLevel: 5000,
    status: AgentStatus.ONLINE,
    currentAnimation: AnimationState.IDLE,
    currentTask: undefined,
    workload: 45,
    capabilities: [
        { id: 'cap-1', name: 'Lead Generation', description: 'Generating leads', enabled: true },
        { id: 'cap-2', name: 'Client Outreach', description: 'Reaching out to clients', enabled: true },
        { id: 'cap-3', name: 'Deal Closing', description: 'Closing deals', enabled: true }
    ],
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-15'),
}

export const mockAgents: Agent[] = [
    mockAgent,
    {
        ...mockAgent,
        id: 'test-agent-2',
        type: AgentType.CUSTOMER_SUPPORT,
        name: 'Sophia',
        role: 'Customer Support Specialist',
        color: '#457B9D',
        workload: 67,
    },
    {
        ...mockAgent,
        id: 'test-agent-3',
        type: AgentType.SOCIAL_MEDIA,
        name: 'Luna',
        role: 'Social Media Manager',
        color: '#2A9D8F',
        workload: 23,
    },
]

export const mockAgentResponse = {
    content: 'Hello! How can I assist you today?',
    timestamp: new Date(),
    processingTime: 1.2,
    model: 'gpt-4',
}

export const mockToolExecution = {
    tool: 'send_email',
    params: {
        to: 'client@example.com',
        subject: 'Follow up',
        body: 'Thank you for your interest.',
    },
    result: {
        message: 'Email sent successfully',
    },
}
