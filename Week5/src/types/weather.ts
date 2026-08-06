export type WeatherErrorCode =
  | "MISSING_API_KEY"
  | "INVALID_INPUT"
  | "CITY_NOT_FOUND"
  | "UNAUTHORIZED"
  | "RATE_LIMITED"
  | "NETWORK"
  | "TIMEOUT"
  | "ABORTED"
  | "PARSE_ERROR"
  | "HTTP"
  | "UNKNOWN";

export class WeatherError extends Error {
  readonly code: WeatherErrorCode;
  readonly status?: number;

  constructor(code: WeatherErrorCode, message: string, status?: number) {
    super(message);
    this.name = "WeatherError";
    this.code = code;
    this.status = status;
  }
}

export interface GeoLocation {
  name: string;
  country: string;
  lat: number;
  lon: number;
}

export interface WeatherData {
  location: GeoLocation;
  tempC: number;
  feelsLikeC: number;
  humidity: number;
  windSpeedMs: number;
  description: string;
  icon: string;
  fetchedAt: Date;
}

export type AppState = {
  query: string;
  fieldError?: string;
} & (
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; data: WeatherData }
  | { status: "error"; message: string; code: WeatherErrorCode }
);

export interface OpenWeatherGeoResponse {
  name: string;
  country: string;
  lat: number;
  lon: number;
}

export interface OpenWeatherCurrentResponse {
  main: {
    temp: number;
    feels_like: number;
    humidity: number;
  };
  weather: Array<{
    description: string;
    icon: string;
  }>;
  wind: {
    speed: number;
  };
}
