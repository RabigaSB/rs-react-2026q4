import { expect, test, type Page } from '@playwright/test';

const characterDetails = {
  id: 22,
  name: 'Rick 22',
  status: 'Alive',
  species: 'Human',
  gender: 'Male',
  image: 'https://example.com/rick.png',
  origin: { name: 'Earth (C-137)', url: '' },
  location: { name: 'Citadel of Ricks', url: '' },
};

async function mockCharacterApi(page: Page) {
  await page.route('https://rickandmortyapi.com/api/character/**', async (route) => {
    const requestUrl = new URL(route.request().url());
    if (requestUrl.pathname.endsWith('/22')) {
      await route.fulfill({ json: characterDetails });
      return;
    }

    const search = requestUrl.searchParams.get('name');
    const pageNumber = Number(requestUrl.searchParams.get('page'));
    const isMortySearch = search === 'morty';
    const character = isMortySearch
      ? { id: 23, name: 'Morty 23' }
      : pageNumber === 2
        ? { id: 23, name: 'Morty 23' }
        : pageNumber === 3
          ? { id: 24, name: 'Birdperson 24' }
          : { id: 22, name: 'Rick 22' };

    await route.fulfill({
      json: {
        info: { count: isMortySearch ? 1 : 3, pages: isMortySearch ? 1 : 3 },
        results: [
          {
            id: character.id,
            name: character.name,
            status: 'Alive',
            species: 'Human',
            image: 'https://example.com/rick.png',
          },
        ],
      },
    });
  });
}

// Smoke test — proves the Playwright setup works end-to-end against the built app.
// Replace / expand with real user-journey specs as you build the app (see TASK.md, Feature 9):
// paginate the list, open and close a detail view, search, and hit a 404.
test('app loads and shows the starting heading', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: /character catalog/iu })).toBeVisible();
});

test('unknown paths show a 404 and link back to the app', async ({ page }) => {
  await page.goto('/this-path-does-not-exist');

  await expect(page.getByRole('heading', { name: '404 — Page not found' })).toBeVisible();
  await page.getByRole('link', { name: 'Return to the app' }).click();
  await expect(page).toHaveURL('/');
  await expect(page.getByRole('heading', { name: /character catalog/iu })).toBeVisible();
});

test('browser back and forward keep the character detail URL in sync', async ({ page }) => {
  await mockCharacterApi(page);

  await page.goto('/characters?page=1&search=rick');
  await expect(page.getByRole('heading', { name: 'Rick 22' })).toBeVisible();
  await page.getByRole('link', { name: /Rick 22/iu }).click();

  await expect(page).toHaveURL('/characters/22?page=1&search=rick');
  const detailPanel = page.getByRole('complementary');
  await expect(detailPanel.getByRole('heading', { name: 'Rick 22' })).toBeVisible();
  await expect(detailPanel.getByText('Earth (C-137)')).toBeVisible();
  await expect(detailPanel.getByText('Citadel of Ricks')).toBeVisible();

  await detailPanel.getByRole('link', { name: 'Close details' }).click();
  await expect(page).toHaveURL('/characters?page=1&search=rick');
  await expect(page.getByRole('complementary')).toHaveCount(0);

  await page.getByRole('link', { name: /Rick 22/iu }).click();
  await expect(page).toHaveURL('/characters/22?page=1&search=rick');

  await page.goBack();

  await expect(page).toHaveURL('/characters?page=1&search=rick');
  await expect(page.getByRole('heading', { name: 'Rick 22' })).toBeVisible();
  await expect(page.getByRole('complementary')).toHaveCount(0);

  await page.goForward();

  await expect(page).toHaveURL('/characters/22?page=1&search=rick');
  await expect(
    page.getByRole('complementary').getByRole('heading', { name: 'Rick 22' }),
  ).toBeVisible();
});

test('direct navigation loads the selected character details', async ({ page }) => {
  await mockCharacterApi(page);
  await page.goto('/characters/22?page=2&search=rick');

  await expect(page).toHaveURL('/characters/22?page=2&search=rick');
  await expect(page.getByRole('heading', { name: 'Rick 22' }).first()).toBeVisible();
  const detailPanel = page.getByRole('complementary');
  await expect(detailPanel.getByRole('heading', { name: 'Rick 22' })).toBeVisible();
  await expect(detailPanel.getByText('Earth (C-137)')).toBeVisible();
  await expect(detailPanel.getByText('Citadel of Ricks')).toBeVisible();
});

test('pagination updates the URL and visible results using all controls', async ({ page }) => {
  await mockCharacterApi(page);
  await page.goto('/characters?page=1');

  await expect(page.getByRole('heading', { name: 'Rick 22' })).toBeVisible();
  const pagination = page.getByRole('navigation', { name: 'Character pagination' });
  await pagination.getByRole('link', { name: '2', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Morty 23' })).toBeVisible();
  await expect(pagination.locator('[aria-current="page"]')).toHaveText('2');
  expect(new URL(page.url()).searchParams.get('page')).toBe('2');

  await pagination.getByRole('link', { name: 'Next' }).click();
  await expect(page.getByRole('heading', { name: 'Birdperson 24' })).toBeVisible();
  await expect(pagination.locator('[aria-current="page"]')).toHaveText('3');
  expect(new URL(page.url()).searchParams.get('page')).toBe('3');

  await pagination.getByRole('link', { name: 'Previous' }).click();
  await expect(page.getByRole('heading', { name: 'Morty 23' })).toBeVisible();
  await expect(pagination.locator('[aria-current="page"]')).toHaveText('2');
  expect(new URL(page.url()).searchParams.get('page')).toBe('2');
});

test('search filters the list and updates the URL from page one', async ({ page }) => {
  await mockCharacterApi(page);
  await page.goto('/characters?page=1');
  await expect(page.getByRole('heading', { name: 'Rick 22' })).toBeVisible();

  await page.getByRole('searchbox', { name: 'Search characters' }).fill('morty');
  await page.getByRole('button', { name: 'Search' }).click();

  await expect(page).toHaveURL(/\/characters\?page=1&search=morty$/u);
  await expect(page.getByRole('heading', { name: 'Morty 23' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Rick 22' })).toHaveCount(0);
});

test('search from page two resets pagination and filters the list', async ({ page }) => {
  await mockCharacterApi(page);
  await page.goto('/characters?page=2');
  await expect(page.getByRole('heading', { name: 'Morty 23' })).toBeVisible();

  await page.getByRole('searchbox', { name: 'Search characters' }).fill('morty');
  await page.getByRole('button', { name: 'Search' }).click();

  await expect(page).toHaveURL(/\/characters\?page=1&search=morty$/u);
  await expect(page.getByRole('heading', { name: 'Morty 23' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Rick 22' })).toHaveCount(0);
});
