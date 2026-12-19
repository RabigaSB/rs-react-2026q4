export interface Character {
  id: number;
  name: string;
  status: string;
  species: string;
  image: string;
}

export interface CharacterPage {
  info: {
    count: number;
    pages: number;
  };
  results: Character[];
}

export interface CharacterQuery {
  page: number;
  search: string;
}
