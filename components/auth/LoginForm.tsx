"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { Mail, Lock, AlertCircle } from "lucide-react";

interface LoginFormProps {
    callbackUrl?: string;
    className?: string;
}

export function LoginForm({ callbackUrl = "/dashboard", className }: LoginFormProps) {
    const router = useRouter();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        setIsLoading(true);

        try {
            const result = await signIn("credentials", {
                email,
                password,
                redirect: false,
            });

            if (result?.error) {
                setError("Invalid runes or password provided");
            } else if (result?.ok) {
                router.push(callbackUrl);
                router.refresh();
            }
        } catch (err) {
            setError("A magical disturbance occurred. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className={cn("space-y-6", className)}>
            {/* Email Field */}
            <div className="space-y-2">
                <label htmlFor="email" className="block text-xs font-bold text-gold-500 uppercase tracking-widest font-cinzel ml-1">
                    Email Address
                </label>
                <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Mail className="h-5 w-5 text-stone-500 group-focus-within:text-gold-500 transition-colors" />
                    </div>
                    <input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className={cn(
                            "block w-full pl-10 pr-3 py-3",
                            "bg-stone-950/50 border-2 border-stone-800 rounded-lg",
                            "text-stone-200 placeholder-stone-600",
                            "focus:outline-none focus:border-gold-500/50 focus:ring-1 focus:ring-gold-500/50",
                            "transition-all duration-300",
                            "font-medium"
                        )}
                        placeholder="wizard@nexora.ai"
                        disabled={isLoading}
                    />
                </div>
            </div>

            {/* Password Field */}
            <div className="space-y-2">
                <label htmlFor="password" className="block text-xs font-bold text-gold-500 uppercase tracking-widest font-cinzel ml-1">
                    Secret Key
                </label>
                <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Lock className="h-5 w-5 text-stone-500 group-focus-within:text-gold-500 transition-colors" />
                    </div>
                    <input
                        id="password"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        className={cn(
                            "block w-full pl-10 pr-3 py-3",
                            "bg-stone-950/50 border-2 border-stone-800 rounded-lg",
                            "text-stone-200 placeholder-stone-600",
                            "focus:outline-none focus:border-gold-500/50 focus:ring-1 focus:ring-gold-500/50",
                            "transition-all duration-300",
                            "font-medium"
                        )}
                        placeholder="••••••••"
                        disabled={isLoading}
                    />
                </div>
            </div>

            {/* Error Message */}
            {error && (
                <div className="flex items-center gap-3 p-4 rounded-lg bg-red-950/30 border border-red-900/50 animate-in fade-in slide-in-from-top-2">
                    <AlertCircle className="w-5 h-5 text-red-500 shrink-0" />
                    <p className="text-sm text-red-400 font-medium">{error}</p>
                </div>
            )}

            {/* Submit Button */}
            <button
                type="submit"
                disabled={isLoading}
                className={cn(
                    "w-full relative group overflow-hidden rounded-lg p-0.5",
                    "transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]",
                    isLoading && "opacity-70 cursor-not-allowed"
                )}
            >
                <div className="absolute inset-0 bg-gradient-to-r from-gold-600 via-gold-400 to-gold-600 opacity-100 group-hover:animate-gradient-x" />
                <div className="relative bg-stone-900 w-full h-full rounded-[calc(0.5rem-2px)] px-6 py-3 flex items-center justify-center gap-2 group-hover:bg-stone-900/90 transition-colors">
                    <span className="font-cinzel font-bold text-gold-400 group-hover:text-gold-300 text-lg">
                        {isLoading ? "Casting Spell..." : "Enter Portal"}
                    </span>
                </div>
            </button>

            {/* Signup Link */}
            <div className="text-center pt-2">
                <p className="text-stone-500 text-sm">
                    New to the realm?{" "}
                    <a href="/signup" className="text-gold-500 hover:text-gold-400 font-semibold transition-colors hover:underline decoration-gold-500/30 underline-offset-4">
                        Join the Guild
                    </a>
                </p>
            </div>
        </form>
    );
}
