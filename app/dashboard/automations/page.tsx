"use client";

import { useState } from 'react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { WorkflowCard } from '@/components/automations/WorkflowCard';
import { AutomationStats } from '@/components/automations/AutomationStats';
import { WorkflowBuilder } from '@/components/automations/WorkflowBuilder';
import { mockWorkflows } from '@/lib/automations/mockData';
import { Workflow } from '@/lib/automations/types';
import { Plus, Search, Filter } from 'lucide-react';
import { AnimatePresence } from 'framer-motion';

export default function AutomationsPage() {
    const [workflows, setWorkflows] = useState(mockWorkflows);
    const [searchQuery, setSearchQuery] = useState('');
    const [showBuilder, setShowBuilder] = useState(false);
    const [editingWorkflow, setEditingWorkflow] = useState<Workflow | null>(null);

    const handleToggle = (id: string) => {
        setWorkflows(workflows.map(wf =>
            wf.id === id
                ? { ...wf, status: wf.status === 'active' ? 'paused' : 'active' }
                : wf
        ));
    };

    const handleCreate = () => {
        const newWorkflow: Workflow = {
            id: `wf-${Date.now()}`,
            name: 'New Spell',
            description: 'Describe your magical automation...',
            status: 'draft',
            trigger: {
                id: 'trig-new',
                type: 'event',
                name: 'Select Trigger',
                icon: 'Zap',
                config: {}
            },
            actions: [],
            stats: { runs: 0, successRate: 0 },
            createdAt: new Date()
        };
        setEditingWorkflow(newWorkflow);
        setShowBuilder(true);
    };

    const handleEdit = (id: string) => {
        const workflow = workflows.find(w => w.id === id);
        if (workflow) {
            setEditingWorkflow(workflow);
            setShowBuilder(true);
        }
    };

    const handleSave = (updatedWorkflow: Workflow) => {
        if (workflows.some(w => w.id === updatedWorkflow.id)) {
            setWorkflows(workflows.map(w => w.id === updatedWorkflow.id ? updatedWorkflow : w));
        } else {
            setWorkflows([updatedWorkflow, ...workflows]);
        }
        setShowBuilder(false);
        setEditingWorkflow(null);
    };

    const filteredWorkflows = workflows.filter(wf =>
        wf.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        wf.description.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const activeCount = workflows.filter(w => w.status === 'active').length;
    const totalRuns = workflows.reduce((acc, curr) => acc + curr.stats.runs, 0);
    const avgSuccess = workflows.length > 0
        ? Math.round(workflows.reduce((acc, curr) => acc + curr.stats.successRate, 0) / workflows.length)
        : 0;

    return (
        <DashboardLayout>
            <div className="max-w-7xl mx-auto px-4 py-8">
                {/* Builder Modal */}
                <AnimatePresence>
                    {showBuilder && editingWorkflow && (
                        <WorkflowBuilder
                            workflow={editingWorkflow}
                            onClose={() => setShowBuilder(false)}
                            onSave={handleSave}
                        />
                    )}
                </AnimatePresence>

                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
                    <div>
                        <h1 className="font-cinzel text-4xl font-bold text-stone-300 mb-2">
                            Automations
                        </h1>
                        <p className="text-stone-500">
                            Manage your magical workflows and automated spells
                        </p>
                    </div>

                    <button
                        onClick={handleCreate}
                        className="flex items-center gap-2 px-6 py-3 bg-gradient-to-br from-purple-600 to-purple-800 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all hover:scale-105 border border-purple-500/30"
                    >
                        <Plus size={20} />
                        <span>Create Spell</span>
                    </button>
                </div>

                {/* Stats */}
                <AutomationStats
                    totalActive={activeCount}
                    totalRuns={totalRuns}
                    successRate={avgSuccess}
                />

                {/* Filters & Search */}
                <div className="flex gap-4 mb-6">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-500" size={20} />
                        <input
                            type="text"
                            placeholder="Search spells..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-10 pr-4 py-3 bg-stone-900/50 border border-stone-700 rounded-lg text-stone-300 placeholder-stone-600 focus:outline-none focus:border-gold-500/50 transition-colors"
                        />
                    </div>
                    <button className="px-4 py-3 bg-stone-900/50 border border-stone-700 rounded-lg text-stone-400 hover:text-stone-200 hover:border-stone-600 transition-colors">
                        <Filter size={20} />
                    </button>
                </div>

                {/* Workflow Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                    {filteredWorkflows.map((workflow) => (
                        <WorkflowCard
                            key={workflow.id}
                            workflow={workflow}
                            onToggle={handleToggle}
                            onEdit={handleEdit}
                        />
                    ))}
                </div>
            </div>
        </DashboardLayout>
    );
}
