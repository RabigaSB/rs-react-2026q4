import { createFileRoute, Link } from '@tanstack/react-router';

function CharacterDetailRoute() {
  const { id } = Route.useParams();
  const search = Route.useSearch();

  return (
    <aside aria-labelledby="character-detail-heading" className="character-detail">
      <h2 id="character-detail-heading">Character details</h2>
      <p>Character ID: {id}</p>
      <Link search={search} to="/characters">
        Close details
      </Link>
    </aside>
  );
}

export const Route = createFileRoute('/characters/$id')({
  component: CharacterDetailRoute,
});
