"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Workflow, Action } from '@/lib/automations/types';
import { TriggerNode } from './TriggerNode';
import { ActionNode } from './ActionNode';
import { Plus, X } from 'lucide-react';

interface WorkflowBuilderProps {
    workflow: Workflow;
    onClose: () => void;
    onSave: (workflow: Workflow) => void;
}

export function WorkflowBuilder({ workflow: initialWorkflow, onClose, onSave }: WorkflowBuilderProps) {
    const [workflow, setWorkflow] = useState(initialWorkflow);
    const [selectedNode, setSelectedNode] = useState<string | null>(null);

    const handleAddAction = () => {
        const newAction: Action = {
            id: `act-${Date.now()}`,
            type: 'email',
            name: 'New Action',
            icon: 'Mail',
            config: {}
        };
        setWorkflow({
            ...workflow,
            actions: [...workflow.actions, newAction]
        });
    };

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-8"
        >
            <div className="relative w-full max-w-6xl h-full bg-stone-900 rounded-2xl border-2 border-gold-600/30 shadow-2xl overflow-hidden flex flex-col">
                {/* Header */}
                <div className="p-6 border-b border-stone-800 flex justify-between items-center bg-stone-900/50">
                    <div>
                        <h2 className="font-cinzel text-2xl font-bold text-stone-200">
                            Spell Constructor
                        </h2>
                        <p className="text-stone-500 text-sm">
                            Editing: {workflow.name}
                        </p>
                    </div>
                    <div className="flex gap-4">
                        <button
                            onClick={onClose}
                            className="px-4 py-2 text-stone-400 hover:text-stone-200 transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            onClick={() => onSave(workflow)}
                            className="px-6 py-2 bg-gold-600 text-stone-950 font-bold rounded-lg hover:bg-gold-500 transition-colors"
                        >
                            Save Spell
                        </button>
                    </div>
                </div>

                {/* Canvas */}
                <div className="flex-1 overflow-y-auto p-12 bg-stone-950 relative">
                    {/* Grid Background */}
                    <div
                        className="absolute inset-0 opacity-10 pointer-events-none"
                        style={{
                            backgroundImage: 'linear-gradient(to right, #444 1px, transparent 1px), linear-gradient(to bottom, #444 1px, transparent 1px)',
                            backgroundSize: '40px 40px'
                        }}
                    />

                    <div className="max-w-xl mx-auto flex flex-col items-center pb-20">
                        {/* Trigger */}
                        <TriggerNode
                            trigger={workflow.trigger}
                            selected={selectedNode === workflow.trigger.id}
                            onClick={() => setSelectedNode(workflow.trigger.id)}
                        />

                        {/* Actions */}
                        <AnimatePresence>
                            {workflow.actions.map((action, index) => (
                                <motion.div
                                    key={action.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                >
                                    <ActionNode
                                        action={action}
                                        selected={selectedNode === action.id}
                                        onClick={() => setSelectedNode(action.id)}
                                        isLast={index === workflow.actions.length - 1}
                                    />
                                </motion.div>
                            ))}
                        </AnimatePresence>

                        {/* Add Button */}
                        <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={handleAddAction}
                            className="mt-8 w-12 h-12 rounded-full bg-stone-800 border-2 border-stone-600 flex items-center justify-center text-stone-400 hover:border-gold-500 hover:text-gold-500 transition-all"
                        >
                            <Plus size={24} />
                        </motion.button>
                    </div>
                </div>

                {/* Properties Panel (Right Side - Conditional) */}
                {selectedNode && (
                    <motion.div
                        initial={{ x: 300 }}
                        animate={{ x: 0 }}
                        className="absolute top-0 right-0 bottom-0 w-80 bg-stone-900 border-l border-stone-800 p-6 shadow-xl"
                    >
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="font-cinzel text-lg font-bold text-stone-300">
                                Properties
                            </h3>
                            <button
                                onClick={() => setSelectedNode(null)}
                                className="text-stone-500 hover:text-stone-300"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-stone-500 mb-1">
                                    Name
                                </label>
                                <input
                                    type="text"
                                    className="w-full bg-stone-800 border border-stone-700 rounded px-3 py-2 text-stone-300 focus:border-gold-500 outline-none"
                                    defaultValue="Node Name"
                                />
                            </div>

                            <div className="p-4 bg-stone-800/50 rounded-lg border border-stone-700/50">
                                <p className="text-xs text-stone-500 italic">
                                    Configuration options would appear here based on the node type.
                                </p>
                            </div>
                        </div>
                    </motion.div>
                )}
            </div>
        </motion.div>
    );
}
