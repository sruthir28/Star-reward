# Princess's Star Chart App

## Overview

This is a full-stack web application designed as a daily task tracker for children, featuring a gamified reward system with stars and presents. The app uses a modern React frontend with a Node.js/Express backend, styled with Tailwind CSS and shadcn/ui components.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite for fast development and optimized builds
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management
- **Styling**: Tailwind CSS with custom design system
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Design Theme**: Child-friendly with bright colors, emojis, and playful animations

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Style**: RESTful API endpoints
- **Development**: Hot reloading with Vite integration in development mode
- **Static Files**: Express serves the built React app in production

### Data Storage Solutions
- **ORM**: Drizzle ORM for type-safe database operations
- **Database**: PostgreSQL (configured for Neon Database)
- **Development Storage**: In-memory storage implementation for development
- **Migrations**: Drizzle Kit for database schema management
- **Schema**: Shared TypeScript schema definitions between frontend and backend

## Key Components

### Database Schema
- **Users**: Stores user information and star counts (total, weekly, all-time)
- **Daily Tasks**: Tracks daily task completion with task types (vegetables, brushing teeth, learning, etc.)
- **Presents**: Catalog of rewards that can be purchased with stars
- **Purchases**: Transaction history of presents bought with stars

### Core Features
1. **Daily Task Management**: Six predefined task types with completion tracking
2. **Star Reward System**: Users earn stars for completing tasks
3. **Present Shop**: Spend stars on virtual rewards
4. **Progress Tracking**: Visual progress indicators and celebration animations
5. **Parent Dashboard**: Admin controls for resetting daily progress

### UI Components
- **Task Items**: Interactive cards for each daily task with completion states
- **Piggy Bank**: Visual star counter with progress visualization
- **Present Shop**: Grid layout of purchasable rewards
- **Celebration Modal**: Animated feedback for task completion
- **Parent Dashboard**: Administrative controls section

## Data Flow

1. **Task Completion**: User clicks task → API call to toggle completion → Update database → Refresh UI state
2. **Star Calculation**: Task completion triggers star addition → Update user's star totals → Refresh piggy bank display
3. **Present Purchase**: User selects present → Validate star balance → Create purchase record → Deduct stars → Update UI
4. **Daily Reset**: Parent triggers reset → Clear all task completions → Reset daily star count → Refresh all UI components

## External Dependencies

### Frontend Dependencies
- **React Ecosystem**: React, React DOM, React Query for state management
- **UI Framework**: Radix UI primitives, Lucide React icons, Class Variance Authority for styling
- **Form Handling**: React Hook Form with Zod validation
- **Date Handling**: date-fns for date manipulation
- **Development**: Wouter for routing, Tailwind CSS for styling

### Backend Dependencies
- **Server**: Express.js with CORS and session management
- **Database**: Drizzle ORM, Neon Database serverless driver
- **Validation**: Zod for runtime type checking
- **Development**: tsx for TypeScript execution, esbuild for production builds

### Development Tools
- **TypeScript**: Strict type checking across the entire stack
- **Build Tools**: Vite for frontend, esbuild for backend bundling
- **Database Tools**: Drizzle Kit for migrations and schema management
- **Linting**: Integrated with Replit's development environment

## Deployment Strategy

### Development Environment
- **Frontend**: Vite dev server with hot module replacement
- **Backend**: tsx with file watching for automatic restarts
- **Database**: In-memory storage for local development, PostgreSQL for production
- **Integration**: Vite proxy configuration for API requests during development

### Production Build
1. **Frontend Build**: Vite compiles React app to static files in `dist/public`
2. **Backend Build**: esbuild bundles server code to `dist/index.js`
3. **Static Serving**: Express serves the built frontend files
4. **Database**: Connects to PostgreSQL via environment variable `DATABASE_URL`

### Environment Configuration
- **Development**: `NODE_ENV=development` enables dev tooling and in-memory storage
- **Production**: `NODE_ENV=production` enables optimizations and database persistence
- **Database URL**: Required environment variable for PostgreSQL connection
- **Replit Integration**: Special handling for Replit's development environment with cartographer plugin

The application is designed to be easily deployable on platforms like Replit, with automatic detection of the environment and appropriate configuration for both development and production scenarios.