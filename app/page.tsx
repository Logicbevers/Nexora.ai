"use client";

import { useState, useEffect } from 'react';
import { LandingHero } from "@/components/landing/LandingHero";
import { FeaturesSection } from "@/components/landing/FeaturesSection";
import { DemoChatWidget } from "@/components/landing/DemoChatWidget";
import { SocialProofSection } from "@/components/landing/SocialProofSection";
import { NewsletterSection } from "@/components/landing/NewsletterSection";
import { Footer } from "@/components/landing/Footer";
import { AgentGrid } from "@/components/dashboard/AgentGrid";
import { AGENT_CONFIGS, AgentStatus, AnimationState } from "@/types/agent";
import dynamic from "next/dynamic";

// Lazy load AgentChatSession for better performance
const AgentChatSession = dynamic(
    () => import("@/components/chat/AgentChatSession"),
    {
        loading: () => (
            <div className="bg-neutral-800/30 border border-neutral-700 rounded-2xl p-6">
                <div className="animate-pulse space-y-4">
                    <div className="h-4 bg-neutral-700 rounded w-3/4"></div>
                    <div className="h-4 bg-neutral-700 rounded w-1/2"></div>
                </div>
            </div>
        ),
        ssr: false,
    }
);

export default function Home() {
    const [selectedAgent, setSelectedAgent] = useState<any | null>(null);

    // Generate mock agents from config
    const [agents, setAgents] = useState<any[]>([]);

    useEffect(() => {
        setTimeout(() => {
            setAgents(Object.values(AGENT_CONFIGS).map((config, index) => ({
                ...config,
                id: `agent-${index}`,
                level: 5,
                experience: 2500,
                experienceToNextLevel: 5000,
                status: AgentStatus.ONLINE,
                currentAnimation: AnimationState.IDLE,
                workload: Math.floor(Math.random() * 100),
                createdAt: new Date(),
                updatedAt: new Date(),
            })));
        }, 0);
    }, []);

    return (
        <main className="min-h-screen bg-stone-900 text-neutral-100">
            {/* Hero Section */}
            <LandingHero />

            {/* Features Section */}
            <FeaturesSection />

            {/* Interactive Demo Chat */}
            <DemoChatWidget />

            {/* Social Proof Section */}
            <SocialProofSection />

            {/* Agent Grid Section */}
            <section className="relative py-20 px-4 md:px-8 max-w-7xl mx-auto">
                {/* Background */}
                <div className="absolute inset-0 bg-grid-pattern opacity-10" />
                <div className="absolute inset-0 bg-noise opacity-20" />

                <div className="relative z-10">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-cinzel font-bold text-gold-300 mb-4">
                            Elite Agent Roster
                        </h2>
                        <p className="text-neutral-400 max-w-2xl mx-auto">
                            Select an agent to begin collaboration. Each specialist is equipped with unique skills and capabilities to accelerate your business growth.
                        </p>
                    </div>

                    <AgentGrid
                        agents={agents}
                        onAgentClick={setSelectedAgent}
                    />
                </div>
            </section>

            {/* Newsletter Section */}
            <NewsletterSection />

            {/* Footer */}
            <Footer />

            {/* Selected agent chat session */}
            {selectedAgent && (
                <AgentChatSession
                    agent={selectedAgent}
                    onClose={() => setSelectedAgent(null)}
                />
            )}
        </main>
    );
}
