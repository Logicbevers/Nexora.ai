import { render, screen } from '@/__tests__/utils/test-utils'
import { Button } from './Button'
import userEvent from '@testing-library/user-event'

describe('Button Component', () => {
    it('should render button with text', () => {
        render(<Button>Click me</Button>)
        expect(screen.getByText('Click me')).toBeInTheDocument()
    })

    it('should handle click events', async () => {
        const handleClick = jest.fn()
        const user = userEvent.setup()

        render(<Button onClick={handleClick}>Click me</Button>)

        await user.click(screen.getByText('Click me'))
        expect(handleClick).toHaveBeenCalledTimes(1)
    })

    it('should render different variants', () => {
        const { rerender } = render(<Button variant="primary">Primary</Button>)
        expect(screen.getByText('Primary')).toHaveClass('bg-gradient-to-r')

        rerender(<Button variant="secondary">Secondary</Button>)
        expect(screen.getByText('Secondary')).toHaveClass('bg-neutral-700')

        rerender(<Button variant="outline">Outline</Button>)
        expect(screen.getByText('Outline')).toHaveClass('border-2')
    })

    it('should be disabled when disabled prop is true', () => {
        render(<Button disabled>Disabled</Button>)
        expect(screen.getByText('Disabled')).toBeDisabled()
    })

    it('should show loading state', () => {
        render(<Button loading>Loading</Button>)
        expect(screen.getByText('Loading')).toBeDisabled()
    })

    it('should apply custom className', () => {
        render(<Button className="custom-class">Custom</Button>)
        expect(screen.getByText('Custom')).toHaveClass('custom-class')
    })

    it('should render different sizes', () => {
        const { rerender } = render(<Button size="sm">Small</Button>)
        expect(screen.getByText('Small')).toHaveClass('px-3', 'py-1.5')

        rerender(<Button size="lg">Large</Button>)
        expect(screen.getByText('Large')).toHaveClass('px-8', 'py-4')
    })
})
