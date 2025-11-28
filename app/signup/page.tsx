import { SignupForm } from "@/components/auth/SignupForm";
import { Shield } from "lucide-react";

export default function SignupPage() {
    return (
        <main className="min-h-screen bg-stone-950 flex items-center justify-center p-4 relative overflow-hidden">
            {/* Background Effects */}
            <div className="absolute inset-0 bg-[url('/textures/noise.png')] opacity-20 pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-b from-stone-900/50 via-stone-900/80 to-stone-950 pointer-events-none" />

            {/* Magical Orbs */}
            <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-purple-900/20 rounded-full blur-[100px] animate-pulse" />
            <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-gold-900/20 rounded-full blur-[100px] animate-pulse delay-1000" />

            <div className="w-full max-w-md relative z-10">
                {/* Header */}
                <div className="text-center mb-8">
                    <div className="relative inline-flex items-center justify-center w-20 h-20 mb-6 group">
                        <div className="absolute inset-0 bg-purple-500/20 rounded-full blur-xl group-hover:bg-purple-500/30 transition-all duration-500" />
                        <div className="relative w-full h-full rounded-full bg-gradient-to-br from-stone-800 to-stone-900 border-2 border-purple-500/50 flex items-center justify-center shadow-[0_0_30px_rgba(168,85,247,0.2)]">
                            <Shield className="w-10 h-10 text-purple-400" />
                        </div>
                    </div>
                    <h1 className="text-4xl font-cinzel font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-300 via-purple-100 to-purple-300 mb-3 drop-shadow-sm">
                        Join the Guild
                    </h1>
                    <p className="text-stone-400 font-medium">
                        Begin your journey into the arcane
                    </p>
                </div>

                {/* Signup Form Container */}
                <div className="relative group">
                    <div className="absolute -inset-1 bg-gradient-to-r from-purple-500/20 via-gold-500/20 to-purple-500/20 rounded-2xl blur opacity-75 group-hover:opacity-100 transition duration-1000" />
                    <div className="relative bg-stone-900/90 backdrop-blur-xl border border-purple-500/20 rounded-xl p-8 shadow-2xl">
                        <SignupForm />
                    </div>
                </div>

                {/* Footer */}
                <p className="text-center text-xs text-stone-600 mt-8 font-cinzel">
                    By joining, you swear an oath to the <br />
                    <span className="text-stone-500">Code of Conduct</span> and <span className="text-stone-500">Privacy Scrolls</span>
                </p>
            </div>
        </main>
    );
}
