# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Transjakarta (Jakarta Bus Rapid Transit) dashboard application built with React 19, TypeScript, Vite, TailwindCSS v4, and Redux Toolkit. The app displays corridor information, statistics, and real-time bus data with a modern glassmorphism UI.

## Development Commands

```bash
# Start development server (runs on http://localhost:5173 by default)
npm run dev

# Build for production (includes TypeScript compilation)
npm run build

# Preview production build
npm run preview
```

## Architecture

### Tech Stack
- **Frontend**: React 19 with TypeScript
- **Build Tool**: Vite with code splitting (vendor, redux, motion chunks)
- **State Management**: Redux Toolkit with RTK Query for data fetching
- **Styling**: TailwindCSS v4 (using @tailwindcss/vite plugin)
- **Animations**: Motion library (modern Framer Motion)
- **Icons**: lucide-react

### Path Aliases
- `@/*` maps to `src/*` (configured in vite.config.ts and tsconfig.app.json)
- Always use the `@/` alias for imports within the src directory

### Folder Structure

The project follows a feature-based architecture:

```
src/
├── app/                      # App-wide configuration
│   └── store.ts              # Redux store configuration
├── features/                 # Feature modules
│   └── dashboard/            # Dashboard feature
│       ├── api/              # RTK Query API endpoints
│       ├── components/       # Feature-specific components
│       ├── data/             # Mock data (for development)
│       ├── hooks/            # Feature-specific hooks
│       ├── pages/            # Page components
│       └── types/            # Feature-specific TypeScript types
└── shared/                   # Shared resources
    ├── components/
    │   ├── composite/        # Complex, composed components (e.g., Pagination)
    │   ├── layout/           # Layout components (Header, Container, MainLayout)
    │   └── ui/               # Base UI components (Button, Badge, Spinner, etc.)
    ├── constants/            # App-wide constants (theme values)
    ├── hooks/                # Reusable hooks (useDebounce, usePagination)
    ├── types/                # Shared TypeScript types (PaginatedResponse, etc.)
    └── utils/                # Utility functions (cn, formatNumber)
```

### State Management Pattern

- **RTK Query** is used for server state and data fetching
- Each feature has its own API slice in `features/[feature]/api/`
- Currently using `fakeBaseQuery()` with mock data for development
- When connecting to a real API, replace `fakeBaseQuery()` with `fetchBaseQuery({ baseUrl: '...' })` in the API slice
- Auto-generated hooks follow the pattern: `useGet[Entity]Query`, `useGet[Entity]sQuery`

### Styling Conventions

- **TailwindCSS v4** with custom theme defined in `src/index.css`
- Custom glassmorphism effects via `.glass` and `.glass-strong` utility classes
- CSS variables for colors, shadows, and other design tokens defined in `@theme` and `:root`
- Primary color palette: Blue (defined in --color-primary-*)
- Status colors: green (active), amber (maintenance), red (delayed)
- Use the `cn()` utility from `@/shared/utils/cn.ts` for conditional class names

### Component Patterns

1. **Layout Components** (`shared/components/layout/`):
   - `MainLayout`: Top-level layout wrapper with Header
   - `Container`: Content container with max-width and padding
   - `Header`: App header with logo and navigation

2. **UI Components** (`shared/components/ui/`):
   - Base components like Button, Badge, Spinner, SearchInput, ProgressBar
   - Accept standard HTML props via TypeScript interfaces
   - Use motion library for animations where appropriate

3. **Composite Components** (`shared/components/composite/`):
   - More complex components composed from UI components
   - Example: Pagination component

4. **Feature Components** (`features/[feature]/components/`):
   - Feature-specific components
   - Connect to Redux state via RTK Query hooks
   - Example: CorridorCard, CorridorGrid, FilterBar

### TypeScript Configuration

- Strict mode enabled with additional checks:
  - `noUnusedLocals`, `noUnusedParameters`, `noFallthroughCasesInSwitch`
  - `noUncheckedIndexedAccess` - always check array access
- Target: ES2020
- Module resolution: bundler
- JSX: react-jsx (new JSX transform)

### Code Splitting & Performance

- Pages are lazy-loaded using `React.lazy()` (see App.tsx)
- Vite manual chunks configured for:
  - `vendor`: React and React DOM
  - `redux`: Redux Toolkit and React Redux
  - `motion`: Motion animation library
- Use `Suspense` with loading fallbacks for lazy-loaded routes

## Adding New Features

When adding a new feature:

1. Create a new directory in `src/features/[feature-name]/`
2. Follow the established structure:
   - `api/` - RTK Query API slice
   - `components/` - Feature-specific components
   - `hooks/` - Feature-specific hooks
   - `pages/` - Page components
   - `types/` - TypeScript types/interfaces
   - `data/` - Mock data (if needed during development)
3. Add the API slice reducer to `src/app/store.ts`
4. Use lazy loading for page components in App.tsx

## Migration from Mock to Real API

The app currently uses mock data via `fakeBaseQuery()`. To connect to a real API:

1. Update the API slice in `features/[feature]/api/`:
   ```ts
   import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

   export const corridorApi = createApi({
     reducerPath: 'corridorApi',
     baseQuery: fetchBaseQuery({ baseUrl: 'https://api.example.com' }),
     // ... rest of configuration
   });
   ```
2. Replace `queryFn` with `query` in endpoints
3. Remove mock data files from `features/[feature]/data/`

## Important Notes

- The app uses a dark theme with glassmorphism effects - maintain this aesthetic
- Always check TypeScript types - the project enforces strict type checking
- Use RTK Query hooks for data fetching - avoid manual fetch calls
- Follow the feature-based folder structure for better scalability
- Prefer composition over creating large monolithic components
