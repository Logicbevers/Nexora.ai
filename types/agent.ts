// Agent Types and Interfaces

export enum AgentType {
    BUSINESS_DEVELOPMENT = "business_development",
    CUSTOMER_SUPPORT = "customer_support",
    SOCIAL_MEDIA = "social_media",
    DATA_ANALYST = "data_analyst",
    EMAIL_MARKETING = "email_marketing",
}

export enum AgentStatus {
    ONLINE = "online",
    BUSY = "busy",
    OFFLINE = "offline",
}

export enum AnimationState {
    IDLE = "idle",
    THINKING = "thinking",
    SPEAKING = "speaking",
    HAPPY = "happy",
    ALERT = "alert",
    TIRED = "tired",
    LEVEL_UP = "level_up",
}

export interface AgentCapability {
    id: string;
    name: string;
    description: string;
    enabled: boolean;
}

export interface Agent {
    id: string;
    type: AgentType;
    name: string;
    role: string;
    description: string;
    avatar: string;
    color: string; // Primary theme color
    level: number;
    experience: number;
    experienceToNextLevel: number;
    status: AgentStatus;
    currentAnimation: AnimationState;
    capabilities: AgentCapability[];
    currentTask?: string;
    workload: number; // 0-100 percentage
    createdAt: Date;
    updatedAt: Date;
}

export interface AgentMessage {
    id: string;
    agentId: string;
    content: string;
    role: "user" | "agent";
    timestamp: Date;
    metadata?: {
        tokens?: number;
        model?: string;
        processingTime?: number;
    };
}

export interface AgentConversation {
    id: string;
    agentId: string;
    userId: string;
    messages: AgentMessage[];
    createdAt: Date;
    updatedAt: Date;
}

// Agent configuration for each type
export const AGENT_CONFIGS: Record<AgentType, Omit<Agent, "id" | "level" | "experience" | "experienceToNextLevel" | "status" | "currentAnimation" | "currentTask" | "workload" | "createdAt" | "updatedAt">> = {
    [AgentType.BUSINESS_DEVELOPMENT]: {
        type: AgentType.BUSINESS_DEVELOPMENT,
        name: "Marcus",
        role: "Business Development Manager",
        description: "Expert in lead generation, outreach strategies, and pipeline management",
        avatar: "/avatars/bdm-avatar.png",
        color: "#E63946", // War Red
        capabilities: [
            { id: "lead_gen", name: "Lead Generation", description: "Find and qualify potential leads", enabled: true },
            { id: "outreach", name: "Outreach Campaigns", description: "Create and manage outreach strategies", enabled: true },
            { id: "pipeline", name: "Pipeline Management", description: "Track and optimize sales pipeline", enabled: true },
            { id: "market_research", name: "Market Research", description: "Analyze market trends and opportunities", enabled: true },
        ],
    },
    [AgentType.CUSTOMER_SUPPORT]: {
        type: AgentType.CUSTOMER_SUPPORT,
        name: "Sophia",
        role: "Customer Support Specialist",
        description: "Dedicated to resolving customer issues and ensuring satisfaction",
        avatar: "/avatars/support-avatar.png",
        color: "#457B9D", // Sky Blue
        capabilities: [
            { id: "ticket_handling", name: "Ticket Management", description: "Handle and resolve support tickets", enabled: true },
            { id: "faq", name: "FAQ Responses", description: "Provide instant answers to common questions", enabled: true },
            { id: "escalation", name: "Issue Escalation", description: "Identify and escalate critical issues", enabled: true },
            { id: "sentiment", name: "Sentiment Analysis", description: "Analyze customer sentiment and feedback", enabled: true },
        ],
    },
    [AgentType.SOCIAL_MEDIA]: {
        type: AgentType.SOCIAL_MEDIA,
        name: "Luna",
        role: "Social Media Manager",
        description: "Creative content creator and community engagement expert",
        avatar: "/avatars/social-media-avatar.png",
        color: "#2A9D8F", // Forest Green
        capabilities: [
            { id: "content_creation", name: "Content Creation", description: "Create engaging social media posts", enabled: true },
            { id: "scheduling", name: "Post Scheduling", description: "Schedule posts across platforms", enabled: true },
            { id: "engagement", name: "Engagement Tracking", description: "Monitor and respond to engagement", enabled: true },
            { id: "trends", name: "Trend Analysis", description: "Identify and leverage trending topics", enabled: true },
        ],
    },
    [AgentType.DATA_ANALYST]: {
        type: AgentType.DATA_ANALYST,
        name: "Atlas",
        role: "Data Analyst",
        description: "Transform data into actionable insights and visualizations",
        avatar: "/avatars/data-analyst-avatar.png",
        color: "#D4AF37", // Rich Gold
        capabilities: [
            { id: "visualization", name: "Data Visualization", description: "Create charts and dashboards", enabled: true },
            { id: "reports", name: "Report Generation", description: "Generate comprehensive reports", enabled: true },
            { id: "insights", name: "Insights Extraction", description: "Extract meaningful insights from data", enabled: true },
            { id: "predictive", name: "Predictive Analytics", description: "Forecast trends and outcomes", enabled: true },
        ],
    },
    [AgentType.EMAIL_MARKETING]: {
        type: AgentType.EMAIL_MARKETING,
        name: "Nova",
        role: "Email Marketing Specialist",
        description: "Craft compelling email campaigns that convert",
        avatar: "/avatars/email-marketing-avatar.png",
        color: "#6B7B8C", // Stone Gray
        capabilities: [
            { id: "campaigns", name: "Campaign Creation", description: "Design and launch email campaigns", enabled: true },
            { id: "ab_testing", name: "A/B Testing", description: "Test and optimize email performance", enabled: true },
            { id: "segmentation", name: "List Segmentation", description: "Segment audiences for targeted campaigns", enabled: true },
            { id: "performance", name: "Performance Tracking", description: "Track opens, clicks, and conversions", enabled: true },
        ],
    },
};
