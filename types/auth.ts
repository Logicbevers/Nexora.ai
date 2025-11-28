export interface User {
    id: string;
    name: string;
    email: string;
    image?: string;
    createdAt: Date;
}

export interface AuthSession {
    user: User;
    expires: string;
}

export interface Credentials {
    email: string;
    password: string;
}

export interface SignupData extends Credentials {
    name: string;
}

export enum AuthError {
    INVALID_CREDENTIALS = "Invalid email or password",
    USER_EXISTS = "User already exists",
    USER_NOT_FOUND = "User not found",
    WEAK_PASSWORD = "Password must be at least 8 characters",
    INVALID_EMAIL = "Invalid email format",
    UNKNOWN = "An error occurred during authentication",
}

// Extend NextAuth types
declare module "next-auth" {
    interface Session {
        user: User;
    }

    interface User {
        id: string;
        name: string;
        email: string;
        image?: string;
        createdAt: Date;
    }
}

declare module "next-auth/jwt" {
    interface JWT {
        id: string;
        name: string;
        email: string;
        image?: string;
    }
}
