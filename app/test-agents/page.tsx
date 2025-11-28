"use client";

import { useState } from 'react';
import { AGENT_CONFIGS, AgentType, AgentStatus, AnimationState } from '@/types/agent';
import AgentChatSession from '@/components/chat/AgentChatSession';

export default function TestAgentsPage() {
    const [selectedAgentType, setSelectedAgentType] = useState<AgentType | null>(null);

    // Create agent instances for testing
    const agents = Object.entries(AGENT_CONFIGS).map(([type, config]) => ({
        ...config,
        id: `test-${type}`,
        type: type as AgentType,
        level: 5,
        experience: 2500,
        experienceToNextLevel: 5000,
        status: AgentStatus.ONLINE,
        currentAnimation: AnimationState.IDLE,
        workload: 0,
        createdAt: new Date(),
        updatedAt: new Date(),
    }));

    const selectedAgent = agents.find(a => a.type === selectedAgentType);

    return (
        <div className="min-h-screen bg-neutral-950 p-8">
            <div className="max-w-6xl mx-auto">
                <h1 className="text-4xl font-cinzel font-bold text-gold-300 mb-8">
                    AI Agent Testing Interface
                </h1>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
                    {agents.map((agent) => (
                        <button
                            key={agent.id}
                            onClick={() => setSelectedAgentType(agent.type)}
                            className="p-6 rounded-xl bg-neutral-900/80 border border-neutral-700 hover:border-gold-500/50 transition-all text-left"
                            style={{
                                borderColor: selectedAgentType === agent.type ? agent.color : undefined,
                            }}
                        >
                            <div className="flex items-center gap-3 mb-2">
                                <div
                                    className="w-3 h-3 rounded-full"
                                    style={{ backgroundColor: agent.color }}
                                />
                                <h3 className="font-cinzel font-bold text-neutral-100">
                                    {agent.name}
                                </h3>
                            </div>
                            <p className="text-sm text-neutral-400">{agent.role}</p>
                            <p className="text-xs text-neutral-500 mt-2">
                                Type: {agent.type}
                            </p>
                        </button>
                    ))}
                </div>

                {selectedAgentType && (
                    <div className="bg-neutral-900/50 border border-gold-500/20 rounded-2xl p-6">
                        <h2 className="text-2xl font-cinzel font-bold text-gold-300 mb-4">
                            Testing: {selectedAgent?.name}
                        </h2>
                        <div className="bg-neutral-800/50 rounded-xl p-4 mb-4">
                            <h3 className="font-semibold text-neutral-200 mb-2">Golden Questions:</h3>
                            <ul className="text-sm text-neutral-400 space-y-1">
                                {selectedAgentType === AgentType.BUSINESS_DEVELOPMENT && (
                                    <>
                                        <li>• What are the top 3 growth strategies for a SaaS startup?</li>
                                        <li>• How should I approach partnership negotiations with enterprise clients?</li>
                                        <li>• What metrics should I track for business development success?</li>
                                    </>
                                )}
                                {selectedAgentType === AgentType.CUSTOMER_SUPPORT && (
                                    <>
                                        <li>• A customer is frustrated about a delayed order. How should I handle this?</li>
                                        <li>• What&apos;s the best way to de-escalate an angry customer?</li>
                                        <li>• How can I improve customer satisfaction scores?</li>
                                    </>
                                )}
                                {selectedAgentType === AgentType.SOCIAL_MEDIA && (
                                    <>
                                        <li>• What&apos;s the best time to post on LinkedIn for B2B engagement?</li>
                                        <li>• How can I increase engagement on our social media posts?</li>
                                        <li>• What type of content performs best on Instagram vs Twitter?</li>
                                    </>
                                )}
                                {selectedAgentType === AgentType.DATA_ANALYST && (
                                    <>
                                        <li>• What KPIs should I track for an e-commerce business?</li>
                                        <li>• How do I identify trends in customer behavior data?</li>
                                        <li>• What&apos;s the best way to present data insights to executives?</li>
                                    </>
                                )}
                                {selectedAgentType === AgentType.EMAIL_MARKETING && (
                                    <>
                                        <li>• How can I improve email open rates?</li>
                                        <li>• What&apos;s the best subject line strategy for promotional emails?</li>
                                        <li>• How should I segment my email list for better conversions?</li>
                                    </>
                                )}
                            </ul>
                        </div>
                    </div>
                )}

                <div className="mt-8 bg-neutral-900/50 border border-purple-500/20 rounded-2xl p-6">
                    <h2 className="text-2xl font-cinzel font-bold text-purple-300 mb-4">
                        Advanced Testing: Multi-Agent Orchestration
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="bg-neutral-800/50 rounded-xl p-4">
                            <h3 className="font-semibold text-neutral-200 mb-2">Scenario 1: Launch Campaign</h3>
                            <p className="text-sm text-neutral-400 mb-2">Triggers Social Media & Email Marketing agents.</p>
                            <code className="block bg-neutral-950 p-2 rounded text-xs text-purple-200 mb-2">
                                &quot;I need a social media and email campaign for our new product launch.&quot;
                            </code>
                        </div>
                        <div className="bg-neutral-800/50 rounded-xl p-4">
                            <h3 className="font-semibold text-neutral-200 mb-2">Scenario 2: Strategy & Analysis</h3>
                            <p className="text-sm text-neutral-400 mb-2">Triggers Business Dev & Data Analyst agents.</p>
                            <code className="block bg-neutral-950 p-2 rounded text-xs text-purple-200 mb-2">
                                &quot;Create a marketing plan and analyze the potential ROI.&quot;
                            </code>
                        </div>
                    </div>
                </div>
            </div>

            {/* Chat Session */}
            {selectedAgent && (
                <AgentChatSession
                    agent={selectedAgent}
                    onClose={() => setSelectedAgentType(null)}
                />
            )}
        </div>
    );
}
