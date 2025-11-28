import { test, expect } from '@playwright/test';

test.describe('Agent Interaction Flow', () => {
    test.beforeEach(async ({ page }) => {
        // Mock login state or bypass auth if possible, otherwise simulate login
        // For now, assuming we can navigate to dashboard directly if auth is mocked or we login
        await page.goto('/login');
        await page.fill('input[type="email"]', 'test@example.com');
        await page.fill('input[type="password"]', 'password123');
        await page.click('button[type="submit"]');
        await page.waitForURL('/dashboard');
    });

    test('should open chat with an agent', async ({ page }) => {
        // Click on the first agent in the grid
        await page.click('text=Business Dev Manager');

        // Check if chat window opens
        await expect(page.locator('.bg-stone-900/95')).toBeVisible();
        await expect(page.getByText('Business Dev Manager')).toBeVisible();
    });

    test('should send a message and receive response', async ({ page }) => {
        // Open chat
        await page.click('text=Business Dev Manager');

        // Type message
        const messageInput = page.locator('textarea[placeholder="Type your command..."]');
        await messageInput.fill('Hello agent');
        await page.click('button:has-text("Send")');

        // Verify user message appears
        await expect(page.getByText('Hello agent', { exact: true })).toBeVisible();

        // Verify agent typing indicator or response
        // Note: Response might be streaming, so we check for presence of any response bubble
        // This depends on how the mock API responds. If it's fast, we might see text.
        // If it's streaming, we might see a partial response.
        // For now, let's wait for a bit
        await page.waitForTimeout(2000);

        // Check if there is a response bubble (assuming agent messages have a specific class or structure)
        // We can look for a message that is NOT the user's message
        const messages = page.locator('.p-4.rounded-2xl');
        const count = await messages.count();
        expect(count).toBeGreaterThan(1); // At least one user message and one agent message
    });
});
