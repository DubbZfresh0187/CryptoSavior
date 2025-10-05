# BugReaper SUPREME X OMEGA

## Overview

BugReaper SUPREME X OMEGA is an AI-powered cybersecurity platform designed for bug bounty hunting, cryptocurrency wallet tracking and recovery, automated stock trading, and competitive security research. The platform combines real-time vulnerability discovery, blockchain analytics, AI-driven trading signals, and gamified competitive features into a unified dashboard experience.

The application serves as a comprehensive revenue-generation platform for security researchers, combining multiple income streams through automated vulnerability discovery, crypto asset recovery, algorithmic trading, and competitive security challenges.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack:**
- React 18+ with TypeScript
- Vite as the build tool and development server
- Wouter for client-side routing (lightweight React Router alternative)
- TanStack Query (React Query) for server state management
- Tailwind CSS for styling with custom cybersecurity-themed design system

**Design System:**
- Material Design principles combined with custom cybersecurity aesthetic
- Dark-first theme with high contrast color palette
- Custom color scheme: Cyber Blue (primary), Profit Green (success), Alert Red (danger), AI Purple, Blockchain Cyan, Trading Gold
- Typography: Inter font family for UI, JetBrains Mono for code/data
- Component library: Radix UI primitives with custom shadcn/ui components
- Responsive design with mobile breakpoint at 768px

**Component Architecture:**
- Page-based routing with dedicated views for each major feature (Dashboard, Bug Bounty Hunter, Crypto Wallets, Stock Trading, Battle Arena, Revenue Center, System Monitor)
- Reusable UI components for stats cards, bounty cards, wallet cards, trading signals, and battle arena warriors
- Sidebar navigation with collapsible menu
- Floating AI chat assistant interface
- Theme toggle supporting dark/light modes

**State Management Approach:**
- Server state handled by TanStack Query with custom query client
- Local UI state managed with React hooks
- Session-based authentication with credentials: 'include'
- Custom fetch wrapper with error handling for API requests

### Backend Architecture

**Technology Stack:**
- Node.js with Express.js framework
- TypeScript with ESNext module format
- Neon serverless PostgreSQL database
- Drizzle ORM for database operations
- WebSocket support via ws library

**Server Structure:**
- Express application with middleware for JSON parsing and URL encoding
- Custom request/response logging middleware
- Vite integration for development with HMR (Hot Module Replacement)
- Error handling middleware with standardized error responses
- Static file serving for production builds

**Storage Layer:**
- In-memory storage implementation (MemStorage) for development
- Interface-based storage design allowing easy database migration
- User CRUD operations with UUID-based identifiers
- Database schema defined using Drizzle ORM with PostgreSQL dialect

**Database Schema:**
- Users table with UUID primary keys, unique usernames, and password storage
- Schema validation using Zod for type safety
- Migration support via Drizzle Kit

**API Design Pattern:**
- RESTful API prefix: `/api/*`
- Route registration system through centralized router
- HTTP server created with native Node.js http module
- Response time tracking and structured logging for API endpoints

### Authentication & Session Management

**Current Implementation:**
- User model with username/password authentication
- Session-based approach with credentials included in requests
- Storage interface supports user lookup by ID and username
- Password stored directly (note: production should use hashing)

**Design Considerations:**
- Unauthorized requests (401) can be configured to return null or throw
- Query client configured with custom error handling
- Session storage would integrate with Express session middleware (connect-pg-simple available)

### External Dependencies

**Payment Processing:**
- Stripe integration for payment processing
- React Stripe.js components (@stripe/react-stripe-js, @stripe/stripe-js)
- Supports revenue generation features and subscription management

**Database & ORM:**
- Neon serverless PostgreSQL (@neondatabase/serverless)
- Drizzle ORM (drizzle-orm) with PostgreSQL dialect
- WebSocket constructor from 'ws' library for Neon connection
- Migration tooling via Drizzle Kit

**UI Component Libraries:**
- Radix UI: Comprehensive set of accessible, unstyled components
  - Dialog, Dropdown, Popover, Tooltip, Select, Accordion, Avatar, and 20+ other primitives
  - Focus on accessibility and keyboard navigation
- shadcn/ui: Custom-styled components built on Radix UI
- Lucide React: Icon library for UI elements

**Form Management:**
- React Hook Form for form state and validation
- @hookform/resolvers for validation schema integration
- Zod for schema validation and type inference

**Styling & Animation:**
- Tailwind CSS with custom configuration
- PostCSS with Autoprefixer
- class-variance-authority (CVA) for component variant management
- clsx and tailwind-merge for conditional class handling
- Date-fns for date formatting and manipulation

**Development Tools:**
- Replit-specific plugins: runtime error modal, cartographer, dev banner
- tsx for TypeScript execution
- esbuild for server bundle building
- Vite plugins for React and development features

**Design Assets:**
- Google Fonts: Inter (primary UI), JetBrains Mono (monospace)
- Custom cybersecurity-themed color palette and design guidelines
- Dark mode with manual theme toggle stored in localStorage

**Notable Architectural Decisions:**
- No server-side rendering (rsc: false in components.json)
- Client-side routing with Wouter (lightweight alternative to React Router)
- Memory-based storage in development, designed for easy PostgreSQL migration
- Separation of client and server TypeScript configurations
- Build output: client to dist/public, server to dist/index.js
- Environment variable requirement: DATABASE_URL must be set
- Query client configured with infinite staleTime and no automatic refetching