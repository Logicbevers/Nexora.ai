import {
    authenticateUser,
    createUser,
    getUserByEmail,
    getUserById,
} from './users'
import { AuthError } from '@/types/auth'

describe('Auth Users', () => {
    beforeEach(() => {
        // Clear any existing users before each test
        jest.clearAllMocks()
    })

    describe('createUser', () => {
        it('should create a new user successfully', async () => {
            const result = await createUser({
                name: 'John Doe',
                email: 'john@example.com',
                password: 'password123',
            })

            expect(result).toHaveProperty('id')
            expect(result).toHaveProperty('name', 'John Doe')
            expect(result).toHaveProperty('email', 'john@example.com')
            expect(result).not.toHaveProperty('password')
        })

        it('should reject weak passwords', async () => {
            const result = await createUser({
                name: 'John Doe',
                email: 'john@example.com',
                password: 'weak',
            })

            expect(result).toHaveProperty('error', AuthError.WEAK_PASSWORD)
        })

        it('should reject invalid email format', async () => {
            const result = await createUser({
                name: 'John Doe',
                email: 'invalid-email',
                password: 'password123',
            })

            expect(result).toHaveProperty('error', AuthError.INVALID_EMAIL)
        })

        it('should reject duplicate email', async () => {
            await createUser({
                name: 'John Doe',
                email: 'john@example.com',
                password: 'password123',
            })

            const result = await createUser({
                name: 'Jane Doe',
                email: 'john@example.com',
                password: 'password456',
            })

            expect(result).toHaveProperty('error', AuthError.USER_EXISTS)
        })
    })

    describe('authenticateUser', () => {
        beforeEach(async () => {
            await createUser({
                name: 'Test User',
                email: 'test@example.com',
                password: 'password123',
            })
        })

        it('should authenticate user with correct credentials', async () => {
            const user = await authenticateUser({
                email: 'test@example.com',
                password: 'password123',
            })

            expect(user).toBeTruthy()
            expect(user?.email).toBe('test@example.com')
            expect(user).not.toHaveProperty('password')
        })

        it('should reject incorrect password', async () => {
            const user = await authenticateUser({
                email: 'test@example.com',
                password: 'wrongpassword',
            })

            expect(user).toBeNull()
        })

        it('should reject non-existent user', async () => {
            const user = await authenticateUser({
                email: 'nonexistent@example.com',
                password: 'password123',
            })

            expect(user).toBeNull()
        })
    })

    describe('getUserByEmail', () => {
        beforeEach(async () => {
            await createUser({
                name: 'Test User',
                email: 'test@example.com',
                password: 'password123',
            })
        })

        it('should find user by email', async () => {
            const user = await getUserByEmail('test@example.com')

            expect(user).toBeTruthy()
            expect(user?.email).toBe('test@example.com')
        })

        it('should return null for non-existent email', async () => {
            const user = await getUserByEmail('nonexistent@example.com')

            expect(user).toBeNull()
        })

        it('should be case-insensitive', async () => {
            const user = await getUserByEmail('TEST@EXAMPLE.COM')

            expect(user).toBeTruthy()
            expect(user?.email).toBe('test@example.com')
        })
    })

    describe('getUserById', () => {
        it('should find user by ID', async () => {
            const created = await createUser({
                name: 'Test User',
                email: 'test@example.com',
                password: 'password123',
            })

            if ('id' in created) {
                const user = await getUserById(created.id)
                expect(user).toBeTruthy()
                expect(user?.id).toBe(created.id)
            }
        })

        it('should return null for non-existent ID', async () => {
            const user = await getUserById('nonexistent-id')

            expect(user).toBeNull()
        })
    })
})
