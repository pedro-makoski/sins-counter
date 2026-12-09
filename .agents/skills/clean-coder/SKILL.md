---
name: clean-coder
description: >-
  Use this skill whenever generating, refactoring, or modifying code in this
  project. Enforces zero comments, SOLID single-responsibility, strict file
  modularity, meaningful naming, fluid responsive UI/UX with Motion animations,
  and mandatory post-generation lint and build verification.
---

# Clean Code, UI/UX & Architecture Skill

This skill enforces strict software engineering principles, clean code standards, modularity, fluid UI/UX practices, and automated verification workflows for all code generated or modified by the AI agent.

## Core Directives

### 1. Zero Comments Policy

- **Do NOT write any comments** inside the code (no inline comments `//`, no block comments `/* */`, no docstrings, and no TODOs).
- The code must be 100% self-documenting through clear structure, clean logic, and expressive naming.

### 2. Single Responsibility Principle (SOLID - 'S')

- Every function, method, and class must have **one, and only one, responsibility**.
- Keep functions small, focused, and atomic. If a function performs more than one distinct action, split it into smaller, well-named helper functions.
- Avoid side effects and deeply nested logic.

### 3. Strict Modularity & File Separation

- **Separate classes and standalone functions into different files.** Do not group multiple classes or unrelated functions into a single monolithic file.
- Organize files logically according to the project's existing directory structure and architectural patterns (e.g., components, services, controllers, utils, models).
- Ensure proper imports and exports between modules without creating circular dependencies.
- Follow the rules of organization in this project:
  - components: here put the components in organized form of the project
  - pages: put here in organized form the pages of the project
  - utils:
    - funcs: put here util function in structured form based in folders
    - objects: put objects to save in the project

### 4. Meaningful Naming Conventions

- Always follow language-specific naming conventions and clean code best practices (e.g., `camelCase`, `PascalCase`, `snake_case` depending on the stack).

- **Functions and methods:** Use clear, descriptive verb-noun phrases that explicitly state what the function does (e.g., `calculateTotalPrice`, `fetchUserProfile`).
- **Classes and interfaces:** Use clear, descriptive nouns representing the entity or responsibility (e.g., `UserAuthenticator`, `InvoiceGenerator`).
- Avoid abbreviations, single-letter variables (except standard loop counters if strictly necessary), and generic names like `data`, `info`, `handle`, or `process`.

### 5. Fluid Animations & Responsive Design (UI/UX)

- **Fluid Motion:** Use `motion` (Framer Motion / Motion library) to create smooth, natural, and purposeful animations for page transitions, component mounts/unmounts (`AnimatePresence`), micro-interactions, and layout shifts.
- **Performance-First Animations:** Prioritize GPU-accelerated properties (`transform`, `opacity`) to ensure 60fps fluidity without layout thrashing.
- **Mobile-First & Full Responsiveness:** Every interface must be strictly responsive and adapt seamlessly to smaller viewports (mobile phones, tablets, and split-screen windows).
- **Adaptive Layouts:** Use flexible grids, fluid typography, relative units (`rem`, `%`, `vw`/`vh`), and proper breakpoints. Ensure zero horizontal overflow and maintain touch-friendly target sizes on smaller screens.

### 6. Mandatory Post-Generation Build, Lint, and Verification

After completing any code generation or modification, you **MUST** execute the following verification pipeline before concluding your task:

1. **Run the Linter:** Execute the project's linter (e.g., `npm run lint`, `eslint`, `flake8`, `golangci-lint`) to ensure full compliance with formatting and style rules.
2. **Build the Project:** Run the project's build command (e.g., `npm run build`, `cargo build`, `mvn compile`) to verify compilation and type safety.

3. **Error Resolution Loop:**
   - If any compilation errors, type mismatches, or linter warnings/errors occur, **fix them immediately**.
   - **Re-run** both the linter and the build command until the project compiles cleanly with zero errors.
   - Run existing automated tests if applicable to ensure no regressions were introduced.
