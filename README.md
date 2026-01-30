# Sports Leagues App

A React application that displays sports leagues fetched from TheSportsDB API. Users can filter leagues by sport type and search for specific leagues. Clicking on a league shows its badge in a modal.

## Features

- **Fetch Leagues**: Retrieves all available sports leagues from TheSportsDB API
- **Filter by Sport**: Dropdown to filter leagues by sport type (Soccer, Basketball, etc.)
- **Search Functionality**: Search leagues by name or alternate name
- **League Details**: Click on a league to view its badge in a modal
- **Responsive Design**: Grid layout that adapts to different screen sizes
- **Error Handling**: Displays error messages for failed API calls or missing data
- **Loading States**: Shows loading indicators during data fetching

## Technologies Used

- **React 19**: Latest version of React with hooks
- **Vite**: Fast build tool and development server
- **ESLint**: Code linting for consistent code quality
- **TheSportsDB API**: External API for sports data

## Project Structure

```
src/
├── App.jsx          # Main application component
├── App.css          # Application styles
├── index.css        # Global styles
├── main.jsx         # Application entry point
├── components/
│   ├── Filters.jsx      # Sport filter and search components
│   ├── LeagueModal.jsx  # Modal for displaying league badges
│   └── SportGrids.jsx   # Grid display of leagues
└── utils/
    ├── constant.js      # API endpoints
    └── utils.js         # Utility functions (caching)
```

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. Clone the repository:

   ```bash
   git clone <repository-url>
   cd sporty_assignment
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

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

### Linting

```bash
npm run lint
```

## API Usage

The application uses TheSportsDB API:

- **Leagues API**: `https://www.thesportsdb.com/api/v1/json/3/all_leagues.php`
- **Seasons Badge API**: `https://www.thesportsdb.com/api/v1/json/3/search_all_seasons.php?badge={seasonId}&id={leagueId}`

## Performance Optimizations

- **Deferred Search**: Uses `useDeferredValue` for non-blocking search input
- **Memoization**: `useMemo` for filtering leagues and computing sport list
- **Caching**: Custom `fetchWithCache` utility to cache API responses

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run linting: `npm run lint`
5. Test your changes
6. Submit a pull request

## License

This project is private and for assignment purposes only.
