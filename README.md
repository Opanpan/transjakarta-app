# Transjakarta Dashboard

A modern, real-time dashboard application for monitoring Jakarta's Bus Rapid Transit (BRT) system. Built with React 19, TypeScript, and a sleek glassmorphism UI design.

## Features

- **Real-time Vehicle Monitoring** - Track Transjakarta buses across corridors with live updates
- **Advanced Filtering** - Filter vehicles by route, trip, and operational status
- **Interactive Maps** - Google Maps integration for precise vehicle location tracking
- **Responsive Design** - Glassmorphism UI that works beautifully on all devices
- **Performance Optimized** - Code splitting, lazy loading, and efficient state management
- **Detailed Analytics** - Corridor statistics, capacity utilization, and operational metrics

## Tech Stack

- **Frontend Framework**: React 19 with TypeScript
- **Build Tool**: Vite with code splitting optimization
- **State Management**: Redux Toolkit with RTK Query for data fetching
- **Styling**: TailwindCSS v4 (using @tailwindcss/vite plugin)
- **Animations**: Motion library (modern Framer Motion)
- **Icons**: lucide-react
- **Maps**: Google Maps API integration

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js**: Version 18.x or higher
- **npm**: Comes bundled with Node.js

## Getting Started

### 1. Clone the Repository

```bash
git clone <repository-url>
cd transjakarta-app
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Copy the example environment file and add your Google Maps API key:

```bash
cp .env.example .env
```

Then edit `.env` and replace `your_google_maps_api_key_here` with your actual Google Maps API key.

**Getting a Google Maps API Key:**
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable the "Maps JavaScript API"
4. Create credentials → API Key

### 4. Run the Development Server

```bash
npm run dev
```

The application will start at [http://localhost:5173](http://localhost:5173)

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start the development server with hot module replacement |
| `npm run build` | Build the application for production (includes TypeScript compilation) |
| `npm run preview` | Preview the production build locally |

## Project Architecture

This project follows a **feature-based architecture** for better scalability and maintainability.

### Folder Structure

```
src/
├── app/                      # App-wide configuration
│   └── store.ts              # Redux store configuration
├── features/                 # Feature modules
│   ├── dashboard/            # Dashboard feature
│   │   ├── components/       # Dashboard-specific components
│   │   ├── pages/            # Dashboard pages
│   │   └── types/            # Dashboard TypeScript types
│   └── vehicles/             # Vehicle feature
│       ├── api/              # RTK Query API endpoints
│       ├── components/       # Vehicle-specific components
│       ├── data/             # Mock data (development)
│       ├── hooks/            # Feature-specific hooks
│       └── types/            # Vehicle TypeScript types
└── shared/                   # Shared resources
    ├── components/
    │   ├── composite/        # Complex, composed components (Pagination)
    │   ├── layout/           # Layout components (Header, Container, MainLayout)
    │   └── ui/               # Base UI components (Button, Badge, Spinner, etc.)
    ├── constants/            # App-wide constants
    ├── hooks/                # Reusable hooks (useDebounce, usePagination)
    ├── types/                # Shared TypeScript types
    └── utils/                # Utility functions (cn, formatNumber)
```

### Path Aliases

The project uses path aliases for cleaner imports:

- `@/*` maps to `src/*`

Example:
```typescript
import { Button } from '@/shared/components/ui/Button';
import { useVehicles } from '@/features/vehicles/hooks/useVehicles';
```

### State Management Pattern

- **RTK Query** handles all server state and data fetching
- Each feature has its own API slice in `features/[feature]/api/`
- Auto-generated hooks follow the pattern: `useGet[Entity]Query`, `useGet[Entity]sQuery`
- Currently uses `fakeBaseQuery()` with mock data for development

### Component Organization

1. **Layout Components** (`shared/components/layout/`)
   - Top-level layout wrappers (MainLayout, Header, Container)

2. **UI Components** (`shared/components/ui/`)
   - Reusable base components (Button, Badge, Spinner, SearchInput)
   - Accept standard HTML props via TypeScript interfaces

3. **Composite Components** (`shared/components/composite/`)
   - Complex components composed from UI components (Pagination)

4. **Feature Components** (`features/[feature]/components/`)
   - Feature-specific components that connect to Redux state
   - Example: VehicleCard, VehicleGrid, FilterBar

### Styling Approach

- **TailwindCSS v4** with custom theme configuration
- Custom glassmorphism effects via `.glass` and `.glass-strong` utility classes
- CSS variables for colors, shadows, and design tokens defined in `@theme` and `:root`
- Dark theme with blue primary color palette
- Status colors: green (active), amber (maintenance), red (delayed)

### Performance Optimizations

- **Lazy Loading**: Pages are lazy-loaded using `React.lazy()` and `Suspense`
- **Code Splitting**: Manual chunks configured for:
  - `vendor`: React and React DOM
  - `redux`: Redux Toolkit and React Redux
  - `motion`: Motion animation library
- **Debounced Search**: Search inputs use debouncing to reduce unnecessary renders

## Development Notes

### Current Implementation

- The application currently uses **mock data** via `fakeBaseQuery()` for development
- Dark theme with glassmorphism aesthetic throughout
- Strict TypeScript configuration with enhanced type checking
- All components are fully typed with TypeScript interfaces

### Migrating to Real API

To connect to a real API, update the API slice in `features/vehicles/api/`:

```typescript
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const vehicleApi = createApi({
  reducerPath: 'vehicleApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://api.transjakarta.co.id' }),
  // ... rest of configuration
});
```


### TypeScript Configuration

- Strict mode enabled with additional checks:
  - `noUnusedLocals`, `noUnusedParameters`, `noFallthroughCasesInSwitch`
  - `noUncheckedIndexedAccess` - always check array access
- Target: ES2020
- Module resolution: bundler
- JSX: react-jsx (new JSX transform)

## Contributing

When adding new features, follow the established patterns:

1. Create a new directory in `src/features/[feature-name]/`
2. Follow the feature structure (api, components, hooks, pages, types)
3. Add the API slice reducer to `src/app/store.ts`
4. Use lazy loading for page components in App.tsx
5. Maintain the glassmorphism design aesthetic
6. Ensure all code is properly typed with TypeScript

## License

[Add your license here]
