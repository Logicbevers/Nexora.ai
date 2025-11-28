import { User, Credentials, SignupData, AuthError } from "@/types/auth";

// Mock user store (in-memory)
// In production, this would be replaced with database queries
const globalForUsers = global as unknown as { users: Map<string, User & { password: string }> };

const users = globalForUsers.users || new Map([
    ['admin@nexora.ai', {
        id: 'user-admin',
        name: 'Guild Master',
        email: 'admin@nexora.ai',
        password: 'password123',
        createdAt: new Date(),
        image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix'
    }]
]);

if (process.env.NODE_ENV !== "production") globalForUsers.users = users;

// Helper to validate email format
function isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Helper to validate password strength
function isValidPassword(password: string): boolean {
    return password.length >= 8;
}

// Mock user authentication
export async function authenticateUser(credentials: Credentials): Promise<User | null> {
    const { email, password } = credentials;

    // Find user by email
    const user = users.get(email.toLowerCase());

    if (!user) {
        return null;
    }

    // Check password (in production, use bcrypt.compare)
    if (user.password !== password) {
        return null;
    }

    // Return user without password
    const { password: _, ...userWithoutPassword } = user;
    return userWithoutPassword;
}

// Mock user creation
export async function createUser(data: SignupData): Promise<User | { error: AuthError }> {
    const { name, email, password } = data;

    // Validate email
    if (!isValidEmail(email)) {
        return { error: AuthError.INVALID_EMAIL };
    }

    // Validate password
    if (!isValidPassword(password)) {
        return { error: AuthError.WEAK_PASSWORD };
    }

    // Check if user already exists
    if (users.has(email.toLowerCase())) {
        return { error: AuthError.USER_EXISTS };
    }

    // Create new user
    const newUser: User & { password: string } = {
        id: `user-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        name,
        email: email.toLowerCase(),
        password, // In production, use bcrypt.hash
        createdAt: new Date(),
    };

    // Store user
    users.set(email.toLowerCase(), newUser);

    // Return user without password
    const { password: _, ...userWithoutPassword } = newUser;
    return userWithoutPassword;
}

// Get user by email
export async function getUserByEmail(email: string): Promise<User | null> {
    const user = users.get(email.toLowerCase());
    if (!user) {
        return null;
    }

    const { password: _, ...userWithoutPassword } = user;
    return userWithoutPassword;
}

// Get user by ID
export async function getUserById(id: string): Promise<User | null> {
    for (const user of users.values()) {
        if (user.id === id) {
            const { password: _, ...userWithoutPassword } = user;
            return userWithoutPassword;
        }
    }
    return null;
}

// Update user
export async function updateUser(id: string, data: Partial<User>): Promise<User | null> {
    for (const [email, user] of users.entries()) {
        if (user.id === id) {
            const updatedUser = { ...user, ...data };
            users.set(email, updatedUser);
            const { password: _, ...userWithoutPassword } = updatedUser;
            return userWithoutPassword;
        }
    }
    return null;
}
