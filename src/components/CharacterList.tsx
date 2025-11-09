import { useState, useEffect, useMemo } from "react";
import { Character, CharacterWithDetails, FilterOptions } from "../types";
import {
  fetchAllPlanets,
  fetchAllFilms,
  fetchAllSpecies,
  fetchCharacters,
} from "../utils/api";
import {
  getCharacterDetails,
  getCachedCharacterDetails,
} from "../utils/characterCache";
import { CharacterCard } from "./CharacterCard";
import { CharacterModal } from "./CharacterModal";
import { SearchBar } from "./SearchBar";
import { Filters } from "./Filters";

const ITEMS_PER_PAGE = 12;

export function CharacterList() {
  const [allCharacters, setAllCharacters] = useState<Character[]>([]);
  const [characterDetails, setCharacterDetails] = useState<
    Map<string, CharacterWithDetails>
  >(new Map());
  const [selectedCharacter, setSelectedCharacter] =
    useState<CharacterWithDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [isBackgroundLoading, setIsBackgroundLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState<FilterOptions>({
    homeworld: "",
    film: "",
    species: "",
  });
  const [homeworlds, setHomeworlds] = useState<string[]>([]);
  const [films, setFilms] = useState<string[]>([]);
  const [species, setSpecies] = useState<string[]>([]);
  const [loadingDetails, setLoadingDetails] = useState(false);
  const [loadingFilters, setLoadingFilters] = useState(false);

  // Fast first page fetch, then progressive paging
  useEffect(() => {
    let cancelled = false;
    async function loadPages() {
      setLoading(true);
      setError(null);
      const loadedAll: Character[] = [];
      let page = 1;
      let next = true;
      setIsBackgroundLoading(true);
      while (next && !cancelled) {
        try {
          const data = await fetchCharacters(page);
          // First page: show instantly (for perceived perf)
          if (page === 1) {
            setAllCharacters(data.results);
            setLoading(false);
          } else {
            setAllCharacters((prev) => [...prev, ...data.results]);
          }
          loadedAll.push(...data.results);
          if (!data.next) {
            next = false;
            setIsBackgroundLoading(false);
          } else {
            page++;
          }
        } catch (e) {
          setError(
            e instanceof Error ? e.message : "Failed to load characters"
          );
          setIsBackgroundLoading(false);
          break;
        }
      }
      setIsBackgroundLoading(false);
    }
    loadPages();
    return () => {
      cancelled = true;
    };
  }, []);

  // Load character details when filters are applied
  useEffect(() => {
    const loadCharacterDetails = async () => {
      if (allCharacters.length === 0) return;

      // Only load details if filters are active
      if (filters.homeworld || filters.film || filters.species) {
        setLoadingFilters(true);
        const detailsMap = new Map<string, CharacterWithDetails>();

        // Load details for all characters (needed for filtering)
        // Process in batches to avoid overwhelming the API
        const batchSize = 10;
        for (let i = 0; i < allCharacters.length; i += batchSize) {
          const batch = allCharacters.slice(i, i + batchSize);
          const detailsPromises = batch.map(async (char) => {
            const cached = getCachedCharacterDetails(char.url);
            if (cached) {
              return { url: char.url, details: cached };
            }
            try {
              const details = await getCharacterDetails(char);
              return { url: char.url, details };
            } catch (err) {
              console.error(`Failed to load details for ${char.name}:`, err);
              return null;
            }
          });

          const results = await Promise.all(detailsPromises);
          results.forEach((result) => {
            if (result) {
              detailsMap.set(result.url, result.details);
            }
          });
        }

        setCharacterDetails(detailsMap);
        setLoadingFilters(false);
      } else {
        // Clear details if no filters
        setCharacterDetails(new Map());
      }
    };

    loadCharacterDetails();
  }, [allCharacters, filters.homeworld, filters.film, filters.species]);

  // Reset to page 1 when search or filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, filters.homeworld, filters.film, filters.species]);

  // Fetch filter options
  useEffect(() => {
    const loadFilterOptions = async () => {
      try {
        const [planetsData, filmsData, speciesData] = await Promise.all([
          fetchAllPlanets(),
          fetchAllFilms(),
          fetchAllSpecies(),
        ]);
        setHomeworlds(planetsData.map((p) => p.name).sort());
        setFilms(filmsData.map((f) => f.title).sort());
        setSpecies(speciesData.map((s) => s.name).sort());
      } catch (err) {
        console.error("Failed to load filter options:", err);
      }
    };

    loadFilterOptions();
  }, []);

  // Filter and search all characters
  const filteredCharacters = useMemo(() => {
    let filtered = [...allCharacters];

    // Apply search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter((char) =>
        char.name.toLowerCase().includes(query)
      );
    }

    // Apply filters (only if character details are loaded)
    if (filters.homeworld || filters.film || filters.species) {
      filtered = filtered.filter((char) => {
        const details =
          characterDetails.get(char.url) || getCachedCharacterDetails(char.url);
        if (!details) {
          // If details are not loaded yet and filters are active, exclude the character
          // This prevents showing characters that don't match filters
          return false;
        }

        // Filter by homeworld
        if (
          filters.homeworld &&
          details.homeworldData?.name !== filters.homeworld
        ) {
          return false;
        }

        // Filter by species
        if (filters.species) {
          const hasSpecies = details.speciesData?.some(
            (s) => s.name === filters.species
          );
          if (!hasSpecies) return false;
        }

        // Filter by film
        if (filters.film) {
          const appearsInFilm = details.filmsData?.some(
            (f) => f.title === filters.film
          );
          if (!appearsInFilm) return false;
        }

        return true;
      });
    }

    return filtered;
  }, [allCharacters, searchQuery, filters, characterDetails]);

  // Paginate filtered characters
  const paginatedCharacters = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const endIndex = startIndex + ITEMS_PER_PAGE;
    return filteredCharacters.slice(startIndex, endIndex);
  }, [filteredCharacters, currentPage]);

  // Calculate pagination info
  const totalPages = Math.ceil(filteredCharacters.length / ITEMS_PER_PAGE);
  const hasNextPage = currentPage < totalPages;
  const hasPrevPage = currentPage > 1;

  const handleCharacterClick = async (character: Character) => {
    setLoadingDetails(true);
    try {
      const details = await getCharacterDetails(character);
      setSelectedCharacter(details);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to load character details"
      );
    } finally {
      setLoadingDetails(false);
    }
  };

  const handleCloseModal = () => {
    setSelectedCharacter(null);
    // Ensure body scroll is restored when modal closes
    document.body.style.overflow = "";
    document.body.style.paddingRight = "";
  };

  if (loading && allCharacters.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading characters...</p>
        </div>
      </div>
    );
  }

  if (error && allCharacters.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <div className="text-red-500 text-5xl mb-4">⚠️</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            Error Loading Characters
          </h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Star Wars Characters
          </h1>
          <p className="text-gray-600">Explore the galaxy far, far away</p>
        </div>

        <SearchBar value={searchQuery} onChange={setSearchQuery} />

        <Filters
          filters={filters}
          onFilterChange={setFilters}
          homeworlds={homeworlds}
          films={films}
          species={species}
        />

        {(loading || loadingFilters) && (
          <div className="text-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-2"></div>
            <p className="text-gray-600">
              {loadingFilters ? "Loading character details..." : "Loading..."}
            </p>
          </div>
        )}

        {isBackgroundLoading && (
          <div className="text-center text-xs py-2 text-gray-500">
            Loading more characters...
          </div>
        )}

        {!loading && !loadingFilters && filteredCharacters.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">
              No characters found matching your criteria.
            </p>
          </div>
        )}

        {!loading && !loadingFilters && filteredCharacters.length > 0 && (
          <>
            <div className="mb-4 text-center text-gray-600">
              Showing {paginatedCharacters.length} of{" "}
              {filteredCharacters.length} characters
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-8">
              {paginatedCharacters.map((character) => (
                <CharacterCard
                  key={character.url}
                  character={character}
                  onClick={() => handleCharacterClick(character)}
                />
              ))}
            </div>

            {totalPages > 1 && (
              <div className="flex justify-center items-center space-x-4">
                <button
                  onClick={() =>
                    setCurrentPage((prev) => Math.max(1, prev - 1))
                  }
                  disabled={!hasPrevPage || loading || loadingFilters}
                  className="px-6 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Previous
                </button>
                <span className="text-gray-700 font-medium">
                  Page {currentPage} of {totalPages}
                </span>
                <button
                  onClick={() =>
                    setCurrentPage((prev) => Math.min(totalPages, prev + 1))
                  }
                  disabled={!hasNextPage || loading || loadingFilters}
                  className="px-6 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}

        {loadingDetails && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
            <div className="bg-white rounded-lg p-6">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-2"></div>
              <p className="text-gray-600">Loading character details...</p>
            </div>
          </div>
        )}

        <CharacterModal
          character={selectedCharacter}
          onClose={handleCloseModal}
        />
      </div>
    </div>
  );
}
