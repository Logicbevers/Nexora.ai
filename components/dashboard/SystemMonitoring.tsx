"use client";

import React from "react";
import { Activity, Server, Database, Globe, AlertTriangle, CheckCircle } from "lucide-react";

export function SystemMonitoring() {
    return (
        <div className="bg-neutral-800/50 border border-neutral-700 rounded-xl p-6">
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-medium text-neutral-200 flex items-center gap-2">
                    <Activity className="text-gold-500" size={20} />
                    System Health
                </h3>
                <div className="flex items-center gap-2 text-xs text-forest-green-400 bg-forest-green-500/10 px-2 py-1 rounded-full border border-forest-green-500/20">
                    <span className="w-1.5 h-1.5 rounded-full bg-forest-green-500 animate-pulse" />
                    All Systems Operational
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                    { name: "API Gateway", status: "Operational", latency: "45ms", icon: Globe },
                    { name: "Database", status: "Operational", latency: "12ms", icon: Database },
                    { name: "AI Engine", status: "Processing", latency: "850ms", icon: Server },
                ].map((service) => (
                    <div key={service.name} className="bg-neutral-900/50 border border-neutral-700 rounded-lg p-3 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-neutral-800 rounded-md text-neutral-400">
                                <service.icon size={18} />
                            </div>
                            <div>
                                <p className="text-sm font-medium text-neutral-200">{service.name}</p>
                                <p className="text-xs text-neutral-500">{service.latency}</p>
                            </div>
                        </div>
                        <CheckCircle size={16} className="text-forest-green-500" />
                    </div>
                ))}
            </div>

            <div className="mt-6 pt-6 border-t border-neutral-700">
                <h4 className="text-sm font-medium text-neutral-400 mb-3">Recent Alerts</h4>
                <div className="space-y-2">
                    <div className="flex items-start gap-3 p-3 bg-war-red-500/10 border border-war-red-500/20 rounded-lg">
                        <AlertTriangle size={16} className="text-war-red-400 mt-0.5" />
                        <div>
                            <p className="text-sm text-war-red-200">High API Latency Detected</p>
                            <p className="text-xs text-war-red-400/70">2 minutes ago • Resolved</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
