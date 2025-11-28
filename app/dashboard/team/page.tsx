"use client";

import { useState, useEffect } from 'react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { MemberGrid } from '@/components/team/MemberGrid';
import { InviteModal } from '@/components/team/InviteModal';
import { PendingInvites } from '@/components/team/PendingInvites';
import { ConfirmationModal } from '@/components/ui/ConfirmationModal';
import { ToastContainer, ToastItem, ToastType } from '@/components/ui/Toast';
import { mockTeamMembers, mockPendingInvites } from '@/lib/team/mockData';
import { TeamMember, Role, PendingInvite } from '@/lib/team/types';
import { Search, UserPlus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function TeamPage() {
    const [members, setMembers] = useState<TeamMember[]>(mockTeamMembers);
    const [pendingInvites, setPendingInvites] = useState<PendingInvite[]>(mockPendingInvites);
    const [showInviteModal, setShowInviteModal] = useState(false);
    const [memberToRemove, setMemberToRemove] = useState<string | null>(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedRole, setSelectedRole] = useState<string>('all');
    const [toasts, setToasts] = useState<ToastItem[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isActionLoading, setIsActionLoading] = useState(false);

    // Simulate initial loading
    useEffect(() => {
        const timer = setTimeout(() => setIsLoading(false), 1000);
        return () => clearTimeout(timer);
    }, []);

    const currentUserRole: Role = 'guild_master'; // In real app, get from auth

    const canManageMembers = currentUserRole === 'guild_master' || currentUserRole === 'knight';
    const canInvite = currentUserRole === 'guild_master' || currentUserRole === 'knight';

    const addToast = (type: ToastType, message: string) => {
        const id = Date.now().toString();
        setToasts([...toasts, { id, type, message }]);
    };

    const removeToast = (id: string) => {
        setToasts(toasts.filter(t => t.id !== id));
    };

    const filteredMembers = members.filter((member) => {
        const matchesSearch =
            member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            member.email.toLowerCase().includes(searchQuery.toLowerCase());

        const matchesRole =
            selectedRole === 'all' || member.role === selectedRole;

        return matchesSearch && matchesRole;
    });

    const handleEditRole = async (memberId: string, newRole: Role) => {
        if (!canManageMembers) {
            addToast('error', 'You do not have permission to change roles');
            return;
        }

        const member = members.find(m => m.id === memberId);
        if (member?.role === 'guild_master') {
            addToast('error', 'Cannot change the role of the Guild Master');
            return;
        }

        setIsActionLoading(true);
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 500));

        setMembers(members.map(m =>
            m.id === memberId ? { ...m, role: newRole } : m
        ));
        addToast('success', 'Member role updated successfully');
        setIsActionLoading(false);
    };

    const confirmRemoveMember = (memberId: string) => {
        if (!canManageMembers) {
            addToast('error', 'You do not have permission to remove members');
            return;
        }

        const member = members.find(m => m.id === memberId);
        if (member?.role === 'guild_master') {
            addToast('error', 'Cannot remove the Guild Master');
            return;
        }

        setMemberToRemove(memberId);
    };

    const handleRemoveMember = async () => {
        if (memberToRemove) {
            setIsActionLoading(true);
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 800));

            const member = members.find(m => m.id === memberToRemove);
            if (member) {
                setMembers(members.filter(m => m.id !== memberToRemove));
                addToast('success', `${member.name} has been removed from the guild`);
            }
            setMemberToRemove(null);
            setIsActionLoading(false);
        }
    };

    const handleSendInvite = async (email: string, role: Role, message?: string) => {
        if (!canInvite) {
            addToast('error', 'You do not have permission to invite members');
            return;
        }

        setIsActionLoading(true);
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 800));

        const newInvite: PendingInvite = {
            id: `inv-${Date.now()}`,
            email,
            role,
            sentAt: new Date(),
            expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 24 * 7), // 7 days
            sentBy: 'You',
            message
        };

        setPendingInvites([newInvite, ...pendingInvites]);
        addToast('success', `Invitation sent to ${email}`);
        setIsActionLoading(false);
    };

    const handleResendInvite = async (inviteId: string) => {
        if (!canInvite) return;

        const invite = pendingInvites.find(i => i.id === inviteId);
        if (invite) {
            setIsActionLoading(true);
            await new Promise(resolve => setTimeout(resolve, 500));

            setPendingInvites(pendingInvites.map(i =>
                i.id === inviteId ? { ...i, sentAt: new Date() } : i
            ));
            addToast('success', `Invitation resent to ${invite.email}`);
            setIsActionLoading(false);
        }
    };

    const handleCancelInvite = async (inviteId: string) => {
        if (!canInvite) return;

        const invite = pendingInvites.find(i => i.id === inviteId);
        if (invite) {
            setIsActionLoading(true);
            await new Promise(resolve => setTimeout(resolve, 500));

            setPendingInvites(pendingInvites.filter(i => i.id !== inviteId));
            addToast('success', `Invitation for ${invite.email} cancelled`);
            setIsActionLoading(false);
        }
    };

    const activeCount = members.filter(m => m.status === 'active').length;
    const pendingCount = pendingInvites.length;

    return (
        <DashboardLayout>
            <div className="max-w-7xl mx-auto px-4 py-8">
                <ToastContainer toasts={toasts} onRemove={removeToast} />

                {/* Confirmation Modal */}
                <ConfirmationModal
                    isOpen={!!memberToRemove}
                    title="Remove Guild Member"
                    message="Are you sure you want to remove this member from the guild? This action cannot be undone."
                    confirmLabel={isActionLoading ? "Removing..." : "Remove Member"}
                    isDestructive={true}
                    onConfirm={handleRemoveMember}
                    onCancel={() => !isActionLoading && setMemberToRemove(null)}
                />

                {/* Invite Modal */}
                {showInviteModal && (
                    <InviteModal
                        onClose={() => setShowInviteModal(false)}
                        onSend={handleSendInvite}
                    />
                )}

                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-8"
                >
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h1 className="font-cinzel text-4xl font-bold text-stone-300 mb-2">
                                Team Management
                            </h1>
                            <p className="text-stone-500">
                                Manage your guild members and permissions
                            </p>
                        </div>

                        {/* Invite button */}
                        {canInvite && (
                            <button
                                onClick={() => setShowInviteModal(true)}
                                disabled={isActionLoading}
                                className="flex items-center gap-2 px-6 py-3 bg-gradient-to-br from-gold-500 to-gold-700 text-stone-950 font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                <UserPlus size={20} />
                                <span>Invite Member</span>
                            </button>
                        )}
                    </div>

                    {/* Search bar */}
                    <div className="relative mb-6">
                        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-500">
                            <Search size={20} />
                        </div>
                        <input
                            type="text"
                            placeholder="Search members by name or email..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-12 pr-4 py-4 bg-stone-800 border-2 border-gold-600/30 rounded-lg text-stone-300 placeholder-stone-500 focus:outline-none focus:ring-2 focus:ring-gold-500 focus:border-transparent transition-all"
                        />
                    </div>

                    {/* Role filters */}
                    <div className="flex gap-3 overflow-x-auto pb-2">
                        {['all', 'guild_master', 'knight', 'squire', 'apprentice'].map((role) => (
                            <button
                                key={role}
                                onClick={() => setSelectedRole(role)}
                                className={`px-4 py-2 rounded-lg font-semibold whitespace-nowrap transition-all ${selectedRole === role
                                    ? 'bg-gradient-to-br from-gold-500 to-gold-700 text-stone-950'
                                    : 'bg-stone-800 text-stone-400 hover:bg-stone-700'
                                    }`}
                            >
                                {role === 'all' ? 'All Roles' : role.split('_').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
                            </button>
                        ))}
                    </div>
                </motion.div>

                {/* Stats */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8"
                >
                    {[
                        { label: 'Total Members', value: members.length, color: 'from-blue-500 to-blue-700' },
                        { label: 'Active Members', value: activeCount, color: 'from-green-500 to-green-700' },
                        { label: 'Pending Invites', value: pendingCount, color: 'from-amber-500 to-amber-700' },
                    ].map((stat) => (
                        <div
                            key={stat.label}
                            className="p-4 bg-stone-800 border-2 border-gold-600/30 rounded-lg"
                        >
                            <div className={`inline-block px-3 py-1 bg-gradient-to-br ${stat.color} text-white font-bold rounded-full text-2xl mb-2`}>
                                {stat.value}
                            </div>
                            <p className="text-sm text-stone-500 font-medium">{stat.label}</p>
                        </div>
                    ))}
                </motion.div>

                {/* Pending Invites */}
                <AnimatePresence>
                    {pendingInvites.length > 0 && (
                        <PendingInvites
                            invites={pendingInvites}
                            onResend={handleResendInvite}
                            onCancel={handleCancelInvite}
                        />
                    )}
                </AnimatePresence>

                {/* Member grid */}
                <MemberGrid
                    members={filteredMembers}
                    currentUserRole={currentUserRole}
                    onEditRole={handleEditRole}
                    onRemoveMember={confirmRemoveMember}
                />
            </div>
        </DashboardLayout>
    );
}
