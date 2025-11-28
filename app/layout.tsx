import type { Metadata } from "next";
import { SessionProvider } from "@/components/auth/SessionProvider";
import { Inter, Cinzel, Orbitron } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const cinzel = Cinzel({ subsets: ["latin"], variable: "--font-cinzel" });
const orbitron = Orbitron({ subsets: ["latin"], variable: "--font-orbitron" });

export const metadata: Metadata = {
    title: "Nexora.ai - Multi-Agent AI Employee Platform",
    description: "Your intelligent AI workforce with specialized agents for business development, customer support, social media, data analysis, and email marketing.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className={cn(inter.className, cinzel.variable, orbitron.variable, "bg-gray-50 text-gray-900 font-sans dark:bg-gray-900 dark:text-gray-100")}>
                <SessionProvider>
                    {children}
                </SessionProvider>
            </body>
        </html>
    );
}
