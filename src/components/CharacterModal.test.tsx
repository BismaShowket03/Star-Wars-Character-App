import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CharacterModal } from "./CharacterModal";
import type { CharacterWithDetails } from "../types";

// Mock character data
const mockCharacter: CharacterWithDetails = {
  name: "Luke Skywalker",
  height: "172",
  mass: "77",
  hair_color: "blond",
  skin_color: "fair",
  eye_color: "blue",
  birth_year: "19BBY",
  gender: "male",
  homeworld: "https://swapi.dev/api/planets/1/",
  films: ["https://swapi.dev/api/films/1/"],
  species: [],
  vehicles: ["https://swapi.dev/api/vehicles/14/"],
  starships: ["https://swapi.dev/api/starships/12/"],
  created: "2014-12-09T13:50:51.644000Z",
  edited: "2014-12-20T21:17:56.891000Z",
  url: "https://swapi.dev/api/people/1/",
  homeworldData: {
    name: "Tatooine",
    rotation_period: "23",
    orbital_period: "304",
    diameter: "10465",
    climate: "arid",
    gravity: "1 standard",
    terrain: "desert",
    surface_water: "1",
    population: "200000",
    residents: ["https://swapi.dev/api/people/1/"],
    films: ["https://swapi.dev/api/films/1/"],
    created: "2014-12-09T13:50:49.641000Z",
    edited: "2014-12-20T20:58:18.411000Z",
    url: "https://swapi.dev/api/planets/1/",
  },
  filmCount: 1,
};

describe("CharacterModal", () => {
  const mockOnClose = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("should not render when character is null", () => {
    const { container } = render(
      <CharacterModal character={null} onClose={mockOnClose} />
    );
    expect(container.firstChild).toBeNull();
  });

  it("should render character details when character is provided", async () => {
    render(<CharacterModal character={mockCharacter} onClose={mockOnClose} />);

    // Check if character name is displayed
    expect(screen.getByText("Luke Skywalker")).toBeInTheDocument();

    // Check if character details are displayed
    expect(screen.getByText(/172 meters/)).toBeInTheDocument();
    expect(screen.getByText(/77 kg/)).toBeInTheDocument();
    expect(screen.getByText("19BBY")).toBeInTheDocument();
    expect(screen.getByText("1 film(s)")).toBeInTheDocument();

    // Check if homeworld details are displayed
    expect(screen.getByText("Homeworld")).toBeInTheDocument();
    expect(screen.getByText("Tatooine")).toBeInTheDocument();
    expect(screen.getByText("desert")).toBeInTheDocument();
    expect(screen.getByText("arid")).toBeInTheDocument();
    expect(screen.getByText("200,000")).toBeInTheDocument();
  });

  it("should call onClose when close button is clicked", async () => {
    const user = userEvent.setup();
    render(<CharacterModal character={mockCharacter} onClose={mockOnClose} />);

    const closeButton = screen.getByLabelText("Close modal");
    await user.click(closeButton);

    expect(mockOnClose).toHaveBeenCalledTimes(1);
  });

  it("should call onClose when overlay is clicked", async () => {
    const user = userEvent.setup();
    render(<CharacterModal character={mockCharacter} onClose={mockOnClose} />);

    const overlay = screen.getByRole("dialog");
    // Click on the overlay (not on the modal content)
    await user.click(overlay);

    expect(mockOnClose).toHaveBeenCalledTimes(1);
  });

  it("should call onClose when Escape key is pressed", async () => {
    const user = userEvent.setup();
    render(<CharacterModal character={mockCharacter} onClose={mockOnClose} />);

    await user.keyboard("{Escape}");

    await waitFor(() => {
      expect(mockOnClose).toHaveBeenCalledTimes(1);
    });
  });

  it("should format date correctly", () => {
    render(<CharacterModal character={mockCharacter} onClose={mockOnClose} />);

    // Date should be formatted as dd-MM-yyyy
    // 2014-12-09 should become 09-12-2014
    expect(screen.getByText("09-12-2014")).toBeInTheDocument();
  });

  it('should display "Unknown" for unknown population', () => {
    const characterWithUnknownPopulation: CharacterWithDetails = {
      ...mockCharacter,
      homeworldData: {
        ...mockCharacter.homeworldData!,
        population: "unknown",
      },
    };

    render(
      <CharacterModal
        character={characterWithUnknownPopulation}
        onClose={mockOnClose}
      />
    );

    expect(screen.getByText("Unknown")).toBeInTheDocument();
  });

  it("should not call onClose when modal content is clicked", async () => {
    const user = userEvent.setup();
    render(<CharacterModal character={mockCharacter} onClose={mockOnClose} />);

    // Click on the modal title (inside modal content, not on overlay)
    const modalTitle = screen.getByText("Luke Skywalker");
    await user.click(modalTitle);

    // onClose should not be called when clicking on modal content
    expect(mockOnClose).not.toHaveBeenCalled();
  });
});
