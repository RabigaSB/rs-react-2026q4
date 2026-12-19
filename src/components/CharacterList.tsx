import type { Character } from '../types/character';

interface CharacterListProps {
  characters: Character[];
}

export function CharacterList({ characters }: CharacterListProps) {
  if (characters.length === 0) {
    return <p>No characters found.</p>;
  }

  return (
    <ul className="character-list">
      {characters.map((character) => (
        <li className="character-list__item" key={character.id}>
          <img alt="" className="character-list__image" src={character.image} />
          <div>
            <h2>{character.name}</h2>
            <p>
              {character.status} — {character.species}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}
