import { FilterOptions } from "../types";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Button } from "./ui/button";
import { X } from "lucide-react";

interface FiltersProps {
  filters: FilterOptions;
  onFilterChange: (filters: FilterOptions) => void;
  homeworlds: string[];
  films: string[];
  species: string[];
}

export function Filters({
  filters,
  onFilterChange,
  homeworlds,
  films,
  species,
}: FiltersProps) {
  const handleFilterChange = (key: keyof FilterOptions, value: string) => {
    onFilterChange({
      ...filters,
      [key]: value === "__clear__" ? "" : value,
    });
  };

  const hasActiveFilters = filters.homeworld || filters.film || filters.species;

  return (
    <div className="mb-6 space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="space-y-2">
          <label
            htmlFor="homeworld-filter"
            className="text-sm font-medium text-gray-700"
          >
            Homeworld
          </label>
          <Select
            value={filters.homeworld || undefined}
            onValueChange={(value) =>
              handleFilterChange("homeworld", value || "")
            }
          >
            <SelectTrigger
              id="homeworld-filter"
              className="w-full"
              aria-label="Select homeworld"
            >
              <SelectValue placeholder="All Homeworlds" />
            </SelectTrigger>
            <SelectContent className="max-h-[300px]">
              <SelectItem value="__clear__">All Homeworlds</SelectItem>
              {homeworlds.map((homeworld) => (
                <SelectItem key={homeworld} value={homeworld}>
                  {homeworld}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <label
            htmlFor="film-filter"
            className="text-sm font-medium text-gray-700"
          >
            Film
          </label>
          <Select
            value={filters.film || undefined}
            onValueChange={(value) => handleFilterChange("film", value || "")}
          >
            <SelectTrigger
              id="film-filter"
              className="w-full"
              aria-label="Select film"
            >
              <SelectValue placeholder="All Films" />
            </SelectTrigger>
            <SelectContent className="max-h-[300px]">
              <SelectItem value="__clear__">All Films</SelectItem>
              {films.map((film) => (
                <SelectItem key={film} value={film}>
                  {film}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <label
            htmlFor="species-filter"
            className="text-sm font-medium text-gray-700"
          >
            Species
          </label>
          <Select
            value={filters.species || undefined}
            onValueChange={(value) =>
              handleFilterChange("species", value || "")
            }
          >
            <SelectTrigger
              id="species-filter"
              className="w-full"
              aria-label="Select species"
            >
              <SelectValue placeholder="All Species" />
            </SelectTrigger>
            <SelectContent className="max-h-[300px]">
              <SelectItem value="__clear__">All Species</SelectItem>
              {species.map((spec) => (
                <SelectItem key={spec} value={spec}>
                  {spec}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {hasActiveFilters && (
        <div className="flex flex-wrap items-center gap-2">
          {filters.homeworld && (
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm bg-blue-50 text-blue-700 rounded-md">
              <span>Homeworld: {filters.homeworld}</span>
              <button
                onClick={() => handleFilterChange("homeworld", "")}
                className="hover:bg-blue-100 rounded-full p-0.5 transition-colors"
                aria-label="Remove homeworld filter"
              >
                <X className="h-3 w-3" />
              </button>
            </div>
          )}
          {filters.film && (
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm bg-blue-50 text-blue-700 rounded-md">
              <span>Film: {filters.film}</span>
              <button
                onClick={() => handleFilterChange("film", "")}
                className="hover:bg-blue-100 rounded-full p-0.5 transition-colors"
                aria-label="Remove film filter"
              >
                <X className="h-3 w-3" />
              </button>
            </div>
          )}
          {filters.species && (
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm bg-blue-50 text-blue-700 rounded-md">
              <span>Species: {filters.species}</span>
              <button
                onClick={() => handleFilterChange("species", "")}
                className="hover:bg-blue-100 rounded-full p-0.5 transition-colors"
                aria-label="Remove species filter"
              >
                <X className="h-3 w-3" />
              </button>
            </div>
          )}
          <Button
            variant="outline"
            size="sm"
            onClick={() =>
              onFilterChange({ homeworld: "", film: "", species: "" })
            }
            className="ml-auto"
          >
            Clear All
          </Button>
        </div>
      )}
    </div>
  );
}
