# SupaEngine - Quantum-Powered Search Engine

## Overview

SupaEngine is a modern, full-stack search engine application that simulates quantum-enhanced search capabilities with AI integration and multi-modal search features. The application is built as a demonstration of advanced search technologies using entirely open-source tools and free services. It features a React-based frontend with a sophisticated UI, an Express.js backend with multiple service layers, and includes simulated quantum computing visualizations, AI model status monitoring, and comprehensive search analytics.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

The client-side application is built with **React 18** using **TypeScript** and modern tooling:

- **Build System**: Vite for fast development and optimized production builds
- **UI Framework**: shadcn/ui components built on Radix UI primitives for accessibility
- **Styling**: Tailwind CSS with custom CSS variables for theming and dark mode support
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Routing**: Wouter for lightweight client-side routing
- **Form Handling**: React Hook Form with Zod validation integration

The frontend implements a modern component architecture with:
- Reusable UI components following atomic design principles
- Custom hooks for search functionality and status monitoring
- Theme provider for light/dark mode switching
- Toast notifications for user feedback
- Mobile-responsive design with custom breakpoint handling

### Backend Architecture

The server is built with **Express.js** and follows a service-oriented architecture:

- **API Layer**: RESTful endpoints for search, voice processing, and system status
- **Service Layer**: Modular services for different functionalities:
  - Search Service: Handles text, voice, and image search requests
  - Quantum Service: Simulates quantum computing operations and visualizations
  - Crawler Service: Manages web crawling simulation and status
  - AI Models Service: Tracks AI model status and performance metrics
- **Storage Layer**: Abstracted storage interface with in-memory implementation for development
- **Middleware**: Request logging, error handling, and development utilities

### Data Storage Solutions

The application uses **Drizzle ORM** with **PostgreSQL** for data persistence:

- **Database**: PostgreSQL configured for production deployment
- **ORM**: Drizzle ORM provides type-safe database operations with schema-first approach
- **Schema Design**: Comprehensive schema covering users, documents, searches, and system status
- **Development Storage**: In-memory storage implementation for rapid development and testing
- **Migration System**: Drizzle migrations for database schema management

Key database entities include:
- Users and authentication data
- Document index with full-text search capabilities
- Search history and analytics
- System status for quantum, crawler, and AI components

### Authentication and Authorization

Currently implements a placeholder authentication system:
- User schema prepared for full authentication implementation
- Session-based authentication infrastructure ready
- Role-based access control architecture designed but not yet implemented

### External Service Integrations

The application is designed to integrate with several AI and processing services:

- **Speech Recognition**: Browser Web Speech API for voice search capabilities
- **AI Models**: Placeholder integrations for:
  - TinyBERT and MiniLM for text processing
  - OpenCLIP for image analysis
  - Whisper Tiny for speech-to-text processing
- **Quantum Simulation**: Prepared for Qiskit integration for actual quantum computing operations
- **Web Crawling**: Extensible crawler service for document indexing

### Development and Deployment

The application supports both development and production environments:

- **Development**: Hot module replacement with Vite, TypeScript checking, and development middleware
- **Build Process**: Optimized production builds with code splitting and asset optimization  
- **Configuration**: Environment-based configuration for database connections and external services
- **Error Handling**: Comprehensive error boundaries and server error handling
- **Logging**: Structured logging with performance metrics and request tracing

The architecture prioritizes modularity, type safety, and developer experience while maintaining the flexibility to integrate real AI and quantum computing services as they become available.

## External Dependencies

### Core Framework Dependencies
- **React 18** with TypeScript for the frontend application
- **Express.js** for the backend server and API layer
- **Vite** for frontend build tooling and development server

### Database and ORM
- **PostgreSQL** as the primary database (configured via Neon serverless)
- **Drizzle ORM** for type-safe database operations and schema management
- **Drizzle Kit** for database migrations and schema generation

### UI and Styling
- **Tailwind CSS** for utility-first styling and responsive design
- **Radix UI** primitives for accessible, unstyled UI components
- **shadcn/ui** component library built on Radix UI
- **Lucide React** for consistent iconography
- **Font Awesome** for additional icons

### State Management and Data Fetching
- **TanStack React Query** for server state management, caching, and synchronization
- **React Hook Form** for form state management and validation
- **Zod** for runtime type validation and schema definition

### Development and Build Tools
- **TypeScript** for static type checking across the entire application
- **ESBuild** for fast JavaScript bundling in production
- **PostCSS** and **Autoprefixer** for CSS processing
- **Replit plugins** for development environment integration

### Utility Libraries
- **Class Variance Authority (CVA)** for component variant styling
- **clsx** and **Tailwind Merge** for conditional CSS class management
- **date-fns** for date manipulation and formatting
- **nanoid** for unique identifier generation

### Planned External Services
- **OpenAI/Hugging Face APIs** for production AI model integration
- **Qiskit Aer** for actual quantum computing simulation
- **Web Speech API** for browser-based voice recognition
- **Various NLP models** (TinyBERT, MiniLM, OpenCLIP, Whisper) for text and multimodal processing

The application is architected to minimize external service dependencies during development while providing clear integration points for production AI and quantum computing services.