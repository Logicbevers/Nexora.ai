import { cn, formatDate, calculateExperiencePercentage, getAgentColorWithOpacity } from './utils'

describe('Utils', () => {
    describe('cn (className merger)', () => {
        it('should merge class names correctly', () => {
            expect(cn('foo', 'bar')).toBe('foo bar')
        })

        it('should handle conditional classes', () => {
            expect(cn('foo', false && 'bar', 'baz')).toBe('foo baz')
        })

        it('should handle undefined and null', () => {
            expect(cn('foo', undefined, null, 'bar')).toBe('foo bar')
        })

        it('should merge tailwind classes correctly', () => {
            expect(cn('px-2 py-1', 'px-4')).toBe('py-1 px-4')
        })
    })

    describe('formatDate', () => {
        it('should format date correctly', () => {
            const date = new Date('2024-01-15T10:30:00')
            const formatted = formatDate(date)
            expect(formatted).toContain('Jan')
            expect(formatted).toContain('15')
        })

        it('should handle Date objects', () => {
            const date = new Date()
            expect(formatDate(date)).toBeTruthy()
        })
    })

    describe('calculateExperiencePercentage', () => {
        it('should calculate XP percentage correctly', () => {
            expect(calculateExperiencePercentage(50, 100)).toBe(50)
            expect(calculateExperiencePercentage(75, 100)).toBe(75)
            expect(calculateExperiencePercentage(0, 100)).toBe(0)
        })

        it('should handle edge cases', () => {
            expect(calculateExperiencePercentage(100, 100)).toBe(100)
            expect(calculateExperiencePercentage(0, 0)).toBe(0)
        })

        it('should not exceed 100%', () => {
            expect(calculateExperiencePercentage(150, 100)).toBeLessThanOrEqual(100)
        })
    })

    describe('getAgentColorWithOpacity', () => {
        it('should add opacity to hex color', () => {
            const result = getAgentColorWithOpacity('#FF0000', 0.5)
            expect(result).toContain('rgba')
            expect(result).toContain('0.5')
        })

        it('should handle different opacity values', () => {
            expect(getAgentColorWithOpacity('#000000', 0)).toContain('0)')
            expect(getAgentColorWithOpacity('#FFFFFF', 1)).toContain('1)')
        })
    })
})
