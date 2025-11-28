"use client";

import { motion } from 'framer-motion';
import { TeamMember, Role } from '@/lib/team/types';
import { MemberCard } from './MemberCard';

interface MemberGridProps {
    members: TeamMember[];
    currentUserRole: Role;
    onEditRole?: (memberId: string, newRole: Role) => void;
    onRemoveMember?: (memberId: string) => void;
}

export function MemberGrid({ members, currentUserRole, onEditRole, onRemoveMember }: MemberGridProps) {
    if (members.length === 0) {
        return (
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center py-20"
            >
                <div className="max-w-md mx-auto">
                    <div className="w-32 h-32 mx-auto mb-6 bg-gradient-to-br from-stone-700 to-stone-800 rounded-full flex items-center justify-center border-2 border-gold-600">
                        <svg
                            className="w-16 h-16 text-gold-500"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                            />
                        </svg>
                    </div>
                    <h3 className="font-cinzel text-2xl font-bold text-stone-300 mb-2">
                        No Team Members Found
                    </h3>
                    <p className="text-stone-500">
                        Try adjusting your search or invite new members to join your guild.
                    </p>
                </div>
            </motion.div>
        );
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {members.map((member, index) => (
                <motion.div
                    key={member.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                >
                    <MemberCard
                        member={member}
                        currentUserRole={currentUserRole}
                        onEditRole={onEditRole}
                        onRemoveMember={onRemoveMember}
                    />
                </motion.div>
            ))}
        </div>
    );
}
