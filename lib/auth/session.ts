import { getServerSession as getNextAuthServerSession } from "next-auth";
import { authOptions } from "./config";
import { AuthSession } from "@/types/auth";

/**
 * Get the current session on the server
 */
export async function getServerSession(): Promise<AuthSession | null> {
    return await getNextAuthServerSession(authOptions);
}

/**
 * Require authentication - throws if not authenticated
 */
export async function requireAuth(): Promise<AuthSession> {
    const session = await getServerSession();

    if (!session) {
        throw new Error("Unauthorized");
    }

    return session;
}

/**
 * Get the current user from the session
 */
export async function getCurrentUser() {
    const session = await getServerSession();
    return session?.user ?? null;
}
