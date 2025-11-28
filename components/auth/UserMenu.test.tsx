import { render, screen } from '@/__tests__/utils/test-utils'
import { mockSession } from '@/__tests__/utils/test-utils'
import { UserMenu } from './UserMenu'
import userEvent from '@testing-library/user-event'
import { signOut } from 'next-auth/react'

jest.mock('next-auth/react')

describe('UserMenu Component', () => {
    beforeEach(() => {
        jest.clearAllMocks()
    })

    it('should not render when no session', () => {
        const { container } = render(<UserMenu />, { session: null })
        expect(container.firstChild).toBeNull()
    })

    it('should render user information when logged in', () => {
        render(<UserMenu />, { session: mockSession })

        expect(screen.getByText('Test User')).toBeInTheDocument()
        expect(screen.getByText('test@example.com')).toBeInTheDocument()
    })

    it('should display user initials in avatar', () => {
        render(<UserMenu />, { session: mockSession })

        expect(screen.getByText('TU')).toBeInTheDocument()
    })

    it('should open dropdown menu on click', async () => {
        const user = userEvent.setup()
        render(<UserMenu />, { session: mockSession })

        await user.click(screen.getByText('Test User'))

        expect(screen.getByText('Profile')).toBeInTheDocument()
        expect(screen.getByText('Settings')).toBeInTheDocument()
        expect(screen.getByText('Sign Out')).toBeInTheDocument()
    })

    it('should close dropdown when clicking outside', async () => {
        const user = userEvent.setup()
        render(<UserMenu />, { session: mockSession })

        await user.click(screen.getByText('Test User'))
        expect(screen.getByText('Profile')).toBeInTheDocument()

        await user.click(document.body)
        expect(screen.queryByText('Profile')).not.toBeInTheDocument()
    })

    it('should call signOut when clicking Sign Out', async () => {
        const user = userEvent.setup()
            ; (signOut as jest.Mock).mockResolvedValue({})

        render(<UserMenu />, { session: mockSession })

        await user.click(screen.getByText('Test User'))
        await user.click(screen.getByText('Sign Out'))

        expect(signOut).toHaveBeenCalledWith({ redirect: false })
    })
})
