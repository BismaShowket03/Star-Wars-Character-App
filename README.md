<<<<<<< HEAD
# Star Wars Character App

A responsive web application that displays Star Wars characters using the Star Wars API (SWAPI). Built with React, TypeScript, and Tailwind CSS.

## Features

### Core Requirements

- ✅ Fetch and display Star Wars characters from SWAPI
- ✅ Pagination support
- ✅ Loading and error handling states
- ✅ Character cards with random images
- ✅ Species-based background colors
- ✅ Character detail modal with comprehensive information
- ✅ Fully responsive design (mobile, tablet, desktop)

### Bonus Features

- ✅ Search functionality (search by character name)
- ✅ Filter functionality (filter by homeworld, film, and species)
- ✅ Combined search and filter support
- ✅ Mock authentication (login/logout with JWT token)
- ✅ Silent token refresh
- ✅ Integration tests

## Tech Stack

- **React 18** with TypeScript
- **Vite** for building and development
- **Tailwind CSS** for styling
- **React Testing Library** for testing
- **Vitest** as the test runner

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository or navigate to the project directory:

```bash
cd app
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

### Running Tests

```bash
npm test
```

For UI testing:

```bash
npm run test:ui
```

## Usage

### Authentication

The app uses mock authentication. Use the following credentials to log in:

- **Username:** `admin`
- **Password:** `password123`

The authentication system includes:

- Mock JWT token generation
- Token expiration (15 minutes)
- Silent token refresh (refreshes 5 minutes before expiration)
- Logout functionality

### Character List

- Browse characters using pagination controls
- Search for characters by name using the search bar
- Filter characters by:
  - Homeworld
  - Film
  - Species
- Combine search and filters for precise results

### Character Details

Click on any character card to view detailed information:

- Name
- Height (in meters)
- Mass (in kg)
- Birth year
- Number of films
- Date added (formatted as dd-MM-yyyy)
- Homeworld details (name, terrain, climate, population)
- Species information

### Responsive Design

The app is fully responsive and optimized for:

- Mobile devices (320px and up)
- Tablets (768px and up)
- Desktop (1024px and up)

## Project Structure

```
app/
├── src/
│   ├── components/          # React components
│   │   ├── CharacterCard.tsx
│   │   ├── CharacterList.tsx
│   │   ├── CharacterModal.tsx
│   │   ├── Filters.tsx
│   │   ├── Header.tsx
│   │   ├── Login.tsx
│   │   ├── SearchBar.tsx
│   │   └── CharacterModal.test.tsx
│   ├── types/               # TypeScript type definitions
│   │   └── index.ts
│   ├── utils/               # Utility functions
│   │   ├── api.ts           # SWAPI API calls
│   │   ├── auth.ts          # Authentication utilities
│   │   └── characterCache.ts # Character data caching
│   ├── styles/              # Global styles
│   │   └── index.css
│   ├── test/                # Test setup
│   │   └── setup.ts
│   ├── App.tsx              # Main app component
│   └── main.tsx             # Entry point
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.js
└── README.md
```

## API Integration

The app integrates with the Star Wars API (SWAPI):

- Base URL: `https://swapi.dev/api`
- Endpoints used:
  - `/people/` - Character data
  - `/planets/` - Planet/homeworld data
  - `/films/` - Film data
  - `/species/` - Species data

The app implements:

- Efficient data caching to minimize API calls
- Error handling for failed API requests
- Loading states during data fetching
- Pagination support

## Testing

The project includes integration tests for the character modal component. Tests verify:

- Modal opens with correct character details
- Close functionality works (button, overlay click, Escape key)
- Date formatting is correct
- Homeworld details are displayed properly

Run tests with:

```bash
npm test
```

## Development Guidelines

- Components are functional and use React hooks
- TypeScript is used for type safety
- Components are small, modular, and reusable
- Clean folder structure with meaningful names
- Loading, empty, and error states are handled gracefully
- Accessibility features are included (ARIA labels, keyboard navigation)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is a take-home assignment and is for evaluation purposes only.

## Notes

- The app uses Picsum Photos for random character images
- Character details are cached to improve performance
- Film filtering requires fetching film data for each character, which may take a moment
- The authentication is mocked and does not connect to a real backend
- Token refresh happens automatically in the background

## Future Improvements

- Add more comprehensive test coverage
- Implement server-side filtering for better performance
- Add character favorites functionality
- Implement offline support with service workers
- Add animations and transitions
- Implement virtual scrolling for large character lists
- Add export functionality (CSV, JSON)
=======
# Star-Wars-Character-App
Star Wars Character App
>>>>>>> 2cd7e72691a9e6679a0105a2662105171ef9ee3f
