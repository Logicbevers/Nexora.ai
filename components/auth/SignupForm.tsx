"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { Mail, Lock, User, AlertCircle, CheckCircle } from "lucide-react";
import { registerUser } from "@/lib/auth/actions";
import { AuthError } from "@/types/auth";

interface SignupFormProps {
    callbackUrl?: string;
    className?: string;
}

export function SignupForm({ callbackUrl = "/dashboard", className }: SignupFormProps) {
    const router = useRouter();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");

        // Validate passwords match
        if (password !== confirmPassword) {
            setError("The secret keys do not align");
            return;
        }

        setIsLoading(true);

        try {
            // Create user
            const result = await registerUser({ name, email, password });

            if ("error" in result) {
                setError(result.error);
                setIsLoading(false);
                return;
            }

            // Auto-login after signup
            const signInResult = await signIn("credentials", {
                email,
                password,
                redirect: false,
            });

            if (signInResult?.ok) {
                router.push(callbackUrl);
                router.refresh();
            } else {
                setError("Account created but the portal is blocked. Try logging in manually.");
            }
        } catch (err) {
            setError("A magical disturbance occurred. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className={cn("space-y-5", className)}>
            {/* Name Field */}
            <div className="space-y-2">
                <label htmlFor="name" className="block text-xs font-bold text-purple-400 uppercase tracking-widest font-cinzel ml-1">
                    True Name
                </label>
                <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <User className="h-5 w-5 text-stone-500 group-focus-within:text-purple-400 transition-colors" />
                    </div>
                    <input
                        id="name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        className={cn(
                            "block w-full pl-10 pr-3 py-3",
                            "bg-stone-950/50 border-2 border-stone-800 rounded-lg",
                            "text-stone-200 placeholder-stone-600",
                            "focus:outline-none focus:border-purple-500/50 focus:ring-1 focus:ring-purple-500/50",
                            "transition-all duration-300",
                            "font-medium"
                        )}
                        placeholder="Merlin the Wise"
                        disabled={isLoading}
                    />
                </div>
            </div>

            {/* Email Field */}
            <div className="space-y-2">
                <label htmlFor="email" className="block text-xs font-bold text-purple-400 uppercase tracking-widest font-cinzel ml-1">
                    Email Address
                </label>
                <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Mail className="h-5 w-5 text-stone-500 group-focus-within:text-purple-400 transition-colors" />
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
                            "focus:outline-none focus:border-purple-500/50 focus:ring-1 focus:ring-purple-500/50",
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
                <label htmlFor="password" className="block text-xs font-bold text-purple-400 uppercase tracking-widest font-cinzel ml-1">
                    Secret Key
                </label>
                <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Lock className="h-5 w-5 text-stone-500 group-focus-within:text-purple-400 transition-colors" />
                    </div>
                    <input
                        id="password"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        minLength={8}
                        className={cn(
                            "block w-full pl-10 pr-3 py-3",
                            "bg-stone-950/50 border-2 border-stone-800 rounded-lg",
                            "text-stone-200 placeholder-stone-600",
                            "focus:outline-none focus:border-purple-500/50 focus:ring-1 focus:ring-purple-500/50",
                            "transition-all duration-300",
                            "font-medium"
                        )}
                        placeholder="••••••••"
                        disabled={isLoading}
                    />
                </div>
                <p className="text-xs text-stone-600 ml-1">Must be at least 8 runes long</p>
            </div>

            {/* Confirm Password Field */}
            <div className="space-y-2">
                <label htmlFor="confirmPassword" className="block text-xs font-bold text-purple-400 uppercase tracking-widest font-cinzel ml-1">
                    Confirm Key
                </label>
                <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <CheckCircle className="h-5 w-5 text-stone-500 group-focus-within:text-purple-400 transition-colors" />
                    </div>
                    <input
                        id="confirmPassword"
                        type="password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        required
                        className={cn(
                            "block w-full pl-10 pr-3 py-3",
                            "bg-stone-950/50 border-2 border-stone-800 rounded-lg",
                            "text-stone-200 placeholder-stone-600",
                            "focus:outline-none focus:border-purple-500/50 focus:ring-1 focus:ring-purple-500/50",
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
                    "w-full relative group overflow-hidden rounded-lg p-0.5 mt-2",
                    "transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]",
                    isLoading && "opacity-70 cursor-not-allowed"
                )}
            >
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-purple-400 to-purple-600 opacity-100 group-hover:animate-gradient-x" />
                <div className="relative bg-stone-900 w-full h-full rounded-[calc(0.5rem-2px)] px-6 py-3 flex items-center justify-center gap-2 group-hover:bg-stone-900/90 transition-colors">
                    <span className="font-cinzel font-bold text-purple-400 group-hover:text-purple-300 text-lg">
                        {isLoading ? "Inscribing Name..." : "Create Account"}
                    </span>
                </div>
            </button>

            {/* Login Link */}
            <div className="text-center pt-2">
                <p className="text-stone-500 text-sm">
                    Already a member?{" "}
                    <a href="/login" className="text-purple-400 hover:text-purple-300 font-semibold transition-colors hover:underline decoration-purple-500/30 underline-offset-4">
                        Enter Portal
                    </a>
                </p>
            </div>
        </form>
    );
}
