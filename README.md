# Luftborn-Task

1. Project Overview & Architecture Decisions

This project is a Task Management Dashboard built with Angular (Standalone APIs), NgRx, PrimeNG, and Angular CDK.
It focuses on scalability, maintainability, and performance using modern Angular patterns.

# Key Features

- Task CRUD (Create, Edit, Delete).

- Task filtering by status and priority.

- Drag & drop task movement between columns.

- Responsive layout (desktop, tablet, mobile).

- Centralized state management with NgRx.

- Unit-tested core components.

# Architecture Decisions

- Standalone Components: Avoids NgModules for better tree-shaking and simpler structure.

- Feature-based Architecture: Dashboard is isolated as a feature with its own state.

- NgRx for State Management: Ensures predictable state and easy debugging.

- Signals for UI Consumption: Combines NgRx selectors with Angular signals for optimal reactivity.

- PrimeNG + PrimeFlex: Provides accessible, responsive UI components.

- Angular CDK: Used for native drag & drop support.

2. Setup & Installation Instructions

# Prerequisites

- Node.js v18+

- npm v9+

- Angular CLI v19

# Installation

- git clone <repository-url>
- npm install

# Run the Application

- npm start

3. Environment Configuration

APP_ENV = {
apiUrl: 'http://localhost:3000'
}

# Mock API

- npm run mock:api

4. Available Scripts & Commands

- npm start
- npm test
- npm run mock:api

5. Design Patterns & State Management

# Design Patterns Used

- Smart / Dumb Components

- Presentational Components

- Single Responsibility Principle

- Unidirectional Data Flow

# NgRx State Management

- Actions define user intent

- Reducers update state immutably

- Selectors derive filtered and computed data

- Effects handle side effects (API calls)

6. Testing Strategy

# Tools Used

- Jasmine

- Karma

7. Performance Optimization Techniques

- ChangeDetectionStrategy.OnPush

- NgRx selectors with memoization

- Angular Signals for UI updates

- Lazy-loaded feature routes

- CDK drag & drop instead of heavy libraries

- Avoided unnecessary DOM re-renders

8. Known Limitations & Future Improvements

# Known Limitations

- No authentication or authorization

- No backend persistence for drag reordering

- No global search implementation

- No end-to-end (E2E) tests

# Future Improvements

- Authentication & role-based access

- Global search with debouncing

- Dark mode support

- Pagination or virtualization for large task lists

- Cypress or Playwright E2E testing

- Task history & undo/redo support
