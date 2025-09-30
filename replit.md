# FareShare Go - Surplus Food Collections Dashboard

## Overview

FareShare Go is a web application for managing surplus food collection schedules from retailers. The platform enables coordinators and volunteers to view available collection slots, book appointments, report issues, and track collection metrics. Built as a full-stack TypeScript application, it provides a responsive, mobile-first interface for managing food redistribution logistics across multiple UK regions.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build Tools**
- **React 18** with TypeScript for type-safe component development
- **Vite** as the build tool and development server
- **Wouter** for client-side routing (lightweight alternative to React Router)
- **TanStack Query v5** for server state management and data fetching

**UI Component System**
- **shadcn/ui** components built on Radix UI primitives
- **Tailwind CSS** for utility-first styling with custom design tokens
- **Material Design** principles adapted for data-dense dashboard interface
- Custom theme system supporting light/dark modes with HSL color variables

**Design Approach**
The application follows Material Design with utility-focused adaptations, prioritizing:
- Data clarity for schedules, vacancies, and reports
- Touch-optimized interactions (44px minimum touch targets)
- Progressive disclosure pattern
- Clear status communication through color-coded badges

**Branding**
- Official FareShare logo displayed in header and desktop sidebar
- Logo asset: `Screenshot_20250930_204257_Google_1759261419300.jpg`
- Tagline: "fighting hunger, tackling food waste"

**Component Structure**
- Reusable UI components in `client/src/components/ui/`
- Feature components for domain logic (forms, tables, filters)
- Page-level components in `client/src/pages/`
- Mobile-first responsive design with dedicated mobile navigation

### Backend Architecture

**Server Framework**
- **Express.js** as the HTTP server framework
- Middleware for JSON parsing, URL encoding, and request logging
- Custom error handling middleware

**API Design**
- RESTful API endpoints prefixed with `/api`
- Route registration through modular `registerRoutes` function
- HTTP server created and managed separately from Express app

**Storage Layer**
- In-memory storage implementation (`MemStorage`) for development
- Interface-based storage abstraction (`IStorage`) for easy swapping
- Prepared for database integration through Drizzle ORM

### Data Storage

**Database Configuration**
- **Drizzle ORM** for type-safe database operations
- **PostgreSQL** as the target database (via `@neondatabase/serverless`)
- Configured for Neon serverless Postgres deployment

**Schema Design**
- Users table with UUID primary keys
- Username/password authentication fields
- Schema defined in `shared/schema.ts` with Zod validation
- Migration files generated in `./migrations` directory

**Current State**
The application currently uses in-memory storage for development. The database schema is defined and ready for migration, but the storage layer needs to be connected to the actual Postgres database.

### Authentication & Authorization

**Foodiverse OAuth Integration**
- **Provider**: Foodiverse API (QA environment: `https://api-qa.foodiverse.net`)
- **Authentication Method**: Bearer Token (email/password login)
- **Token Lifetime**: 15 minutes (900 seconds)
- **Custom Header**: `AuthorizationToken: Bearer {token}`

**Implementation**
- Backend authentication routes (`/api/auth/login`, `/api/auth/logout`, `/api/auth/me`)
- Express session management with MemoryStore
- Session stores Foodiverse access token and user data
- Secure session cookies (httpOnly, sameSite, 15-minute lifetime)
- PII protection in logging (auth routes excluded from response logging)

**Frontend Authentication**
- `AuthContext` provider manages authentication state globally
- `ProtectedRoute` component wraps protected routes
- Automatic redirect to `/login` for unauthenticated users
- Login page with email/password form
- User avatar with initials displayed in header
- Logout functionality integrated in user menu

**Security Features**
- Session-based authentication with secure cookie settings
- Auth route responses excluded from logging to protect PII
- Proper error handling and user feedback via toast notifications
- Credentials included in all authenticated requests

### State Management

**Client-Side State**
- TanStack Query for server state (data fetching, caching, synchronization)
- React Context for theme state (ThemeProvider)
- Local component state via React hooks
- Form state managed by React Hook Form with Zod validation

**Query Configuration**
- Queries do not auto-refetch on window focus
- Infinite stale time (manual refetch control)
- Custom query function with 401 handling
- Credentials included in all fetch requests

### Form Handling

**Validation Strategy**
- **Zod** schemas for runtime validation
- **React Hook Form** for form state management
- **@hookform/resolvers** to bridge Zod with React Hook Form
- Drizzle-Zod integration for database schema validation

### Development Workflow

**Hot Module Replacement**
- Vite dev server with React Fast Refresh
- Middleware mode integration with Express
- Development-only Replit plugins for error overlay and cartographer

**Path Aliases**
- `@/*` maps to `client/src/*`
- `@shared/*` maps to `shared/*`
- `@assets/*` maps to `attached_assets/*`

**Build Process**
- Frontend: Vite builds to `dist/public`
- Backend: esbuild bundles server code to `dist/index.js`
- ESM module format throughout

## External Dependencies

### Third-Party UI Libraries
- **Radix UI** - Headless component primitives for accessibility
  - Dialog, Dropdown, Popover, Toast, Select, and 20+ other components
  - Built-in keyboard navigation and ARIA attributes
  
- **Lucide React** - Icon library for consistent iconography

- **cmdk** - Command palette component for quick navigation

### Database & ORM
- **Drizzle ORM** (`drizzle-orm`, `drizzle-kit`) - Type-safe SQL query builder
- **@neondatabase/serverless** - Postgres client for Neon serverless deployment
- **connect-pg-simple** - PostgreSQL session store for Express sessions

### Utility Libraries
- **date-fns** - Date manipulation and formatting
- **class-variance-authority** - Variant-based component styling
- **clsx** / **tailwind-merge** - Conditional className utilities
- **nanoid** - Unique ID generation

### Build & Development Tools
- **Vite plugins**: Runtime error modal, Replit cartographer, dev banner
- **PostCSS** with Autoprefixer for CSS processing
- **TypeScript** strict mode for type safety
- **ESBuild** for server-side bundling

### Embedded Analytics
**Power BI Integration** (Planned)
- Embedded iframe component for Power BI reports
- Placeholder implementation awaiting actual report URLs
- Designed to show collection slot analytics by retailer

### Mock Data
The application currently uses extensive mock data throughout:
- Schedule collections from various retailers (Tesco, Waitrose, KFC, etc.)
- UK regional structure (Scotland, North East, Lancashire, etc.)
- Appointment history and coordinator information
- Issue reports and status tracking

**Note**: All mock data should be replaced with actual API calls once backend endpoints are implemented.