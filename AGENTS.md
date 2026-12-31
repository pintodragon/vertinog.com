# Agent and Workflow Documentation

This document outlines the complex processes and agentic workflows used or planned for this project.

## Core Workflow: Portfolio Rendering
The primary 'workflow' is the SPA rendering pipeline managed by `src/App.tsx`. While not requiring external agent orchestration, the process is multi-stage:
1.  **State Change:** User clicks a navigation link $\rightarrow$ `App.tsx` receives event $\rightarrow$ `setPage()` updates state.
2.  **Rendering:** `App.tsx` detects state change $\rightarrow$ `renderPage()` function executes $\rightarrow$ Only the target component is mounted/rendered.
3.  **Build Time:** The `npm run build` script orchestrates the linting and compilation stages.

## Potential Agentic Tasks
*   **Content Maintenance:** If the site needed to be dynamically updated (e.g., fetching the latest job from an API), a dedicated **`ContentSyncAgent`** would be required to manage API calls, data parsing, and updating the TypeScript source files (`src/data/*.ts`).
*   **Internationalization (i18n):** Integrating multi-language support would require an **`i18nAgent`** to manage translations across all static strings (headers, descriptions) and update the necessary component props dynamically.
*   **Skill Discovery:** A future **`SkillAuditAgent`** could analyze the resume and existing tool descriptions to surface missing skills or necessary tool integration points.

## Summary
The current system is highly contained within the frontend stack, requiring no external tool calls or complex background agents for its current functionality. All future 'automation' would be limited to scheduled build pipelines or external API integrations handled by dedicated service wrappers.