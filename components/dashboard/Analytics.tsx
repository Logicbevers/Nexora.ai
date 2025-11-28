"use client";

import React from "react";
import { BarChart2, TrendingUp, Users, Clock, CheckCircle } from "lucide-react";

export function Analytics() {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h2 className="text-xl font-cinzel font-bold text-neutral-100">Analytics Overview</h2>
                <select className="bg-neutral-800 border border-neutral-700 text-neutral-300 text-sm rounded-lg px-3 py-2 focus:outline-none focus:border-gold-500">
                    <option>Last 7 Days</option>
                    <option>Last 30 Days</option>
                    <option>This Quarter</option>
                </select>
            </div>

            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                    { label: "Total Tasks", value: "128", change: "+12%", icon: CheckCircle, color: "text-sky-400" },
                    { label: "Active Agents", value: "5", change: "0%", icon: Users, color: "text-gold-400" },
                    { label: "Avg Response", value: "1.2s", change: "-5%", icon: Clock, color: "text-forest-green-400" },
                    { label: "Efficiency", value: "94%", change: "+2%", icon: TrendingUp, color: "text-war-red-400" },
                ].map((stat, i) => (
                    <div key={i} className="bg-neutral-800/50 border border-neutral-700 rounded-xl p-4">
                        <div className="flex justify-between items-start mb-2">
                            <div className={`p-2 rounded-lg bg-neutral-800 ${stat.color}`}>
                                <stat.icon size={20} />
                            </div>
                            <span className={`text-xs font-medium px-2 py-1 rounded-full ${stat.change.startsWith('+') ? 'bg-forest-green-500/20 text-forest-green-400' : stat.change === '0%' ? 'bg-neutral-700 text-neutral-400' : 'bg-war-red-500/20 text-war-red-400'}`}>
                                {stat.change}
                            </span>
                        </div>
                        <h3 className="text-2xl font-bold font-orbitron text-neutral-100">{stat.value}</h3>
                        <p className="text-sm text-neutral-500">{stat.label}</p>
                    </div>
                ))}
            </div>

            {/* Charts Area (Mocked with CSS for now) */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-neutral-800/50 border border-neutral-700 rounded-xl p-6">
                    <h3 className="text-lg font-medium text-neutral-200 mb-6">Task Completion Rate</h3>
                    <div className="h-64 flex items-end justify-between gap-2">
                        {[40, 65, 45, 80, 55, 90, 70].map((height, i) => (
                            <div key={i} className="w-full bg-neutral-700/30 rounded-t-lg relative group">
                                <div
                                    className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-gold-600 to-gold-400 rounded-t-lg transition-all duration-500 group-hover:opacity-90"
                                    style={{ height: `${height}%` }}
                                />
                                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-neutral-900 text-xs px-2 py-1 rounded border border-neutral-700 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
                                    {height} Tasks
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="flex justify-between mt-4 text-xs text-neutral-500">
                        <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
                    </div>
                </div>

                <div className="bg-neutral-800/50 border border-neutral-700 rounded-xl p-6">
                    <h3 className="text-lg font-medium text-neutral-200 mb-6">Agent Workload</h3>
                    <div className="space-y-4">
                        {[
                            { name: "Marcus", role: "BDM", load: 85, color: "bg-war-red-500" },
                            { name: "Atlas", role: "Analyst", load: 60, color: "bg-gold-500" },
                            { name: "Sophia", role: "Support", load: 45, color: "bg-sky-500" },
                            { name: "Luna", role: "Social", load: 70, color: "bg-forest-green-500" },
                            { name: "Nova", role: "Email", load: 30, color: "bg-stone-500" },
                        ].map((agent) => (
                            <div key={agent.name}>
                                <div className="flex justify-between text-sm mb-1">
                                    <span className="text-neutral-300">{agent.name}</span>
                                    <span className="text-neutral-500">{agent.load}%</span>
                                </div>
                                <div className="h-2 bg-neutral-700 rounded-full overflow-hidden">
                                    <div
                                        className={`h-full rounded-full ${agent.color}`}
                                        style={{ width: `${agent.load}%` }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
