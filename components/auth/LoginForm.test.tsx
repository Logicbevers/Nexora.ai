import { render, screen, waitFor } from '@/__tests__/utils/test-utils'
import { LoginForm } from './LoginForm'
import userEvent from '@testing-library/user-event'
import { signIn } from 'next-auth/react'

jest.mock('next-auth/react')

describe('LoginForm Component', () => {
    beforeEach(() => {
        jest.clearAllMocks()
    })

    it('should render login form', () => {
        render(<LoginForm />)

        expect(screen.getByLabelText(/email/i)).toBeInTheDocument()
        expect(screen.getByLabelText(/password/i)).toBeInTheDocument()
        expect(screen.getByRole('button', { name: /sign in/i })).toBeInTheDocument()
    })

    it('should handle form submission with valid credentials', async () => {
        const user = userEvent.setup()
            ; (signIn as jest.Mock).mockResolvedValue({ ok: true, error: null })

        render(<LoginForm />)

        await user.type(screen.getByLabelText(/email/i), 'test@example.com')
        await user.type(screen.getByLabelText(/password/i), 'password123')
        await user.click(screen.getByRole('button', { name: /sign in/i }))

        await waitFor(() => {
            expect(signIn).toHaveBeenCalledWith('credentials', {
                email: 'test@example.com',
                password: 'password123',
                redirect: false,
            })
        })
    })

    it('should display error message on failed login', async () => {
        const user = userEvent.setup()
            ; (signIn as jest.Mock).mockResolvedValue({ ok: false, error: 'Invalid credentials' })

        render(<LoginForm />)

        await user.type(screen.getByLabelText(/email/i), 'wrong@example.com')
        await user.type(screen.getByLabelText(/password/i), 'wrongpassword')
        await user.click(screen.getByRole('button', { name: /sign in/i }))

        await waitFor(() => {
            expect(screen.getByText(/invalid email or password/i)).toBeInTheDocument()
        })
    })

    it('should show loading state during submission', async () => {
        const user = userEvent.setup()
            ; (signIn as jest.Mock).mockImplementation(() => new Promise(resolve => setTimeout(resolve, 100)))

        render(<LoginForm />)

        await user.type(screen.getByLabelText(/email/i), 'test@example.com')
        await user.type(screen.getByLabelText(/password/i), 'password123')
        await user.click(screen.getByRole('button', { name: /sign in/i }))

        expect(screen.getByText(/signing in/i)).toBeInTheDocument()
    })

    it('should have link to signup page', () => {
        render(<LoginForm />)

        const signupLink = screen.getByText(/sign up/i)
        expect(signupLink).toBeInTheDocument()
        expect(signupLink.closest('a')).toHaveAttribute('href', '/signup')
    })
})
