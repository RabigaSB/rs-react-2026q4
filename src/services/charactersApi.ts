import type {
  Character,
  CharacterDetails,
  CharacterLocation,
  CharacterPage,
  CharacterQuery,
} from '../types/character';

const CHARACTERS_API_URL = 'https://rickandmortyapi.com/api/character/';

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function isCharacter(value: unknown): value is Character {
  return (
    isRecord(value) &&
    typeof value.id === 'number' &&
    typeof value.name === 'string' &&
    typeof value.status === 'string' &&
    typeof value.species === 'string' &&
    typeof value.image === 'string'
  );
}

function isCharacterLocation(value: unknown): value is CharacterLocation {
  return isRecord(value) && typeof value.name === 'string' && typeof value.url === 'string';
}

function isCharacterDetails(value: unknown): value is CharacterDetails {
  return (
    isCharacter(value) &&
    isRecord(value) &&
    typeof value.gender === 'string' &&
    isCharacterLocation(value.origin) &&
    isCharacterLocation(value.location)
  );
}

function isCharacterPage(value: unknown): value is CharacterPage {
  if (!isRecord(value) || !isRecord(value.info) || !Array.isArray(value.results)) {
    return false;
  }

  return (
    typeof value.info.count === 'number' &&
    Number.isInteger(value.info.count) &&
    typeof value.info.pages === 'number' &&
    Number.isInteger(value.info.pages) &&
    value.results.every(isCharacter)
  );
}

export async function fetchCharacters(
  query: CharacterQuery,
  signal: AbortSignal,
): Promise<CharacterPage> {
  const url = new URL(CHARACTERS_API_URL);
  url.searchParams.set('page', String(query.page));
  if (query.search) {
    url.searchParams.set('name', query.search);
  }

  const response = await fetch(url, { signal });
  if (response.status === 404 && query.search) {
    return { info: { count: 0, pages: 0 }, results: [] };
  }
  if (!response.ok) {
    throw new Error(`Character request failed with status ${response.status}`);
  }

  const data: unknown = await response.json();
  if (!isCharacterPage(data)) {
    throw new Error('The character service returned an invalid response.');
  }

  return data;
}

export class CharacterNotFoundError extends Error {
  constructor(id: string) {
    super(`Character with ID "${id}" was not found.`);
    this.name = 'CharacterNotFoundError';
  }
}

export async function fetchCharacter(id: string, signal: AbortSignal): Promise<CharacterDetails> {
  const numericId = Number(id);
  if (!Number.isSafeInteger(numericId) || numericId < 1) {
    throw new CharacterNotFoundError(id);
  }

  const response = await fetch(new URL(String(numericId), CHARACTERS_API_URL), { signal });
  if (response.status === 404) {
    throw new CharacterNotFoundError(id);
  }
  if (!response.ok) {
    throw new Error(`Character request failed with status ${response.status}`);
  }

  const data: unknown = await response.json();
  if (!isCharacterDetails(data) || data.id !== numericId) {
    throw new Error('The character service returned invalid detail data.');
  }

  return data;
}
