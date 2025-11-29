# Weather App

Small React + TypeScript + Vite app that searches cities (Open-Meteo geocoding) and shows a 7-day forecast (Open-Meteo forecast API).

## Features

- City search with debounced geocoding requests
- Forecast table (daily min/max temperature & precipitation)
- Light / Dark theme toggle
- Unit-tested components (React Testing Library + Jest)

# Setup

1. Install dependencies

   - npm
     npm install
   - yarn
     yarn install

2. Start dev server

   - npm
     npm start
   - yarn
     yarn start

3. Build for production
   - npm
     npm run build
   - yarn
     yarn build

## Tests

Run all tests:

- npm
  npm test
- yarn
  yarn test

## Technical choices

- React + TypeScript: statically typed UI for better DX and fewer runtime errors.
- Vite: fast dev server, quick HMR and lightweight builds.
- CSS strategy: global CSS for base styles + CSS-in-JS (styled) for component-scoped styles to keep components encapsulated.
- API: Open-Meteo geocoding + forecast endpoints — simple, no-auth, predictable JSON shapes.
- Testing: React Testing Library + Jest for behavior-driven tests that focus on user interactions.
- External Library: Combobox from https://headlessui.com/react/combobox used for Search input with dropdown. Its headless, lightweight and customizable.
- State & data fetching: Prefer debounced input to avoid API rate issues.
- With time constraint didnt work on UI design improvements.

---

## Notes on AI usage

- AI tools (GitHub Copilot, chatGPT) have been used to scaffold tests, to get help with the api information, resolve code issues, for auto code suggestion mainly in CSS.
- To generate draft of README.

---

## Scaling & team practices

- Code ownership & reviews

  - Require PR reviews and at least one approving reviewer.
  - Small focused PRs preferred.

- Code Scalability

  - Build independent, reusable modules such as components, hooks, services, and utilities.
  - Consider a monorepo structure when multiple packages or apps are involved—helpful for enforcing consistency, shared patterns, and managing isolated dependencies.
  - Maintain standalone packages for the design system, including icons, theme variables, and UI components.
  - Ensure the design system supports responsiveness and accessibility out-of-the-box.
  - Configure global providers for core app features such as localization/internationalization, theming, authentication, and global state.
  - Implement feature flags to gradually roll out new functionality, allowing safer deployment without impacting the entire user base.

- Branching

  - Feature branches off main; use short-lived branches with sqash merge and rebase/update frequently.
  - Protected main branch with CI checks.

- CI / CD

  - Run lint, type-check, tests, and builds on every PR.
  - Deploy artifacts from main after passing checks.

- Testing

  - Unit tests with 80-90% coverage.
  - e2e tests to avoid regression.

- Documentation

  - Keep README and architecture notes updated.
  - Add Stories in DS for each newly added component with visual testing.
