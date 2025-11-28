"use client";

import { ReactNode } from 'react';
import { motion } from 'framer-motion';
import {
    LayoutDashboard,
    Users,
    ListTodo,
    BarChart3,
    Settings,
    Shield,
    Swords,
    Scroll,
    Trophy,
    Cog
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

interface DashboardLayoutProps {
    children: ReactNode;
}

const navItems = [
    {
        icon: Shield,
        label: 'Overview',
        href: '/dashboard',
        color: '#D4AF37'
    },
    {
        icon: Swords,
        label: 'Agents',
        href: '/dashboard/agents',
        color: '#E63946'
    },
    {
        icon: Scroll,
        label: 'Tasks',
        href: '/dashboard/tasks',
        color: '#2A9D8F'
    },
    {
        icon: Users,
        label: 'Knowledge',
        href: '/dashboard/knowledge',
        color: '#F59E0B'
    },
    {
        icon: ListTodo,
        label: 'Integrations',
        href: '/dashboard/integrations',
        color: '#8B5CF6'
    },
    {
        icon: Users,
        label: 'Team',
        href: '/dashboard/team',
        color: '#3B82F6'
    },
    {
        icon: Trophy,
        label: 'Analytics',
        href: '/dashboard/analytics',
        color: '#457B9D'
    },
    {
        icon: Cog,
        label: 'Settings',
        href: '/dashboard/settings',
        color: '#6B7B8C'
    }
];

export default function DashboardLayout({ children }: DashboardLayoutProps) {
    const pathname = usePathname();

    return (
        <div className="min-h-screen bg-stone-950 flex">
            {/* Sidebar */}
            <aside className="w-64 bg-stone-900 border-r border-gold-500/20 flex flex-col relative overflow-hidden">
                {/* Stone Texture */}
                <div className="absolute inset-0 opacity-10 bg-cover bg-center pointer-events-none"
                    style={{ backgroundImage: `url(${'/api/placeholder/400/800'})` }}
                />

                {/* Background Pattern */}
                <div className="absolute inset-0 bg-grid-pattern opacity-5" />
                <div className="absolute inset-0 bg-noise opacity-10" />

                {/* Logo/Brand */}
                <div className="relative z-10 p-6 border-b border-gold-500/20">
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-gold-500 to-gold-700 flex items-center justify-center shadow-lg">
                            <Shield className="w-7 h-7 text-stone-950" />
                        </div>
                        <div>
                            <h1 className="text-xl font-cinzel font-bold text-gold-400">Nexora</h1>
                            <p className="text-xs text-neutral-500">Command Center</p>
                        </div>
                    </div>
                </div>

                {/* Navigation */}
                <nav className="relative z-10 flex-1 p-4 space-y-2">
                    {navItems.map((item, index) => {
                        const isActive = pathname === item.href ||
                            (item.href !== '/dashboard' && pathname?.startsWith(item.href));

                        return (
                            <Link key={item.href} href={item.href}>
                                <motion.div
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                    whileHover={{ x: 4 }}
                                    className={cn(
                                        "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group relative overflow-hidden",
                                        isActive
                                            ? "bg-neutral-800 shadow-lg"
                                            : "hover:bg-neutral-800/50"
                                    )}
                                    style={{
                                        borderLeft: isActive ? `3px solid ${item.color}` : 'none'
                                    }}
                                >
                                    {/* Active Glow */}
                                    {isActive && (
                                        <div
                                            className="absolute inset-0 opacity-10"
                                            style={{
                                                background: `radial-gradient(circle at left, ${item.color}, transparent)`
                                            }}
                                        />
                                    )}

                                    {/* Icon */}
                                    <div
                                        className={cn(
                                            "relative z-10 transition-all duration-200",
                                            isActive ? "scale-110" : "group-hover:scale-110"
                                        )}
                                        style={{ color: isActive ? item.color : '#9CA3AF' }}
                                    >
                                        <item.icon className="w-5 h-5" />
                                    </div>

                                    {/* Label */}
                                    <span
                                        className={cn(
                                            "relative z-10 font-medium transition-colors",
                                            isActive ? "text-neutral-100" : "text-neutral-400 group-hover:text-neutral-200"
                                        )}
                                    >
                                        {item.label}
                                    </span>

                                    {/* Hover Shine */}
                                    <motion.div
                                        className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none"
                                        style={{
                                            background: `linear-gradient(90deg, transparent, ${item.color}20, transparent)`
                                        }}
                                        animate={{
                                            x: ['-100%', '100%']
                                        }}
                                        transition={{
                                            repeat: Infinity,
                                            duration: 2,
                                            ease: 'linear'
                                        }}
                                    />
                                </motion.div>
                            </Link>
                        );
                    })}
                </nav>

                {/* Bottom Decoration */}
                <div className="relative z-10 p-4 border-t border-gold-500/20">
                    <div className="text-xs text-neutral-600 text-center">
                        <p className="font-cinzel">Guild Level 5</p>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 relative overflow-hidden">
                {/* Background Textures */}
                <div className="absolute inset-0 bg-grid-pattern opacity-5" />
                <div className="absolute inset-0 bg-noise opacity-10" />

                {/* Content */}
                <div className="relative z-10 h-full overflow-y-auto">
                    {children}
                </div>
            </main>
        </div>
    );
}
