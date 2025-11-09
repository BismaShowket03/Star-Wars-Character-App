import {
  Character,
  CharacterWithDetails,
  Planet,
  Film,
  Species,
} from "../types";
import { fetchPlanet, fetchSpecies, fetchFilm } from "./api";

const characterDetailsCache = new Map<string, CharacterWithDetails>();
const planetCache = new Map<string, Planet>();
const filmCache = new Map<string, Film>();
const speciesCache = new Map<string, Species>();

export async function getCharacterDetails(
  character: Character
): Promise<CharacterWithDetails> {
  // Check cache first
  if (characterDetailsCache.has(character.url)) {
    return characterDetailsCache.get(character.url)!;
  }

  // Fetch homeworld
  let homeworldData: Planet | undefined;
  if (character.homeworld) {
    if (planetCache.has(character.homeworld)) {
      homeworldData = planetCache.get(character.homeworld);
    } else {
      try {
        homeworldData = await fetchPlanet(character.homeworld);
        planetCache.set(character.homeworld, homeworldData);
      } catch (error) {
        console.error("Failed to fetch homeworld:", error);
      }
    }
  }

  // Fetch species
  const speciesData: Species[] = [];
  for (const speciesUrl of character.species) {
    if (speciesCache.has(speciesUrl)) {
      const species = speciesCache.get(speciesUrl)!;
      speciesData.push(species);
    } else {
      try {
        const species = await fetchSpecies(speciesUrl);
        speciesCache.set(speciesUrl, species);
        speciesData.push(species);
      } catch (error) {
        console.error("Failed to fetch species:", error);
      }
    }
  }

  // Fetch films (for filtering and display)
  const filmsData: Film[] = [];
  for (const filmUrl of character.films) {
    if (filmCache.has(filmUrl)) {
      const film = filmCache.get(filmUrl)!;
      filmsData.push(film);
    } else {
      try {
        const film = await fetchFilm(filmUrl);
        filmCache.set(filmUrl, film);
        filmsData.push(film);
      } catch (error) {
        console.error("Failed to fetch film:", error);
      }
    }
  }

  const details: CharacterWithDetails = {
    ...character,
    homeworldData,
    speciesData,
    filmsData,
    filmCount: character.films.length,
  };

  characterDetailsCache.set(character.url, details);
  return details;
}

export function getCachedCharacterDetails(
  characterUrl: string
): CharacterWithDetails | undefined {
  return characterDetailsCache.get(characterUrl);
}

export function clearCache(): void {
  characterDetailsCache.clear();
  planetCache.clear();
  filmCache.clear();
  speciesCache.clear();
}

export function getFilmById(filmUrl: string): Film | undefined {
  return filmCache.get(filmUrl);
}

export function getPlanetById(planetUrl: string): Planet | undefined {
  return planetCache.get(planetUrl);
}

export function getSpeciesById(speciesUrl: string): Species | undefined {
  return speciesCache.get(speciesUrl);
}
