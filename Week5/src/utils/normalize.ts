import { WeatherError } from "../types/weather";

const MAX_QUERY_LENGTH = 80;
const MIN_QUERY_LENGTH = 2;
/** Letters, marks, spaces, comma, period, apostrophe, hyphen */
const VALID_QUERY_PATTERN = /^[\p{L}\p{M}\s,.'-]+$/u;

export interface NormalizeResult {
  value: string;
  error?: WeatherError;
}

/**
 * Normalize and validate a city search string before it hits the API.
 * Trims, collapses whitespace, unifies separators, and rejects bad input early.
 */
export function normalizeCityQuery(raw: string): NormalizeResult {
  let value = raw.normalize("NFKC").trim();

  if (!value) {
    return {
      value: "",
      error: new WeatherError("INVALID_INPUT", "Please enter a city name."),
    };
  }

  value = value.replace(/\s+/g, " ");
  value = value.replace(/\s*[,;|/]\s*/g, ",");
  value = value.replace(/,{2,}/g, ",");
  value = value.replace(/^,+|,+$/g, "");

  if (!value) {
    return {
      value: "",
      error: new WeatherError("INVALID_INPUT", "Please enter a city name."),
    };
  }

  if (value.length < MIN_QUERY_LENGTH) {
    return {
      value,
      error: new WeatherError(
        "INVALID_INPUT",
        `Enter at least ${MIN_QUERY_LENGTH} characters.`
      ),
    };
  }

  if (value.length > MAX_QUERY_LENGTH) {
    return {
      value,
      error: new WeatherError(
        "INVALID_INPUT",
        `City name must be ${MAX_QUERY_LENGTH} characters or fewer.`
      ),
    };
  }

  if (!VALID_QUERY_PATTERN.test(value)) {
    return {
      value,
      error: new WeatherError(
        "INVALID_INPUT",
        "Use only letters, spaces, commas, hyphens, and apostrophes."
      ),
    };
  }

  return { value };
}
