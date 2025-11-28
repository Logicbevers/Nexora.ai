"use client";

import { useState } from "react";
import { signOut, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { User, LogOut, Settings, ChevronDown } from "lucide-react";

export function UserMenu() {
    const { data: session } = useSession();
    const router = useRouter();
    const [isOpen, setIsOpen] = useState(false);

    if (!session?.user) {
        return null;
    }

    const handleSignOut = async () => {
        await signOut({ redirect: false });
        router.push("/");
        router.refresh();
    };

    const user = session.user;
    const initials = user.name
        ?.split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2) || "U";

    return (
        <div className="relative">
            {/* User Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className={cn(
                    "flex items-center gap-3 px-4 py-2 rounded-lg",
                    "bg-neutral-800/50 border border-neutral-700",
                    "hover:bg-neutral-800 hover:border-neutral-600",
                    "transition-all duration-200",
                    isOpen && "bg-neutral-800 border-neutral-600"
                )}
            >
                {/* Avatar */}
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center">
                    <span className="text-sm font-bold text-stone-900">{initials}</span>
                </div>

                {/* User Info */}
                <div className="hidden md:block text-left">
                    <p className="text-sm font-medium text-neutral-100">{user.name}</p>
                    <p className="text-xs text-neutral-400">{user.email}</p>
                </div>

                {/* Chevron */}
                <ChevronDown
                    className={cn(
                        "w-4 h-4 text-neutral-400 transition-transform",
                        isOpen && "rotate-180"
                    )}
                />
            </button>

            {/* Dropdown Menu */}
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <div
                        className="fixed inset-0 z-10"
                        onClick={() => setIsOpen(false)}
                    />

                    {/* Menu */}
                    <div className="absolute right-0 mt-2 w-64 z-20 rounded-lg bg-neutral-800 border border-neutral-700 shadow-xl overflow-hidden">
                        {/* User Info (Mobile) */}
                        <div className="md:hidden px-4 py-3 border-b border-neutral-700">
                            <p className="text-sm font-medium text-neutral-100">{user.name}</p>
                            <p className="text-xs text-neutral-400">{user.email}</p>
                        </div>

                        {/* Menu Items */}
                        <div className="py-2">
                            <button
                                onClick={() => {
                                    router.push("/profile");
                                    setIsOpen(false);
                                }}
                                className="w-full flex items-center gap-3 px-4 py-2 text-sm text-neutral-300 hover:bg-neutral-700 hover:text-neutral-100 transition-colors"
                            >
                                <User className="w-4 h-4" />
                                Profile
                            </button>

                            <button
                                onClick={() => {
                                    router.push("/settings");
                                    setIsOpen(false);
                                }}
                                className="w-full flex items-center gap-3 px-4 py-2 text-sm text-neutral-300 hover:bg-neutral-700 hover:text-neutral-100 transition-colors"
                            >
                                <Settings className="w-4 h-4" />
                                Settings
                            </button>

                            <div className="my-2 border-t border-neutral-700" />

                            <button
                                onClick={handleSignOut}
                                className="w-full flex items-center gap-3 px-4 py-2 text-sm text-red-400 hover:bg-red-900/20 hover:text-red-300 transition-colors"
                            >
                                <LogOut className="w-4 h-4" />
                                Sign Out
                            </button>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
}
