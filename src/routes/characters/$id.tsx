import { createFileRoute, Link, useRouter, type ErrorComponentProps } from '@tanstack/react-router';
import { CharacterNotFoundError, fetchCharacter } from '../../services/charactersApi';

function CharacterDetailPending() {
  return (
    <output aria-live="polite" className="character-detail">
      Loading character details...
    </output>
  );
}

function CharacterDetailError({ error }: ErrorComponentProps) {
  const router = useRouter();

  if (error instanceof CharacterNotFoundError) {
    return (
      <aside className="character-detail">
        <h2>Character not found</h2>
        <p>This character does not exist.</p>
      </aside>
    );
  }

  return (
    <aside className="character-detail">
      <p role="alert">Unable to load character details. Please try again.</p>
      <button onClick={() => void router.invalidate()} type="button">
        Retry
      </button>
    </aside>
  );
}

function CharacterDetailRoute() {
  const search = Route.useSearch();
  const character = Route.useLoaderData();

  return (
    <aside aria-labelledby="character-detail-heading" className="character-detail">
      <img alt={character.name} className="character-detail__image" src={character.image} />
      <h2 id="character-detail-heading">{character.name}</h2>
      <p>
        {character.status} — {character.species} — {character.gender}
      </p>
      <dl>
        <dt>Origin</dt>
        <dd>{character.origin.name}</dd>
        <dt>Last known location</dt>
        <dd>{character.location.name}</dd>
      </dl>
      <Link search={search} to="/characters">
        Close details
      </Link>
    </aside>
  );
}

export const Route = createFileRoute('/characters/$id')({
  loader: ({ params, abortController }) => fetchCharacter(params.id, abortController.signal),
  pendingMs: 0,
  pendingMinMs: 0,
  pendingComponent: CharacterDetailPending,
  errorComponent: CharacterDetailError,
  component: CharacterDetailRoute,
});
