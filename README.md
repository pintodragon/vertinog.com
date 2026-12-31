# Project Documentation: vertinog.com

## Overview

`vertinog.com` is a Single Page Application (SPA) professional portfolio built with **React** and **TypeScript**. The site is designed to showcase the technical skills, work experience, and education of Justin Chrysler in a modern, highly readable, and visually engaging manner.

The architecture is built around a central state manager (`src/App.tsx`) that controls the currently visible section (`Hero`, `Experience`, `Education`, etc.), providing a smooth, fast SPA user experience without traditional page reloads.

## 🚀 Features & Design Focus

*   **SPA Experience:** Uses React state management (`useState`) to toggle visible sections, enhancing perceived performance and user flow.
*   **Modern Aesthetics:** Refactored using Tailwind CSS to achieve a high-contrast, professional, and aesthetically pleasing design, moving away from a "bland" or simple line-by-line presentation.
*   **Data Richness:** Structured to cleanly display complex data (like work history and education timelines) using visual cues (e.g., timelines, cards) for maximum readability.
*   **Type Safety:** Utilizes TypeScript interfaces extensively in the `src/data` directory to ensure all data sources are type-checked and predictable.

## 🛠️ Technical Stack

*   **Frontend:** React.js, TypeScript
*   **Styling:** Tailwind CSS
*   **Architecture:** SPA State Management
*   **Data:** Typed JSON/TS modules (`src/data/*`)

## ⚙️ Development Workflow

The project enforces code quality through a rigorous build script defined in `package.json`:

1.  **Linting:** Runs ESLint checks (`npm run lint`) to enforce code style and catch potential errors.
2.  **Typing Check:** Runs TypeScript compiler (`tsc -b`) to ensure 100% type safety across all modules.
3.  **Building:** Compiles the application for production readiness using Vite (`vite build`).

## 📁 Directory Structure

*   `src/App.tsx`: The core router and state manager.
*   `src/components/*`: Global, reusable UI components (e.g., `Header.tsx`, `Footer.tsx`).
*   `src/sections/*`: Primary, full-page components that define the unique content view for each section (e.g., `Hero.tsx`, `Experience.tsx`).
*   `src/data/*`: Central source of truth for all static, typed content data.

---
***
*This project demonstrates mastery of modern React component architecture, robust data management with TypeScript, and modern, responsive UI/UX design principles using Tailwind CSS.*
***