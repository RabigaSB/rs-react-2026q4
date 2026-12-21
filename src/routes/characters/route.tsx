import { useState, type FormEvent } from 'react';
import { createFileRoute, Outlet, redirect, useRouter } from '@tanstack/react-router';
import { CharacterList } from '../../components/CharacterList';
import { Pagination } from '../../components/Pagination';
import { fetchCharacters } from '../../services/charactersApi';
import type { CharacterQuery } from '../../types/character';
import './characters.css';

function validateCharacterSearch(search: Record<string, unknown>): CharacterQuery {
  const rawPage = typeof search.page === 'number' ? search.page : Number(search.page);
  const page = Number.isSafeInteger(rawPage) && rawPage >= 1 ? rawPage : 1;

  return {
    page,
    search: typeof search.search === 'string' ? search.search.trim() : '',
  };
}

function CharactersPending() {
  return (
    <main aria-live="polite" className="character-page">
      <p>Loading characters...</p>
    </main>
  );
}

function CharactersError() {
  const router = useRouter();

  return (
    <main className="character-page">
      <p role="alert">Unable to load characters. Please try again.</p>
      <button onClick={() => void router.invalidate()} type="button">
        Retry
      </button>
    </main>
  );
}

interface CharacterSearchFormProps {
  search: string;
  onSubmit: (search: string) => void;
}

function CharacterSearchForm({ search, onSubmit }: CharacterSearchFormProps) {
  const [draftSearch, setDraftSearch] = useState(search);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSubmit(draftSearch.trim());
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="character-search">Search characters</label>
      <input
        id="character-search"
        onChange={(event) => setDraftSearch(event.currentTarget.value)}
        type="search"
        value={draftSearch}
      />
      <button type="submit">Search</button>
    </form>
  );
}

function CharactersPage() {
  const { page, search } = Route.useSearch();
  const { info, results } = Route.useLoaderData();
  const navigate = Route.useNavigate();

  function handleSearchSubmit(nextSearch: string) {
    void navigate({
      search: (current) => ({ ...current, page: 1, search: nextSearch }),
    });
  }

  return (
    <main className="character-page">
      <h1>Character Catalog</h1>
      <CharacterSearchForm key={search} onSubmit={handleSearchSubmit} search={search} />
      <div className="character-catalog-layout">
        <section aria-label="Character list" className="character-catalog-list">
          <CharacterList characters={results} query={{ page, search }} />
          <Pagination currentPage={page} pageCount={info.pages} search={search} />
        </section>
        <Outlet />
      </div>
    </main>
  );
}

export const Route = createFileRoute('/characters')({
  validateSearch: validateCharacterSearch,
  beforeLoad: ({ location, search }) => {
    const rawPage = new URLSearchParams(location.searchStr).get('page');
    if (rawPage !== String(search.page)) {
      throw redirect({
        to: '/characters',
        search,
        replace: true,
      });
    }
  },
  loaderDeps: ({ search }) => ({ page: search.page, search: search.search }),
  loader: ({ deps, abortController }) => fetchCharacters(deps, abortController.signal),
  pendingMs: 200,
  pendingComponent: CharactersPending,
  errorComponent: CharactersError,
  component: CharactersPage,
});
