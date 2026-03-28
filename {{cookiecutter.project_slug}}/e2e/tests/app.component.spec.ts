import { test, expect } from '@playwright/test';

// Component tests use the running app at localhost:4200
// For true component isolation, consider @playwright/experimental-ct-angular

test.describe('AppComponent', () => {
  test('renders root component', async ({ page }) => {
    await page.goto('/');
    const root = page.locator('{{ cookiecutter.angular_prefix }}-root');
    await expect(root).toBeVisible();
  });

  test('displays project description', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('body')).toContainText('{{ cookiecutter.project_description }}');
  });
});
