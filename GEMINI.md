# Project Overview

This is a Nuxt 3 application called "FoodSmash". It's a demonstration application for the Gemini CLI, allowing users to discover and share interesting food combinations. The project is set up with Vue.js, Nuxt for the framework, and Vitest for testing. The styling is done with plain CSS.

## Building and Running

To get the application running locally, follow these steps:

1.  **Install dependencies:**
    ```bash
    npm install
    ```
2.  **Run the development server:**
    ```bash
    npm run dev
    ```
    The application will be available at `http://localhost:3000`.

### Other useful commands:

*   **Build for production:**
    ```bash
    npm run build
    ```
*   **Run tests:**
    ```bash
    npm run test
    ```
*   **Preview the production build:**
    ```bash
    npm run preview
    ```

## Development Conventions

*   **Framework:** The project uses Nuxt 3 with the Composition API (`<script setup>`).
*   **Styling:** CSS is located in `app/assets/css/main.css`.
*   **Testing:** Tests are written with Vitest and located in the `test` directory.
*   **Pages:** The application pages are in the `app/pages` directory.
*   **Layouts:** The main layout is defined in `app/layouts/default.vue`.

### Additional Coding Preferences

- Do not use semicolons for any JavaScript/TypeScript.
- Do not use Tailwind classes in components templates.
- Keep project dependencies minimal.
- Use relative imports and NOT a path alias.