import { Character } from "../types";
import { getSpeciesColor, getRandomImageUrl } from "../utils/api";

interface CharacterCardProps {
  character: Character;
  onClick: () => void;
}

export function CharacterCard({ character, onClick }: CharacterCardProps) {
  // Default to human color, or use a color based on character name hash for variety
  // In a real app, you'd pass the actual species name from the character details
  const nameHash = character.name
    .split("")
    .reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const defaultSpecies = ["human", "droid", "wookiee", "twilek"][nameHash % 4];
  const bgColor = getSpeciesColor(defaultSpecies);
  const imageUrl = getRandomImageUrl(character.name);

  return (
    <div
      onClick={onClick}
      className={`
        relative overflow-hidden rounded-lg shadow-lg cursor-pointer
        transform transition-all duration-300 hover:scale-105 hover:shadow-xl
        ${bgColor} bg-opacity-20 border-2 border-transparent hover:border-opacity-50
      `}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick();
        }
      }}
      aria-label={`View details for ${character.name}`}
    >
      <div className="relative h-64 overflow-hidden">
        <img
          src={imageUrl}
          alt={character.name}
          className="w-full h-full object-cover"
          onError={(e) => {
            // Fallback to a placeholder if image fails to load
            (
              e.target as HTMLImageElement
            ).src = `https://via.placeholder.com/400?text=${encodeURIComponent(
              character.name
            )}`;
          }}
        />
        <div
          className={`absolute bottom-0 left-0 right-0 ${bgColor} bg-opacity-90 p-4`}
        >
          <h3 className="text-white font-bold text-xl truncate">
            {character.name}
          </h3>
        </div>
      </div>
    </div>
  );
}
