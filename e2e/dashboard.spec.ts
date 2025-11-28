import { test, expect } from '@playwright/test';

test.describe('Dashboard Navigation', () => {
    test.beforeEach(async ({ page }) => {
        // Create user and login
        await page.goto('/signup');
        const timestamp = Date.now();
        const random = Math.floor(Math.random() * 1000);

        await page.getByLabel(/full name/i).fill('Test User');
        await page.getByLabel(/email address/i).fill(`test${timestamp}${random}@example.com`);
        await page.getByLabel(/^password$/i).fill('password123');
        await page.getByLabel(/confirm password/i).fill('password123');
        await page.getByRole('button', { name: /create account/i }).click();

        // Wait for dashboard
        await expect(page).toHaveURL(/\/dashboard/);
    });

    test('should display dashboard overview', async ({ page }) => {
        // Verify dashboard elements are visible
        await expect(page.getByRole('link', { name: /^overview$/i })).toBeVisible();
        await expect(page.getByText(/nexora\.ai/i)).toBeVisible();

        // Check for agent grid or dashboard content
        // We look for a specific agent name that should be present in the mock data
        await expect(page.getByText('Business Dev Manager')).toBeVisible({ timeout: 10000 });
    });

    test('should navigate between dashboard sections', async ({ page }) => {
        // Click on different navigation items
        await page.getByRole('link', { name: /agents/i }).click();
        await expect(page).toHaveURL(/\/dashboard\/agents/);

        await page.getByRole('link', { name: /tasks/i }).click();
        await expect(page).toHaveURL(/\/dashboard\/tasks/);

        await page.getByRole('link', { name: /analytics/i }).click();
        await expect(page).toHaveURL(/\/dashboard\/analytics/);

        await page.getByRole('link', { name: /^overview$/i }).click();
        await expect(page).toHaveURL(/\/dashboard/);
    });

    test('should display user menu', async ({ page }) => {
        // Click on user menu
        await page.getByText('Test User').click();

        // Verify menu items
        await expect(page.getByText(/profile/i)).toBeVisible();
        await expect(page.getByText(/settings/i)).toBeVisible();
        await expect(page.getByText(/sign out/i)).toBeVisible();
    });

    test('should navigate to profile page', async ({ page }) => {
        // Open user menu
        await page.getByText('Test User').click();

        // Click profile
        await page.getByText(/^profile$/i).click();

        // Verify profile page
        await expect(page).toHaveURL(/\/profile/);
        await expect(page.getByText('Test User')).toBeVisible();
        await expect(page.getByText(/account settings/i)).toBeVisible();
    });
});
