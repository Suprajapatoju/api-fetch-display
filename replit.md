# Pokemon Browser Application

## Overview

This is a full-stack Pokemon browser application built with React, Express, and TypeScript. The application allows users to browse Pokemon from the PokéAPI, search and filter by type, favorite Pokemon, and view detailed information about each Pokemon. It features a modern UI built with shadcn/ui components and Tailwind CSS, with responsive design for both desktop and mobile devices.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **Routing**: Wouter for client-side routing (lightweight alternative to React Router)
- **State Management**: TanStack Query (React Query) for server state management and caching
- **UI Framework**: shadcn/ui components built on Radix UI primitives with Tailwind CSS for styling
- **Component Structure**: Modular component architecture with reusable UI components in `/components/ui/`

### Backend Architecture
- **Server**: Express.js with TypeScript running on Node.js
- **API Design**: RESTful API structure with routes prefixed under `/api`
- **Storage Layer**: Abstracted storage interface with in-memory implementation (MemStorage class)
- **Development Setup**: Hot module replacement with Vite integration for development mode

### Data Layer
- **Database ORM**: Drizzle ORM configured for PostgreSQL with schema definitions
- **Schema Validation**: Zod schemas for type-safe data validation and API response parsing
- **External API Integration**: PokéAPI integration for Pokemon data with custom error handling

### Authentication & Session Management
- **Session Storage**: Configured for connect-pg-simple (PostgreSQL session store)
- **User Management**: Basic user schema with username/ID structure ready for authentication implementation

### Styling & Design System
- **CSS Framework**: Tailwind CSS with custom design tokens
- **Component Library**: shadcn/ui providing consistent, accessible UI components
- **Theme System**: CSS custom properties for light/dark mode support
- **Typography**: Inter font for modern, readable typography

### Development & Build Tools
- **Build System**: Vite for fast development and optimized production builds
- **Type Safety**: Full TypeScript coverage with strict mode enabled
- **Code Organization**: Path aliases for clean imports (@/, @shared/, @assets/)
- **Hot Reload**: Integrated development server with automatic refresh

## External Dependencies

### Database & ORM
- **Neon Database**: Serverless PostgreSQL database (@neondatabase/serverless)
- **Drizzle ORM**: Modern TypeScript ORM with migrations support
- **Connection Pooling**: Built-in connection management for serverless environments

### External APIs
- **PokéAPI**: Primary data source for Pokemon information (https://pokeapi.co/api/v2)
- **Custom API Client**: Type-safe wrapper around PokéAPI with error handling and response validation

### UI Component Libraries
- **Radix UI**: Comprehensive set of low-level UI primitives for accessibility
- **Lucide React**: Modern icon library with consistent styling
- **Embla Carousel**: Lightweight carousel component for image galleries

### Development Tools
- **Replit Integration**: Custom plugins for Replit development environment
- **Runtime Error Overlay**: Development error handling and debugging
- **Cartographer**: Code exploration and navigation tools

### Client-Side Libraries
- **React Hook Form**: Form handling with validation (@hookform/resolvers)
- **Date-fns**: Date manipulation and formatting utilities
- **Class Variance Authority**: Utility for managing CSS class variants
- **CLSX & Tailwind Merge**: CSS class name utilities for dynamic styling