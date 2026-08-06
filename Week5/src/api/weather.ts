import { normalizeCityQuery } from "../utils/normalize";
import {
  OpenWeatherCurrentResponse,
  OpenWeatherGeoResponse,
  WeatherData,
  WeatherError,
} from "../types/weather";

const BASE_URL = "https://api.openweathermap.org";
const REQUEST_TIMEOUT_MS = 12_000;
const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY as string | undefined;

export interface WeatherRequestOptions {
  signal?: AbortSignal;
}

function getApiKey(): string {
  if (!API_KEY || API_KEY === "your_api_key_here") {
    throw new WeatherError(
      "MISSING_API_KEY",
      "Add your OpenWeatherMap API key to a .env file (see .env.example)."
    );
  }
  return API_KEY;
}

function isAbortError(error: unknown): boolean {
  return error instanceof DOMException && error.name === "AbortError";
}

async function parseErrorMessage(response: Response): Promise<string | undefined> {
  try {
    const body = (await response.json()) as { message?: string };
    return typeof body.message === "string" ? body.message : undefined;
  } catch {
    return undefined;
  }
}

/**
 * Low-level fetch wrapper with timeout, abort support, and typed errors.
 */
async function fetchJson<T>(
  url: string,
  options?: WeatherRequestOptions
): Promise<T> {
  const controller = new AbortController();
  const timeoutId = window.setTimeout(
    () => controller.abort(),
    REQUEST_TIMEOUT_MS
  );

  const onAbort = (): void => controller.abort();
  options?.signal?.addEventListener("abort", onAbort);

  let response: Response;

  try {
    response = await fetch(url, { signal: controller.signal });
  } catch (error) {
    if (isAbortError(error)) {
      if (options?.signal?.aborted) {
        throw new WeatherError("ABORTED", "Request was cancelled.");
      }
      throw new WeatherError(
        "TIMEOUT",
        "The request took too long. Check your connection and try again."
      );
    }
    throw new WeatherError(
      "NETWORK",
      "Could not reach the weather service. Check your internet connection."
    );
  } finally {
    window.clearTimeout(timeoutId);
    options?.signal?.removeEventListener("abort", onAbort);
  }

  if (!response.ok) {
    const apiMessage = await parseErrorMessage(response);

    if (response.status === 401) {
      throw new WeatherError(
        "UNAUTHORIZED",
        apiMessage ??
          "Invalid API key. Double-check VITE_OPENWEATHER_API_KEY in .env.",
        401
      );
    }
    if (response.status === 404) {
      throw new WeatherError(
        "CITY_NOT_FOUND",
        "City not found. Try a different spelling or add the country code (e.g. London,GB).",
        404
      );
    }
    if (response.status === 429) {
      throw new WeatherError(
        "RATE_LIMITED",
        apiMessage ?? "Too many requests. Please wait a moment and try again.",
        429
      );
    }
    throw new WeatherError(
      "HTTP",
      apiMessage ??
        `Weather service returned ${response.status} ${response.statusText}.`,
      response.status
    );
  }

  try {
    return (await response.json()) as T;
  } catch {
    throw new WeatherError(
      "PARSE_ERROR",
      "Received an invalid response from the weather service."
    );
  }
}

function assertGeoResult(
  result: unknown
): asserts result is OpenWeatherGeoResponse {
  if (
    typeof result !== "object" ||
    result === null ||
    typeof (result as OpenWeatherGeoResponse).name !== "string" ||
    typeof (result as OpenWeatherGeoResponse).country !== "string" ||
    typeof (result as OpenWeatherGeoResponse).lat !== "number" ||
    typeof (result as OpenWeatherGeoResponse).lon !== "number"
  ) {
    throw new WeatherError(
      "PARSE_ERROR",
      "Geocoding response was missing expected location data."
    );
  }
}

function assertCurrentWeather(
  data: unknown
): asserts data is OpenWeatherCurrentResponse {
  const payload = data as OpenWeatherCurrentResponse;
  if (
    typeof data !== "object" ||
    data === null ||
    typeof payload.main?.temp !== "number" ||
    typeof payload.main?.feels_like !== "number" ||
    typeof payload.main?.humidity !== "number" ||
    !Array.isArray(payload.weather) ||
    payload.weather.length === 0
  ) {
    throw new WeatherError(
      "PARSE_ERROR",
      "Weather response was missing expected forecast data."
    );
  }
}

async function geocodeCity(
  query: string,
  options?: WeatherRequestOptions
): Promise<OpenWeatherGeoResponse> {
  const key = getApiKey();
  const params = new URLSearchParams({
    q: query,
    limit: "1",
    appid: key,
  });

  const results = await fetchJson<OpenWeatherGeoResponse[]>(
    `${BASE_URL}/geo/1.0/direct?${params}`,
    options
  );

  if (!Array.isArray(results) || results.length === 0) {
    throw new WeatherError(
      "CITY_NOT_FOUND",
      `No results for "${query}". Try another city or use "City,CountryCode".`
    );
  }

  const geo = results[0];
  assertGeoResult(geo);
  return geo;
}

async function fetchCurrentWeather(
  lat: number,
  lon: number,
  options?: WeatherRequestOptions
): Promise<OpenWeatherCurrentResponse> {
  const key = getApiKey();
  const params = new URLSearchParams({
    lat: String(lat),
    lon: String(lon),
    units: "metric",
    appid: key,
  });

  const current = await fetchJson<OpenWeatherCurrentResponse>(
    `${BASE_URL}/data/2.5/weather?${params}`,
    options
  );
  assertCurrentWeather(current);
  return current;
}

function mapWeatherData(
  geo: OpenWeatherGeoResponse,
  current: OpenWeatherCurrentResponse
): WeatherData {
  return {
    location: {
      name: geo.name,
      country: geo.country,
      lat: geo.lat,
      lon: geo.lon,
    },
    tempC: current.main.temp,
    feelsLikeC: current.main.feels_like,
    humidity: current.main.humidity,
    windSpeedMs: current.wind?.speed ?? 0,
    description: current.weather[0]?.description ?? "Unknown",
    icon: current.weather[0]?.icon ?? "01d",
    fetchedAt: new Date(),
  };
}

export async function getWeatherByCity(
  query: string,
  options?: WeatherRequestOptions
): Promise<WeatherData> {
  const { value, error } = normalizeCityQuery(query);
  if (error) throw error;

  const geo = await geocodeCity(value, options);
  const current = await fetchCurrentWeather(geo.lat, geo.lon, options);

  return mapWeatherData(geo, current);
}

export function getWeatherByCityWithPromise(
  query: string,
  options?: WeatherRequestOptions
): Promise<WeatherData> {
  const { value, error } = normalizeCityQuery(query);
  if (error) return Promise.reject(error);

  return geocodeCity(value, options).then((geo) =>
    fetchCurrentWeather(geo.lat, geo.lon, options).then((current) =>
      mapWeatherData(geo, current)
    )
  );
}
