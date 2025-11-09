import type {
  Character,
  Planet,
  Film,
  Species,
  SWAPIResponse,
  CharacterWithDetails,
} from "../types";

const SWAPI_BASE_URL = "https://swapi.dev/api";

export async function fetchCharacters(
  page: number = 1
): Promise<SWAPIResponse<Character>> {
  const response = await fetch(`${SWAPI_BASE_URL}/people/?page=${page}`);

  if (!response.ok) {
    throw new Error(`Failed to fetch characters: ${response.statusText}`);
  }

  return response.json();
}

export async function fetchAllCharacters(): Promise<Character[]> {
  const characters: Character[] = [];
  let next: string | null = `${SWAPI_BASE_URL}/people/`;

  while (next) {
    const response = await fetch(next);
    if (!response.ok) {
      throw new Error(`Failed to fetch characters: ${response.statusText}`);
    }
    const data: SWAPIResponse<Character> = await response.json();
    characters.push(...data.results);
    next = data.next;
  }

  return characters;
}

export async function fetchPlanet(url: string): Promise<Planet> {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Failed to fetch planet: ${response.statusText}`);
  }

  return response.json();
}

export async function fetchSpecies(url: string): Promise<Species> {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Failed to fetch species: ${response.statusText}`);
  }

  return response.json();
}

export async function fetchFilm(url: string): Promise<Film> {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Failed to fetch film: ${response.statusText}`);
  }

  return response.json();
}

export async function fetchAllPlanets(): Promise<Planet[]> {
  const planets: Planet[] = [];
  let next: string | null = `${SWAPI_BASE_URL}/planets/`;

  while (next) {
    const response = await fetch(next);
    if (!response.ok) break;
    const data: SWAPIResponse<Planet> = await response.json();
    planets.push(...data.results);
    next = data.next;
  }

  return planets;
}

export async function fetchAllFilms(): Promise<Film[]> {
  const response = await fetch(`${SWAPI_BASE_URL}/films/`);
  if (!response.ok) {
    throw new Error(`Failed to fetch films: ${response.statusText}`);
  }
  const data: SWAPIResponse<Film> = await response.json();
  return data.results;
}

export async function fetchAllSpecies(): Promise<Species[]> {
  const species: Species[] = [];
  let next: string | null = `${SWAPI_BASE_URL}/species/`;

  while (next) {
    const response = await fetch(next);
    if (!response.ok) break;
    const data: SWAPIResponse<Species> = await response.json();
    species.push(...data.results);
    next = data.next;
  }

  return species;
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = date.getFullYear();
  return `${day}-${month}-${year}`;
}

export function getSpeciesColor(speciesName: string | undefined): string {
  if (!speciesName) return "bg-gray-500";

  const normalizedName = speciesName.toLowerCase().replace(/\s+/g, "");

  const colorMap: Record<string, string> = {
    human: "bg-human",
    droid: "bg-droid",
    wookiee: "bg-wookiee",
    twilek: "bg-twilek",
    hutt: "bg-hutt",
    "yoda'sspecies": "bg-yodaspecies",
    toydarian: "bg-toydarian",
    moncalamari: "bg-moncalamari",
    gungan: "bg-gungan",
    trandoshan: "bg-trandoshan",
  };

  return colorMap[normalizedName] || "bg-gray-500";
}

export function getRandomImageUrl(seed: string): string {
  // Using Picsum Photos with seed based on character name for consistent images
  const seedNum = seed
    .split("")
    .reduce((acc, char) => acc + char.charCodeAt(0), 0);
  return `https://picsum.photos/seed/${seedNum}/400/400`;
}
