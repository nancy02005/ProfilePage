# Weather App

A simple weather application built with Vite, TypeScript, and the OpenWeather API. It lets users search for a city and view current weather details, including temperature, feels-like temperature, humidity, wind speed, and a weather icon.

## Features

- Search weather data by city name
- Display current temperature, humidity, wind, and conditions
- Handle loading, success, and error states
- Validate and normalize user input before sending requests
- Use abort logic and timeout handling for smoother async requests

## Tech Stack

- Vite
- TypeScript
- OpenWeather API
- Vanilla CSS

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create a .env file in the project root and add your OpenWeather API key:
   ```env
   VITE_OPENWEATHER_API_KEY=your_api_key_here
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open the local Vite URL shown in the terminal.

## Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build the app for production
- `npm run preview` - Preview the production build locally

## Project Structure

- `src/main.ts` - App entry point and state handling
- `src/api/weather.ts` - Weather API requests and error handling
- `src/ui/render.ts` - UI rendering and search form interactions
- `src/types/weather.ts` - Shared TypeScript types and error models
- `src/utils/normalize.ts` - Input validation and normalization
- `src/styles/main.css` - App styling

## Notes

- The app expects a valid OpenWeather API key to fetch live weather data.
- The search input accepts city names and can also be written as `City,CountryCode` for better results.
