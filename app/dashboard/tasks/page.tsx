"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';
import { TaskCard, TaskPriority } from '@/components/tasks/TaskCard';
import { TimelineView } from '@/components/tasks/TimelineView';
import { Plus, Calendar, List } from 'lucide-react';

interface Task {
    id: string;
    title: string;
    description: string;
    priority: TaskPriority;
    assignedTo?: string;
    dueDate?: Date;
    status: 'todo' | 'in-progress' | 'completed';
    agentColor?: string;
}

const mockTasks: Task[] = [
    {
        id: '1',
        title: 'Market Analysis Report',
        description: 'Analyze Q4 market trends and competitor positioning',
        priority: 'high',
        assignedTo: 'Business Dev Manager',
        dueDate: new Date('2025-11-30'),
        status: 'in-progress',
        agentColor: '#D4AF37'
    },
    {
        id: '2',
        title: 'Content Calendar',
        description: 'Plan December content strategy and topics',
        priority: 'medium',
        assignedTo: 'Content Strategist',
        dueDate: new Date('2025-11-28'),
        status: 'todo',
        agentColor: '#2A9D8F'
    },
    {
        id: '3',
        title: 'Sales Pipeline Review',
        description: 'Review and update all active deals',
        priority: 'high',
        assignedTo: 'Sales Specialist',
        dueDate: new Date('2025-11-26'),
        status: 'in-progress',
        agentColor: '#E63946'
    },
    {
        id: '4',
        title: 'Weekly Analytics',
        description: 'Generate performance metrics dashboard',
        priority: 'low',
        assignedTo: 'Data Analyst',
        dueDate: new Date('2025-11-27'),
        status: 'todo',
        agentColor: '#457B9D'
    }
];

const mockEvents = [
    {
        id: '1',
        type: 'task' as const,
        title: 'Market Research Completed',
        description: 'Comprehensive analysis of competitor strategies',
        timestamp: new Date('2025-11-25T10:30:00'),
        agentName: 'Business Dev Manager',
        agentColor: '#D4AF37'
    },
    {
        id: '2',
        type: 'achievement' as const,
        title: '100 Tasks Milestone',
        description: 'Reached 100 completed tasks across all agents',
        timestamp: new Date('2025-11-24T15:45:00')
    },
    {
        id: '3',
        type: 'level-up' as const,
        title: 'Sales Specialist Level Up',
        description: 'Advanced to Level 6 with new capabilities',
        timestamp: new Date('2025-11-23T09:15:00'),
        agentName: 'Sales Specialist',
        agentColor: '#E63946'
    }
];

export default function TasksPage() {
    const [view, setView] = useState<'kanban' | 'timeline'>('kanban');
    const [tasks, setTasks] = useState(mockTasks);

    const tasksByStatus = {
        todo: tasks.filter(t => t.status === 'todo'),
        'in-progress': tasks.filter(t => t.status === 'in-progress'),
        completed: tasks.filter(t => t.status === 'completed')
    };

    return (
        <div className="min-h-screen p-8">
            {/* Header */}
            <div className="flex items-center justify-between mb-8">
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <h1 className="text-4xl font-cinzel font-bold text-gold-300 mb-2">
                        Quest Board
                    </h1>
                    <p className="text-neutral-400">
                        Manage and track your ongoing quests and achievements
                    </p>
                </motion.div>

                {/* View Toggle */}
                <div className="flex items-center gap-2">
                    <button
                        onClick={() => setView('kanban')}
                        className={`px-4 py-2 rounded-lg font-medium transition-all ${view === 'kanban'
                                ? 'bg-gold-500 text-stone-950'
                                : 'bg-neutral-800 text-neutral-400 hover:bg-neutral-700'
                            }`}
                    >
                        <List className="w-5 h-5" />
                    </button>
                    <button
                        onClick={() => setView('timeline')}
                        className={`px-4 py-2 rounded-lg font-medium transition-all ${view === 'timeline'
                                ? 'bg-gold-500 text-stone-950'
                                : 'bg-neutral-800 text-neutral-400 hover:bg-neutral-700'
                            }`}
                    >
                        <Calendar className="w-5 h-5" />
                    </button>
                </div>
            </div>

            {/* Content */}
            {view === 'kanban' ? (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* To Do Column */}
                    <div>
                        <div className="mb-4 flex items-center justify-between">
                            <h2 className="text-xl font-cinzel font-bold text-neutral-100">
                                To Do
                            </h2>
                            <span className="px-2 py-1 rounded-full bg-neutral-800 text-neutral-400 text-sm">
                                {tasksByStatus.todo.length}
                            </span>
                        </div>
                        <div className="space-y-4">
                            {tasksByStatus.todo.map(task => (
                                <TaskCard key={task.id} {...task} />
                            ))}
                            <button className="w-full p-4 border-2 border-dashed border-neutral-700 rounded-xl hover:border-gold-500/50 hover:bg-neutral-900/50 transition-all flex items-center justify-center gap-2 text-neutral-500 hover:text-gold-400">
                                <Plus className="w-5 h-5" />
                                <span>Add Quest</span>
                            </button>
                        </div>
                    </div>

                    {/* In Progress Column */}
                    <div>
                        <div className="mb-4 flex items-center justify-between">
                            <h2 className="text-xl font-cinzel font-bold text-neutral-100">
                                In Progress
                            </h2>
                            <span className="px-2 py-1 rounded-full bg-gold-500/20 text-gold-400 text-sm">
                                {tasksByStatus['in-progress'].length}
                            </span>
                        </div>
                        <div className="space-y-4">
                            {tasksByStatus['in-progress'].map(task => (
                                <TaskCard key={task.id} {...task} />
                            ))}
                        </div>
                    </div>

                    {/* Completed Column */}
                    <div>
                        <div className="mb-4 flex items-center justify-between">
                            <h2 className="text-xl font-cinzel font-bold text-neutral-100">
                                Completed
                            </h2>
                            <span className="px-2 py-1 rounded-full bg-green-500/20 text-green-400 text-sm">
                                {tasksByStatus.completed.length}
                            </span>
                        </div>
                        <div className="space-y-4">
                            {tasksByStatus.completed.map(task => (
                                <TaskCard key={task.id} {...task} />
                            ))}
                        </div>
                    </div>
                </div>
            ) : (
                <TimelineView events={mockEvents} />
            )}
        </div>
    );
}
