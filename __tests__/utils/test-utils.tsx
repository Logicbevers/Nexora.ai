import React from 'react'
import { render, RenderOptions } from '@testing-library/react'
import { SessionProvider } from 'next-auth/react'

// Mock session for testing
export const mockSession = {
    user: {
        id: 'test-user-id',
        name: 'Test User',
        email: 'test@example.com',
        createdAt: new Date('2024-01-01'),
    },
    expires: '2025-01-01',
}

// Custom render function that includes providers
interface CustomRenderOptions extends Omit<RenderOptions, 'wrapper'> {
    session?: typeof mockSession | null
}

export function renderWithProviders(
    ui: React.ReactElement,
    { session = null, ...renderOptions }: CustomRenderOptions = {}
) {
    function Wrapper({ children }: { children: React.ReactNode }) {
        return (
            <SessionProvider session={session}>
                {children}
            </SessionProvider>
        )
    }

    return render(ui, { wrapper: Wrapper, ...renderOptions })
}

// Re-export everything from React Testing Library
export * from '@testing-library/react'

// Override render with our custom version
export { renderWithProviders as render }
