import { test, expect } from '@playwright/test';

test.describe('Homepage', () => {
    test('should display homepage correctly', async ({ page }) => {
        await page.goto('/');

        // Check for main heading
        await expect(page.getByText(/your intelligent ai workforce/i)).toBeVisible();

        // Check for auth buttons (when not logged in)
        await expect(page.getByRole('button', { name: /sign in/i })).toBeVisible();
        await expect(page.getByRole('button', { name: /get started/i })).toBeVisible();
    });

    test('should navigate to signup from homepage', async ({ page }) => {
        await page.goto('/');

        await page.getByRole('button', { name: /get started/i }).click();

        await expect(page).toHaveURL('/signup');
        await expect(page.getByText(/join nexora ai/i)).toBeVisible();
    });

    test('should navigate to login from homepage', async ({ page }) => {
        await page.goto('/');

        await page.getByRole('button', { name: /sign in/i }).click();

        await expect(page).toHaveURL('/login');
        await expect(page.getByText(/welcome back/i)).toBeVisible();
    });

    test('should show dashboard button when logged in', async ({ page }) => {
        // Create user and login
        await page.goto('/signup');
        const timestamp = Date.now();
        const random = Math.floor(Math.random() * 1000);

        await page.getByLabel(/full name/i).fill('Test User');
        await page.getByLabel(/email address/i).fill(`test${timestamp}${random}@example.com`);
        await page.getByLabel(/^password$/i).fill('password123');
        await page.getByLabel(/confirm password/i).fill('password123');
        await page.getByRole('button', { name: /create account/i }).click();

        // Wait for login to complete and redirect to dashboard
        await expect(page).toHaveURL(/\/dashboard/);

        // Go back to homepage
        await page.goto('/');

        // Should show dashboard button instead of auth buttons
        await expect(page.getByRole('button', { name: /go to dashboard/i })).toBeVisible();
        await expect(page.getByRole('button', { name: /sign in/i })).not.toBeVisible();
    });
});
