"use client";

import React, { useState } from "react";
import { MoreHorizontal, Plus, Calendar, User } from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";

interface Task {
    id: string;
    title: string;
    priority: "low" | "medium" | "high";
    assignee?: string;
    dueDate?: string;
    status: "todo" | "in-progress" | "review" | "done";
}

const INITIAL_TASKS: Task[] = [
    { id: "1", title: "Analyze Q3 Sales Data", priority: "high", assignee: "Atlas", dueDate: "Today", status: "in-progress" },
    { id: "2", title: "Draft Email Campaign", priority: "medium", assignee: "Nova", dueDate: "Tomorrow", status: "todo" },
    { id: "3", title: "Schedule Client Meeting", priority: "low", assignee: "Marcus", dueDate: "Nov 28", status: "done" },
    { id: "4", title: "Update Social Media Strategy", priority: "high", assignee: "Luna", dueDate: "Nov 30", status: "review" },
    { id: "5", title: "Resolve Support Ticket #1234", priority: "high", assignee: "Sophia", dueDate: "Today", status: "todo" },
];

export function TaskBoard() {
    const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);

    const columns = [
        { id: "todo", title: "To Do", color: "bg-neutral-700" },
        { id: "in-progress", title: "In Progress", color: "bg-sky-500/20" },
        { id: "review", title: "Review", color: "bg-gold-500/20" },
        { id: "done", title: "Done", color: "bg-forest-green-500/20" },
    ];

    const getPriorityColor = (priority: string) => {
        switch (priority) {
            case "high": return "bg-war-red-500/20 text-war-red-400 border-war-red-500/30";
            case "medium": return "bg-gold-500/20 text-gold-400 border-gold-500/30";
            default: return "bg-neutral-600/20 text-neutral-400 border-neutral-600/30";
        }
    };

    return (
        <div className="h-full flex flex-col">
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-cinzel font-bold text-neutral-100">Task Board</h2>
                <button className="flex items-center gap-2 px-4 py-2 bg-gold-600 hover:bg-gold-700 text-black font-medium rounded-lg transition-colors">
                    <Plus size={18} />
                    <span>New Task</span>
                </button>
            </div>

            <div className="flex-1 overflow-x-auto">
                <div className="flex gap-6 min-w-[1000px] h-full pb-4">
                    {columns.map((col) => (
                        <div key={col.id} className="flex-1 flex flex-col min-w-[250px] bg-neutral-800/50 rounded-xl border border-neutral-700/50">
                            <div className="p-4 border-b border-neutral-700/50 flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <div className={cn("w-3 h-3 rounded-full", col.id === 'todo' ? 'bg-neutral-500' : col.id === 'in-progress' ? 'bg-sky-500' : col.id === 'review' ? 'bg-gold-500' : 'bg-forest-green-500')} />
                                    <h3 className="font-medium text-neutral-200">{col.title}</h3>
                                    <span className="text-xs text-neutral-500 bg-neutral-800 px-2 py-0.5 rounded-full">
                                        {tasks.filter(t => t.status === col.id).length}
                                    </span>
                                </div>
                                <button className="text-neutral-500 hover:text-neutral-300">
                                    <MoreHorizontal size={16} />
                                </button>
                            </div>

                            <div className="p-3 space-y-3 flex-1 overflow-y-auto custom-scrollbar">
                                {tasks.filter(t => t.status === col.id).map((task) => (
                                    <div
                                        key={task.id}
                                        className="bg-neutral-800 border border-neutral-700 hover:border-gold-500/30 rounded-lg p-4 shadow-sm cursor-move group transition-all hover:shadow-md"
                                    >
                                        <div className="flex justify-between items-start mb-2">
                                            <span className={cn("text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded border", getPriorityColor(task.priority))}>
                                                {task.priority}
                                            </span>
                                            <button className="text-neutral-600 hover:text-neutral-400 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <MoreHorizontal size={16} />
                                            </button>
                                        </div>

                                        <h4 className="text-sm font-medium text-neutral-200 mb-3 line-clamp-2">{task.title}</h4>

                                        <div className="flex items-center justify-between text-xs text-neutral-500">
                                            {task.assignee && (
                                                <div className="flex items-center gap-1.5">
                                                    <div className="w-5 h-5 rounded-full bg-neutral-700 flex items-center justify-center text-[10px] text-neutral-300">
                                                        {task.assignee[0]}
                                                    </div>
                                                    <span>{task.assignee}</span>
                                                </div>
                                            )}
                                            {task.dueDate && (
                                                <div className="flex items-center gap-1">
                                                    <Calendar size={12} />
                                                    <span>{task.dueDate}</span>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <button className="m-3 py-2 flex items-center justify-center gap-2 text-sm text-neutral-500 hover:text-neutral-300 hover:bg-neutral-800 rounded-lg border border-transparent hover:border-neutral-700 border-dashed transition-all">
                                <Plus size={14} />
                                <span>Add Task</span>
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
