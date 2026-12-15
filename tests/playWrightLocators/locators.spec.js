/*
  locators
*/
import { test, expect } from '@playwright/test';
test("Playwright locators", async ({ page }) => {
    await page.goto("https://sdetqa.vercel.app/pw-locators-demo-app.html");
    const projectLink = page.getByRole('link', { name: 'Projects' });
    await expect(projectLink).toBeVisible();
    const signInButton = page.getByRole('button', { name: 'Sign In' });
    await expect(signInButton).toBeVisible();
    await signInButton.click();
});
