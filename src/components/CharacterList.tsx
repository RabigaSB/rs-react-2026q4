import { Link } from '@tanstack/react-router';
import type { Character, CharacterQuery } from '../types/character';

interface CharacterListProps {
  characters: Character[];
  query: CharacterQuery;
}

export function CharacterList({ characters, query }: CharacterListProps) {
  if (characters.length === 0) {
    return <p>No characters found.</p>;
  }

  return (
    <ul className="character-list">
      {characters.map((character) => (
        <li className="character-list__item" key={character.id}>
          <Link params={{ id: String(character.id) }} search={query} to="/characters/$id">
            <img alt="" className="character-list__image" src={character.image} />
            <div>
              <h2>{character.name}</h2>
              <p>
                {character.status} — {character.species}
              </p>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
