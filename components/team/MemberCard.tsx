"use client";

import { motion } from 'framer-motion';
import { TeamMember, Role } from '@/lib/team/types';
import { RoleBadge } from './RoleBadge';
import { MoreVertical, Clock, Mail } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { useState } from 'react';

interface MemberCardProps {
    member: TeamMember;
    currentUserRole: Role;
    onEditRole?: (memberId: string, newRole: Role) => void;
    onRemoveMember?: (memberId: string) => void;
}

export function MemberCard({ member, currentUserRole, onEditRole, onRemoveMember }: MemberCardProps) {
    const [showMenu, setShowMenu] = useState(false);
    const canManage = currentUserRole === 'guild_master' || currentUserRole === 'knight';
    const cannotRemove = member.role === 'guild_master';

    return (
        <motion.div
            className="relative group"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
        >
            {/* Parchment card */}
            <div
                className="relative h-full bg-gradient-to-br from-amber-50 via-amber-100 to-amber-50 rounded-lg border-2 border-gold-600 shadow-lg overflow-hidden"
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence baseFrequency='0.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100' height='100' filter='url(%23noise)' opacity='0.05'/%3E%3C/svg%3E")`,
                }}
            >
                {/* Torn edge effect (top) */}
                <svg className="absolute top-0 left-0 right-0 h-4" viewBox="0 0 400 16" preserveAspectRatio="none">
                    <path
                        d="M0,8 Q10,12 20,8 T40,8 T60,8 T80,8 T100,8 T120,8 T140,8 T160,8 T180,8 T200,8 T220,8 T240,8 T260,8 T280,8 T300,8 T320,8 T340,8 T360,8 T380,8 T400,8 L400,0 L0,0 Z"
                        fill="#B8941F"
                        opacity="0.3"
                    />
                </svg>

                {/* Role badge (top-right) */}
                <div className="absolute top-2 right-2 z-10">
                    <RoleBadge role={member.role} size="sm" />
                </div>

                {/* Action menu (top-left, only if can manage) */}
                {canManage && !cannotRemove && (
                    <div className="absolute top-3 left-3 z-10">
                        <button
                            onClick={() => setShowMenu(!showMenu)}
                            className="p-2 bg-stone-200 rounded-lg hover:bg-stone-300 transition-colors"
                        >
                            <MoreVertical size={16} className="text-stone-700" />
                        </button>

                        {/* Dropdown menu */}
                        {showMenu && (
                            <div className="absolute top-full left-0 mt-1 bg-white border-2 border-gold-600 rounded-lg shadow-xl min-w-[150px] overflow-hidden">
                                <button
                                    onClick={() => {
                                        onEditRole?.(member.id, member.role);
                                        setShowMenu(false);
                                    }}
                                    className="w-full px-4 py-2 text-left text-sm hover:bg-amber-50 transition-colors"
                                >
                                    Edit Role
                                </button>
                                <button
                                    onClick={() => {
                                        onRemoveMember?.(member.id);
                                        setShowMenu(false);
                                    }}
                                    className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50 transition-colors"
                                >
                                    Remove Member
                                </button>
                            </div>
                        )}
                    </div>
                )}

                {/* Content */}
                <div className="p-6 pt-8">
                    {/* Avatar */}
                    <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center border-4 border-gold-700 shadow-lg">
                        <span className="text-3xl font-bold text-white">
                            {member.name.charAt(0)}
                        </span>
                    </div>

                    {/* Name */}
                    <h3 className="font-cinzel font-bold text-xl text-stone-900 text-center mb-1">
                        {member.name}
                    </h3>

                    {/* Email */}
                    <div className="flex items-center justify-center gap-1 text-sm text-stone-600 mb-4">
                        <Mail size={14} />
                        <span className="truncate">{member.email}</span>
                    </div>

                    {/* Stats */}
                    <div className="space-y-2 text-xs text-stone-600">
                        {/* Joined */}
                        <div className="flex justify-between items-center">
                            <span className="font-semibold">Joined:</span>
                            <span>{formatDistanceToNow(member.joinedAt, { addSuffix: true })}</span>
                        </div>

                        {/* Last Active */}
                        <div className="flex justify-between items-center">
                            <span className="font-semibold flex items-center gap-1">
                                <Clock size={12} />
                                Last Active:
                            </span>
                            <span>{formatDistanceToNow(member.lastActive, { addSuffix: true })}</span>
                        </div>

                        {/* Status */}
                        <div className="flex justify-between items-center">
                            <span className="font-semibold">Status:</span>
                            <span className={`px-2 py-1 rounded-full text-[10px] font-bold ${member.status === 'active'
                                    ? 'bg-green-100 text-green-700'
                                    : 'bg-gray-100 text-gray-600'
                                }`}>
                                {member.status.toUpperCase()}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Torn edge effect (bottom) */}
                <svg className="absolute bottom-0 left-0 right-0 h-4" viewBox="0 0 400 16" preserveAspectRatio="none">
                    <path
                        d="M0,8 Q10,4 20,8 T40,8 T60,8 T80,8 T100,8 T120,8 T140,8 T160,8 T180,8 T200,8 T220,8 T240,8 T260,8 T280,8 T300,8 T320,8 T340,8 T360,8 T380,8 T400,8 L400,16 L0,16 Z"
                        fill="#B8941F"
                        opacity="0.3"
                    />
                </svg>
            </div>

            {/* Hover glow effect */}
            <motion.div
                className="absolute inset-0 rounded-lg pointer-events-none"
                animate={{
                    boxShadow: [
                        '0 0 20px rgba(212, 175, 55, 0)',
                        '0 0 30px rgba(212, 175, 55, 0.3)',
                        '0 0 20px rgba(212, 175, 55, 0)'
                    ]
                }}
                transition={{
                    repeat: Infinity,
                    duration: 3,
                    ease: 'easeInOut'
                }}
            />
        </motion.div>
    );
}
