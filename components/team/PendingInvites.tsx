"use client";

import { motion } from 'framer-motion';
import { PendingInvite, ROLE_CONFIG } from '@/lib/team/types';
import { Mail, Clock, Send, X } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { useState, useEffect } from 'react';

interface PendingInvitesProps {
    invites: PendingInvite[];
    onResend: (inviteId: string) => void;
    onCancel: (inviteId: string) => void;
}

export function PendingInvites({ invites, onResend, onCancel }: PendingInvitesProps) {
    const [now, setNow] = useState<number | null>(null);

    useEffect(() => {
        setTimeout(() => setNow(Date.now()), 0);
    }, []);

    if (invites.length === 0) {
        return null;
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
        >
            <h2 className="font-cinzel text-2xl font-bold text-stone-300 mb-4">
                Pending Invitations
            </h2>

            <div className="space-y-3">
                {invites.map((invite, index) => {
                    const roleConfig = ROLE_CONFIG[invite.role];
                    const daysUntilExpiry = now ? Math.ceil((invite.expiresAt.getTime() - now) / (1000 * 60 * 60 * 24)) : 0;
                    const isExpiringSoon = daysUntilExpiry <= 2;

                    return (
                        <motion.div
                            key={invite.id}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.05 }}
                            className="relative bg-gradient-to-br from-amber-50 via-amber-100 to-amber-50 rounded-lg border-2 border-gold-600/50 shadow-md overflow-hidden"
                            style={{
                                backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence baseFrequency='0.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100' height='100' filter='url(%23noise)' opacity='0.05'/%3E%3C/svg%3E")`,
                            }}
                        >
                            {/* Torn edge effect (top) */}
                            <svg className="absolute top-0 left-0 right-0 h-3" viewBox="0 0 400 12" preserveAspectRatio="none">
                                <path
                                    d="M0,6 Q10,9 20,6 T40,6 T60,6 T80,6 T100,6 T120,6 T140,6 T160,6 T180,6 T200,6 T220,6 T240,6 T260,6 T280,6 T300,6 T320,6 T340,6 T360,6 T380,6 T400,6 L400,0 L0,0 Z"
                                    fill="#B8941F"
                                    opacity="0.3"
                                />
                            </svg>

                            <div className="p-4 pt-5 flex items-center justify-between gap-4">
                                {/* Left side - Email and role */}
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2 mb-1">
                                        <Mail size={16} className="text-stone-600 flex-shrink-0" />
                                        <span className="font-semibold text-stone-900 truncate">
                                            {invite.email}
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-3 text-sm text-stone-600">
                                        <span
                                            className="px-2 py-1 rounded text-xs font-bold"
                                            style={{
                                                backgroundColor: `${roleConfig.color}20`,
                                                color: roleConfig.color
                                            }}
                                        >
                                            {roleConfig.name}
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <Clock size={12} />
                                            Sent {formatDistanceToNow(invite.sentAt, { addSuffix: true })}
                                        </span>
                                    </div>
                                </div>

                                {/* Middle - Expiry warning */}
                                <div className="flex-shrink-0">
                                    <div className={`px-3 py-1 rounded-full text-xs font-bold ${isExpiringSoon
                                        ? 'bg-red-100 text-red-700'
                                        : 'bg-amber-100 text-amber-700'
                                        }`}>
                                        {isExpiringSoon ? '⚠️ ' : ''}
                                        Expires in {daysUntilExpiry} day{daysUntilExpiry !== 1 ? 's' : ''}
                                    </div>
                                </div>

                                {/* Right side - Actions */}
                                <div className="flex gap-2 flex-shrink-0">
                                    <button
                                        onClick={() => onResend(invite.id)}
                                        className="p-2 bg-gold-500 text-white rounded-lg hover:bg-gold-600 transition-colors"
                                        title="Resend invitation"
                                    >
                                        <Send size={16} />
                                    </button>
                                    <button
                                        onClick={() => onCancel(invite.id)}
                                        className="p-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
                                        title="Cancel invitation"
                                    >
                                        <X size={16} />
                                    </button>
                                </div>
                            </div>

                            {/* Message preview (if exists) */}
                            {invite.message && (
                                <div className="px-4 pb-4 pt-2 border-t border-gold-600/20">
                                    <p className="text-xs text-stone-600 italic line-clamp-2">
                                        &quot;{invite.message}&quot;
                                    </p>
                                </div>
                            )}

                            {/* Torn edge effect (bottom) */}
                            <svg className="absolute bottom-0 left-0 right-0 h-3" viewBox="0 0 400 12" preserveAspectRatio="none">
                                <path
                                    d="M0,6 Q10,3 20,6 T40,6 T60,6 T80,6 T100,6 T120,6 T140,6 T160,6 T180,6 T200,6 T220,6 T240,6 T260,6 T280,6 T300,6 T320,6 T340,6 T360,6 T380,6 T400,6 L400,12 L0,12 Z"
                                    fill="#B8941F"
                                    opacity="0.3"
                                />
                            </svg>
                        </motion.div>
                    );
                })}
            </div>
        </motion.div>
    );
}
