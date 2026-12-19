import { createMemoryHistory, createRouter, RouterProvider } from '@tanstack/react-router';
import { cleanup, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import { setupServer } from 'msw/node';
import { afterAll, afterEach, beforeAll, expect, it } from 'vitest';
import { routeTree } from './routeTree.gen';

const apiUrl = 'https://rickandmortyapi.com/api/character/';

function characterResponse(page: number, search: string) {
  return HttpResponse.json({
    info: { count: 3, pages: 3 },
    results: [
      {
        id: page,
        name: search ? `${search} Character ${page}` : `Character ${page}`,
        status: 'Alive',
        species: 'Human',
        image: 'https://example.com/character.png',
      },
    ],
  });
}

const server = setupServer(
  http.get(apiUrl, ({ request }) => {
    const url = new URL(request.url);
    return characterResponse(
      Number(url.searchParams.get('page')),
      url.searchParams.get('name') ?? '',
    );
  }),
);

beforeAll(() => server.listen());
afterEach(() => {
  cleanup();
  server.resetHandlers();
});
afterAll(() => server.close());

function renderCharacters(path: string) {
  const router = createRouter({
    routeTree,
    history: createMemoryHistory({ initialEntries: [path] }),
  });

  return {
    router,
    ...render(<RouterProvider router={router} />),
  };
}

it('loads the initial page and writes the default page to the URL', async () => {
  const { router } = renderCharacters('/characters');

  expect(await screen.findByRole('heading', { name: 'Character 1' })).toBeInTheDocument();
  expect(screen.queryByRole('complementary')).not.toBeInTheDocument();
  await waitFor(() => {
    expect(router.state.location.searchStr).toContain('page=1');
  });
  expect(screen.getByRole('navigation', { name: 'Character pagination' })).toBeInTheDocument();
});

it('opens a nested detail and closes it while preserving page and search', async () => {
  const user = userEvent.setup();
  const { router } = renderCharacters('/characters?page=2&search=rick');

  expect(await screen.findByRole('heading', { name: 'rick Character 2' })).toBeInTheDocument();
  expect(screen.queryByRole('complementary')).not.toBeInTheDocument();
  await user.click(screen.getByRole('link', { name: /character 2/iu }));

  expect(await screen.findByRole('heading', { name: 'Character details' })).toBeInTheDocument();
  expect(screen.getByText('Character ID: 2')).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'rick Character 2' })).toBeInTheDocument();
  expect(router.state.location.pathname).toBe('/characters/2');
  expect(router.state.location.search).toMatchObject({ page: 2, search: 'rick' });

  await user.click(screen.getByRole('link', { name: 'Close details' }));

  await waitFor(() => {
    expect(screen.queryByRole('complementary')).not.toBeInTheDocument();
  });
  expect(router.state.location.pathname).toBe('/characters');
  expect(router.state.location.search).toMatchObject({ page: 2, search: 'rick' });
});

it('updates the URL and loaded list when a numbered page is selected', async () => {
  const user = userEvent.setup();
  const { router } = renderCharacters('/characters?page=2');

  expect(await screen.findByRole('heading', { name: 'Character 2' })).toBeInTheDocument();
  await user.click(screen.getByRole('link', { name: '3' }));

  expect(await screen.findByRole('heading', { name: 'Character 3' })).toBeInTheDocument();
  expect(router.state.location.search).toMatchObject({ page: 3, search: '' });
});

it('submits search, resets pagination to page one, and filters through the API', async () => {
  const user = userEvent.setup();
  let requestedPage = '';
  let requestedName = '';
  server.use(
    http.get(apiUrl, ({ request }) => {
      const url = new URL(request.url);
      requestedPage = url.searchParams.get('page') ?? '';
      requestedName = url.searchParams.get('name') ?? '';
      return characterResponse(Number(requestedPage), requestedName);
    }),
  );
  const { router } = renderCharacters('/characters?page=2');

  expect(await screen.findByRole('heading', { name: 'Character 2' })).toBeInTheDocument();
  await user.type(screen.getByRole('searchbox', { name: 'Search characters' }), 'rick');
  await user.click(screen.getByRole('button', { name: 'Search' }));

  expect(await screen.findByRole('heading', { name: 'rick Character 1' })).toBeInTheDocument();
  expect(router.state.location.search).toMatchObject({ page: 1, search: 'rick' });
  expect(requestedPage).toBe('1');
  expect(requestedName).toBe('rick');
});

it('shows an error and retries the failed request', async () => {
  const user = userEvent.setup();
  let requestCount = 0;
  server.use(
    http.get(apiUrl, () => {
      requestCount += 1;
      if (requestCount === 1) {
        return HttpResponse.json({ error: 'Temporary failure' }, { status: 500 });
      }
      return characterResponse(1, '');
    }),
  );
  renderCharacters('/characters?page=1');

  expect(await screen.findByRole('alert')).toHaveTextContent(
    'Unable to load characters. Please try again.',
  );
  await user.click(screen.getByRole('button', { name: 'Retry' }));

  expect(await screen.findByRole('heading', { name: 'Character 1' })).toBeInTheDocument();
});
