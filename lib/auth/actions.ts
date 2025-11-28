"use server";

import { createUser as createUserInternal } from "./users";
import { SignupData, User, AuthError } from "@/types/auth";

export async function registerUser(data: SignupData): Promise<User | { error: AuthError }> {
    // This runs on the server
    return await createUserInternal(data);
}
