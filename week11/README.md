# Week 11: Fieldnotes Blog

A responsive React blog app that demonstrates routing, shared state, and accessible UI patterns in a realistic editorial layout.

## Overview

This project shows how to build a small content-based app using:

- React Router for list/detail navigation
- Context for shared theme state across the app
- accessible form and navigation patterns
- responsive card-based layout for blog content

## Features

- Story listing page with featured article and editorial layout
- Detail page for each article using route parameters
- Not-found route for invalid article URLs
- Category filter chips and text search for stories
- Global light/dark theme toggle with persistence in local storage
- Semantic structure including skip link, landmark regions, labels, and ARIA states
- Related article suggestions on the detail page

## Tech Stack

- React
- Vite
- React Router
- Lucide icons

## Project Structure

- `src/App.jsx` — page layout, routes, filters, and blog UI
- `src/ThemeContext.jsx` — shared theme state and persistence
- `src/posts.js` — sample blog posts and categories
- `src/styles.css` — page styling, theme tokens, and responsive layout
- `src/main.jsx` — app bootstrap and router setup

## Run Locally

```bash
npm install
npm run dev
```

Then open the local Vite URL shown in the terminal, usually:

```text
http://localhost:5173/
```

To build the production version:

```bash
npm run build
```

## Notes

The app is intentionally lightweight and uses sample editorial content to keep the focus on routing and UI behavior rather than backend data integration.
