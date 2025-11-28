import { render, screen } from '@/__tests__/utils/test-utils'
import AgentCard from './AgentCard'
import { mockAgent } from '@/__tests__/mocks/agents'
import userEvent from '@testing-library/user-event'

describe('AgentCard Component', () => {
    it('should render agent information', () => {
        render(<AgentCard agent={mockAgent} />)

        expect(screen.getByText('Marcus')).toBeInTheDocument()
        expect(screen.getByText('Business Development Manager')).toBeInTheDocument()
        expect(screen.getByText(/lead generation/i)).toBeInTheDocument()
    })

    it('should display agent level', () => {
        render(<AgentCard agent={mockAgent} />)

        expect(screen.getByText('5')).toBeInTheDocument()
    })

    it('should show XP progress bar', () => {
        render(<AgentCard agent={mockAgent} />)

        // XP bar should be rendered
        const progressBar = screen.getByRole('progressbar', { hidden: true })
        expect(progressBar).toBeInTheDocument()
    })

    it('should display workload percentage', () => {
        render(<AgentCard agent={mockAgent} />)

        expect(screen.getByText('45%')).toBeInTheDocument()
    })

    it('should show agent status', () => {
        render(<AgentCard agent={mockAgent} />)

        expect(screen.getByText(/online/i)).toBeInTheDocument()
    })

    it('should handle chat button click', async () => {
        const handleChat = jest.fn()
        const user = userEvent.setup()

        render(<AgentCard agent={mockAgent} onChat={handleChat} />)

        const chatButton = screen.getByRole('button', { name: /chat/i })
        await user.click(chatButton)

        expect(handleChat).toHaveBeenCalledTimes(1)
    })

    it('should handle quick action button click', async () => {
        const handleQuickAction = jest.fn()
        const user = userEvent.setup()

        render(<AgentCard agent={mockAgent} onQuickAction={handleQuickAction} />)

        const quickActionButton = screen.getByRole('button', { name: /quick action/i })
        await user.click(quickActionButton)

        expect(handleQuickAction).toHaveBeenCalledTimes(1)
    })

    it('should display agent capabilities', () => {
        render(<AgentCard agent={mockAgent} />)

        expect(screen.getByText('Lead Generation')).toBeInTheDocument()
        expect(screen.getByText('Client Outreach')).toBeInTheDocument()
        expect(screen.getByText('Deal Closing')).toBeInTheDocument()
    })

    it('should apply custom className', () => {
        const { container } = render(<AgentCard agent={mockAgent} className="custom-class" />)

        expect(container.firstChild).toHaveClass('custom-class')
    })
})
