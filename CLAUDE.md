# Project Documentation: vertinog.com

## Overview
This repository contains the source code for a professional portfolio website. The project was refactored from a simple static layout into a Single Page Application (SPA) architecture using React and TypeScript. This structure improves the user experience by enabling state-based routing, meaning the content of different sections loads without triggering a full page refresh.

## Architecture
The core logic resides in `src/App.tsx`, which manages the `currentPage` state. The `Header` component interacts with the `App` state via a setter function (`setPage`), triggering the rendering of the correct section component (`Hero`, `Experience`, etc.) within the main content area.

### Directory Breakdown:
*   `src/App.tsx`: The central router and state manager for the SPA.
*   `src/components/*`: Contains global, reusable UI elements (Header, Footer).
*   `src/sections/*`: Contains the primary, full-page sections (Hero, Experience, Education, etc.).
*   `src/data/*`: Houses all static, typed data models (`.ts` files) that feed the components.

## Development Workflow
The `package.json` build script is configured to run linting checks (`npm run lint`) before compilation (`tsc -b && vite build`). This ensures that all committed code adheres to project style guidelines before packaging for production.

## Key Technologies
*   **React/TypeScript:** For component-based architecture and type safety.
*   **Tailwind CSS:** For utility-first styling and rapid, responsive design.
*   **SPA Routing:** Implemented using React's `useState` and `window.history.pushState` for view switching.
*   **Data Integrity:** All data is managed via typed interfaces in the `src/data` directory.