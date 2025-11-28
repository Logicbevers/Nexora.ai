import { test, expect } from '@playwright/test';

test.describe('Authentication Flow', () => {
    test('should allow user to sign up and auto-login', async ({ page }) => {
        // Navigate to signup page
        await page.goto('/signup');

        // Verify we're on the signup page
        await expect(page.getByText('Join Nexora AI')).toBeVisible();

        // Fill in signup form
        const timestamp = Date.now();
        const random = Math.floor(Math.random() * 1000);
        const email = `test${timestamp}${random}@example.com`;

        await page.getByLabel(/full name/i).fill('Test User');
        await page.getByLabel(/email address/i).fill(email);
        await page.getByLabel(/^password$/i).fill('password123');
        await page.getByLabel(/confirm password/i).fill('password123');

        // Submit form
        await page.getByRole('button', { name: /create account/i }).click();

        // Should redirect to dashboard after successful signup
        await expect(page).toHaveURL(/\/dashboard/, { timeout: 15000 });

        // Verify dashboard loaded
        await expect(page.getByRole('link', { name: /^overview$/i })).toBeVisible();
    });

    test('should allow user to login', async ({ page }) => {
        // First create a user
        await page.goto('/signup');
        const timestamp = Date.now();
        const random = Math.floor(Math.random() * 1000);
        const email = `test${timestamp}${random}@example.com`;

        await page.getByLabel(/full name/i).fill('Test User');
        await page.getByLabel(/email address/i).fill(email);
        await page.getByLabel(/^password$/i).fill('password123');
        await page.getByLabel(/confirm password/i).fill('password123');
        await page.getByRole('button', { name: /create account/i }).click();

        // Wait for dashboard
        await expect(page).toHaveURL(/\/dashboard/);

        // Sign out
        await page.getByText('Test User').click();
        await page.getByText(/sign out/i).click();

        // Should redirect to home
        await expect(page).toHaveURL('/');

        // Now login
        await page.goto('/login');
        await page.getByLabel(/email/i).fill(email);
        await page.getByLabel(/password/i).fill('password123');
        await page.getByRole('button', { name: /sign in/i }).click();

        // Should redirect to dashboard
        await expect(page).toHaveURL(/\/dashboard/);
        await expect(page.getByText('Test User')).toBeVisible();
    });

    test('should protect dashboard route when not authenticated', async ({ page }) => {
        // Try to access dashboard without authentication
        await page.goto('/dashboard');

        // Should redirect to login
        await expect(page).toHaveURL(/\/login/);
        await expect(page.getByText(/welcome back/i)).toBeVisible();
    });

    test('should show error for invalid credentials', async ({ page }) => {
        await page.goto('/login');

        await page.getByLabel(/email/i).fill('wrong@example.com');
        await page.getByLabel(/password/i).fill('wrongpassword');
        await page.getByRole('button', { name: /sign in/i }).click();

        // Should show error message
        await expect(page.getByText(/invalid email or password/i)).toBeVisible();
    });
});
