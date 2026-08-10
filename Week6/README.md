# Week 6 — Movie Search App

## Overview

This folder contains a TMDB-backed movie search app built with Vite. Users can search movies, browse paginated results, and view consistent poster cards in a responsive grid.

## Features

- Search movies using The Movie Database (TMDB) API
- Responsive grid layout for movie cards
- Poster image fallback when posters are unavailable
- Recent search history
- Scroll-to-top button
- Light-themed UI with clean card styling

## Project Structure

- `index.html` — App entry point
- `src/` — Source files
  - `api.js` — TMDB search request logic
  - `main.js` — App state and event wiring
  - `ui.js` — Render logic for the UI
  - `styles.css` — Light theme and card styling
  - `pagination.js` — Pagination control renderer
  - `storage.js` — Local storage helpers
  - `debounce.js` — Debounced search input helper
- `package.json` — Vite project configuration
- `vite.config.js` — Vite build setup

## Setup

1. Open a terminal in `Week6/`
2. Install dependencies:

```bash
npm install
```

## Run locally

```bash
npm run dev
```

Then open the local development URL shown in the terminal.

## Build

```bash
npm run build
```

## Notes

- The app uses a TMDB API key inside `src/api.js`.
- If you want to customize the API key, replace the `TMDB_API_KEY` value in `src/api.js`.
- The search UI will show results in a grid and keep cards uniform in size even when descriptions vary.
