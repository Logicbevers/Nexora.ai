"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useMemo } from "react";
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { ProfileHeader } from "@/components/profile/ProfileHeader";
import { LargeLevelBadge } from "@/components/profile/LargeLevelBadge";
import { AgentPartyRow } from "@/components/profile/AgentPartyRow";
import { AchievementGrid } from "@/components/profile/AchievementGrid";
import { AGENT_CONFIGS, AgentStatus, AnimationState } from "@/types/agent";
import { Award, Zap, Target, Shield, Star, Crown } from "lucide-react";

export default function ProfilePage() {
    const { data: session } = useSession();
    const router = useRouter();

    if (!session) {
        router.push("/login");
        return null;
    }

    const user = session.user;

    // Placeholder data; replace with real data fetching
    const level = 5;
    const xp = 3400;
    const xpToNextLevel = 5000;

    // Mock agents from config
    const agents = useMemo(() => Object.values(AGENT_CONFIGS).map((config, index) => ({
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
    })), []);

    // Mock achievements
    const achievements = [
        {
            id: '1',
            name: 'First Command',
            description: 'Successfully deployed your first agent',
            icon: 'zap' as const,
            unlocked: true,
            unlockedAt: new Date('2025-11-01'),
            rarity: 'common' as const
        },
        {
            id: '2',
            name: 'Task Master',
            description: 'Completed 100 tasks across all agents',
            icon: 'target' as const,
            unlocked: true,
            unlockedAt: new Date('2025-11-15'),
            rarity: 'rare' as const
        },
        {
            id: '3',
            name: 'Guild Leader',
            description: 'Reached Level 5 Commander status',
            icon: 'crown' as const,
            unlocked: true,
            unlockedAt: new Date('2025-11-20'),
            rarity: 'epic' as const
        },
        {
            id: '4',
            name: 'Secure Channel',
            description: 'Enabled 2FA and secure settings',
            icon: 'shield' as const,
            unlocked: true,
            unlockedAt: new Date('2025-11-05'),
            rarity: 'common' as const
        },
        {
            id: '5',
            name: 'Elite Squad',
            description: 'Recruited 4 specialized agents',
            icon: 'star' as const,
            unlocked: true,
            unlockedAt: new Date('2025-11-25'),
            rarity: 'legendary' as const
        },
        {
            id: '6',
            name: 'Efficiency Expert',
            description: 'Achieved 500% productivity boost',
            icon: 'trophy' as const,
            unlocked: true,
            unlockedAt: new Date('2025-11-22'),
            rarity: 'rare' as const
        }
    ];

    return (
        <DashboardLayout>
            <div className="max-w-4xl mx-auto space-y-8">
                <ProfileHeader user={user} />
                <LargeLevelBadge level={level} xp={xp} xpToNextLevel={xpToNextLevel} />
                <AgentPartyRow agents={agents} />
                <AchievementGrid achievements={achievements} />
            </div>
        </DashboardLayout>
    );
}
