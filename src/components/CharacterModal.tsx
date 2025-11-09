import { useEffect } from "react";
import { CharacterWithDetails } from "../types";
import { formatDate } from "../utils/api";

interface CharacterModalProps {
  character: CharacterWithDetails | null;
  onClose: () => void;
}

export function CharacterModal({ character, onClose }: CharacterModalProps) {
  useEffect(() => {
    if (!character) return;

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    // Store original overflow value
    const originalOverflow = document.body.style.overflow;
    const originalPaddingRight = document.body.style.paddingRight;

    // Calculate scrollbar width to prevent layout shift
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;

    document.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    return () => {
      document.removeEventListener("keydown", handleEscape);
      // Always restore scrolling
      document.body.style.overflow = originalOverflow || "";
      document.body.style.paddingRight = originalPaddingRight || "";
    };
  }, [character, onClose]);

  if (!character) return null;

  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50 modal-overlay"
      onClick={handleOverlayClick}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div className="bg-white rounded-lg shadow-2xl max-w-2xl w-full max-h-[90vh] flex flex-col modal-content">
        <div className="flex-shrink-0 bg-white border-b border-gray-200 p-6 flex justify-between items-center">
          <h2 id="modal-title" className="text-3xl font-bold text-gray-800">
            {character.name}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-2xl font-bold focus:outline-none focus:ring-2 focus:ring-blue-500 rounded"
            aria-label="Close modal"
          >
            ×
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="text-sm font-semibold text-gray-500 uppercase mb-2">
                Height
              </h3>
              <p className="text-lg text-gray-800">{character.height} meters</p>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="text-sm font-semibold text-gray-500 uppercase mb-2">
                Mass
              </h3>
              <p className="text-lg text-gray-800">{character.mass} kg</p>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="text-sm font-semibold text-gray-500 uppercase mb-2">
                Birth Year
              </h3>
              <p className="text-lg text-gray-800">{character.birth_year}</p>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="text-sm font-semibold text-gray-500 uppercase mb-2">
                Films
              </h3>
              <p className="text-lg text-gray-800">
                {character.filmCount || character.films.length} film(s)
              </p>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="text-sm font-semibold text-gray-500 uppercase mb-2">
                Date Added
              </h3>
              <p className="text-lg text-gray-800">
                {formatDate(character.created)}
              </p>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="text-sm font-semibold text-gray-500 uppercase mb-2">
                Gender
              </h3>
              <p className="text-lg text-gray-800 capitalize">
                {character.gender}
              </p>
            </div>
          </div>

          {character.homeworldData && (
            <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
              <h3 className="text-xl font-bold text-gray-800 mb-4">
                Homeworld
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="text-sm font-semibold text-gray-600 uppercase mb-1">
                    Name
                  </h4>
                  <p className="text-lg text-gray-800">
                    {character.homeworldData.name}
                  </p>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-gray-600 uppercase mb-1">
                    Terrain
                  </h4>
                  <p className="text-lg text-gray-800">
                    {character.homeworldData.terrain}
                  </p>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-gray-600 uppercase mb-1">
                    Climate
                  </h4>
                  <p className="text-lg text-gray-800">
                    {character.homeworldData.climate}
                  </p>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-gray-600 uppercase mb-1">
                    Population
                  </h4>
                  <p className="text-lg text-gray-800">
                    {character.homeworldData.population === "unknown"
                      ? "Unknown"
                      : Number(
                          character.homeworldData.population
                        ).toLocaleString()}
                  </p>
                </div>
              </div>
            </div>
          )}

          {character.speciesData && character.speciesData.length > 0 && (
            <div className="bg-green-50 p-6 rounded-lg border border-green-200">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Species</h3>
              <div className="space-y-2">
                {character.speciesData.map((species, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between"
                  >
                    <span className="text-lg text-gray-800">
                      {species.name}
                    </span>
                    <span className="text-sm text-gray-600">
                      {species.classification}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="flex-shrink-0 bg-gray-50 border-t border-gray-200 p-4 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
