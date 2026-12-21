import { createMemoryHistory, createRouter, RouterProvider } from '@tanstack/react-router';
import { cleanup, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { delay, http, HttpResponse } from 'msw';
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

function characterDetailsResponse(id: number, name = `Character ${id}`) {
  return HttpResponse.json({
    id,
    name,
    status: 'Alive',
    species: 'Human',
    image: 'https://example.com/character.png',
    gender: 'Male',
    origin: { name: 'Earth (C-137)', url: 'https://rickandmortyapi.com/api/location/1' },
    location: { name: 'Citadel of Ricks', url: 'https://rickandmortyapi.com/api/location/3' },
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
  http.get(`${apiUrl}:id`, ({ params }) => {
    const id = Number(params.id);
    return characterDetailsResponse(id);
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

it('shows a not-found page with a link back to the app for unknown paths', async () => {
  renderCharacters('/this-path-does-not-exist');

  expect(await screen.findByRole('heading', { name: '404 — Page not found' })).toBeInTheDocument();
  expect(screen.getByText('The page you’re looking for doesn’t exist.')).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Return to the app' })).toHaveAttribute('href', '/');
});

it('navigates to the About page from shared navigation', async () => {
  const user = userEvent.setup();
  renderCharacters('/characters?page=1');

  expect(await screen.findByRole('heading', { name: 'Character 1' })).toBeInTheDocument();
  await user.click(screen.getByRole('link', { name: 'About' }));

  expect(await screen.findByRole('heading', { name: 'About' })).toBeInTheDocument();
  expect(
    screen.getByRole('heading', { name: 'Rick and Morty Character Explorer' }),
  ).toBeInTheDocument();
  expect(
    screen.getByText(
      'Explore characters from the Rick and Morty universe. Discover their origins, species, status, and locations through an interactive character catalog.',
    ),
  ).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'RS School React course' })).toHaveAttribute(
    'href',
    'https://rs.school/courses/reactjs',
  );

  await user.click(screen.getByRole('link', { name: 'Characters' }));
  expect(await screen.findByRole('heading', { name: 'Character 1' })).toBeInTheDocument();
});

it('navigates to the character list from the landing-page link', async () => {
  const user = userEvent.setup();
  renderCharacters('/');

  expect(await screen.findByRole('heading', { name: /character catalog/iu })).toBeInTheDocument();
  const charactersLink = screen.getByRole('link', { name: 'Explore the multiverse' });
  expect(charactersLink).toHaveAttribute('href', '/characters?page=1&search=');
  await user.click(charactersLink);

  expect(await screen.findByRole('heading', { name: 'Character 1' })).toBeInTheDocument();
});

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

  expect(await screen.findByRole('heading', { name: 'Character 2' })).toBeInTheDocument();
  expect(screen.getByText('Male', { exact: false })).toBeInTheDocument();
  expect(screen.getByText('Earth (C-137)')).toBeInTheDocument();
  expect(screen.getByText('Citadel of Ricks')).toBeInTheDocument();
  expect(router.state.location.pathname).toBe('/characters/2');
  expect(router.state.location.search).toMatchObject({ page: 2, search: 'rick' });

  await user.click(screen.getByRole('link', { name: 'Close details' }));

  await waitFor(() => {
    expect(screen.queryByRole('complementary')).not.toBeInTheDocument();
  });
  expect(router.state.location.pathname).toBe('/characters');
  expect(router.state.location.search).toMatchObject({ page: 2, search: 'rick' });
});

it('shows a loading state and replaces old detail while switching character IDs', async () => {
  const user = userEvent.setup();
  server.use(
    http.get(`${apiUrl}:id`, async ({ params }) => {
      if (params.id === '1') {
        await delay(500);
      }
      return characterDetailsResponse(Number(params.id));
    }),
    http.get(apiUrl, () =>
      HttpResponse.json({
        info: { count: 2, pages: 1 },
        results: [
          {
            id: 1,
            name: 'Character 1',
            status: 'Alive',
            species: 'Human',
            image: 'https://example.com/character.png',
          },
          {
            id: 2,
            name: 'Character 2',
            status: 'Alive',
            species: 'Human',
            image: 'https://example.com/character.png',
          },
        ],
      }),
    ),
  );
  renderCharacters('/characters?page=1');

  await user.click(await screen.findByRole('link', { name: /character 1/iu }));
  expect(screen.getByRole('status')).toHaveTextContent('Loading character details...');
  await user.click(screen.getByRole('link', { name: /character 2/iu }));

  const detailPanel = await screen.findByRole('complementary');
  expect(detailPanel).toHaveTextContent('Character 2');
  expect(detailPanel).not.toHaveTextContent('Character 1');
});

it('shows not-found content for a malformed character ID', async () => {
  renderCharacters('/characters/not-a-number');

  expect(await screen.findByRole('heading', { name: 'Character not found' })).toBeInTheDocument();
});

it('shows not-found content when the API returns 404 for a character ID', async () => {
  server.use(
    http.get(`${apiUrl}:id`, () =>
      HttpResponse.json({ error: 'Character not found' }, { status: 404 }),
    ),
  );
  renderCharacters('/characters/404');

  expect(await screen.findByRole('heading', { name: 'Character not found' })).toBeInTheDocument();
});

it('shows a retryable error for API failures', async () => {
  const user = userEvent.setup();
  let requestCount = 0;
  server.use(
    http.get(`${apiUrl}:id`, () => {
      requestCount += 1;
      if (requestCount === 1) {
        return HttpResponse.json({ error: 'Temporary failure' }, { status: 503 });
      }
      return characterDetailsResponse(1);
    }),
  );
  renderCharacters('/characters/1');

  expect(await screen.findByRole('alert')).toHaveTextContent(
    'Unable to load character details. Please try again.',
  );
  await user.click(screen.getByRole('button', { name: 'Retry' }));

  const detailPanel = await screen.findByRole('complementary');
  expect(
    await within(detailPanel).findByRole('heading', { name: 'Character 1' }),
  ).toBeInTheDocument();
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
