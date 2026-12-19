import { test, expect } from '@playwright/test';

// Smoke test — proves the Playwright setup works end-to-end against the built app.
// Replace / expand with real user-journey specs as you build the app (see TASK.md, Feature 9):
// paginate the list, open and close a detail view, search, and hit a 404.
test('app loads and shows the starting heading', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: /character catalog/iu })).toBeVisible();
});

test('browser back and forward keep the character detail URL in sync', async ({ page }) => {
  await page.route('https://rickandmortyapi.com/api/character/**', async (route) => {
    await route.fulfill({
      json: {
        info: { count: 3, pages: 3 },
        results: [
          {
            id: 22,
            name: 'Rick 22',
            status: 'Alive',
            species: 'Human',
            image: 'https://example.com/rick.png',
          },
        ],
      },
    });
  });

  await page.goto('/characters?page=2&search=rick');
  await expect(page.getByRole('heading', { name: 'Rick 22' })).toBeVisible();
  await page.getByRole('link', { name: /Rick 22/iu }).click();

  await expect(page).toHaveURL('/characters/22?page=2&search=rick');
  await expect(page.getByRole('heading', { name: 'Character details' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Rick 22' })).toBeVisible();

  await page.goBack();

  await expect(page).toHaveURL('/characters?page=2&search=rick');
  await expect(page.getByRole('heading', { name: 'Rick 22' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Character details' })).toHaveCount(0);

  await page.goForward();

  await expect(page).toHaveURL('/characters/22?page=2&search=rick');
  await expect(page.getByRole('heading', { name: 'Character details' })).toBeVisible();
  await expect(page.getByText('Character ID: 22')).toBeVisible();
});
