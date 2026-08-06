import { AppState, WeatherData, WeatherErrorCode } from "../types/weather";

const ICON_BASE = "https://openweathermap.org/img/wn";

const ERROR_HINTS: Partial<Record<WeatherErrorCode, string>> = {
  CITY_NOT_FOUND: 'Try "City,CountryCode" — e.g. London,GB or Paris,FR.',
  NETWORK: "Check your Wi‑Fi or mobile data, then retry.",
  TIMEOUT: "The service may be slow — wait a few seconds and retry.",
  RATE_LIMITED: "Free-tier limits apply. Wait a minute before searching again.",
  UNAUTHORIZED: "Restart the dev server after updating your .env file.",
  MISSING_API_KEY: "Copy .env.example to .env and add your OpenWeatherMap key.",
};

export function renderApp(root: HTMLElement, state: AppState): void {
  root.innerHTML = "";

  const shell = document.createElement("div");
  shell.className = "app";

  shell.appendChild(renderHeader());
  shell.appendChild(renderSearch(state));
  shell.appendChild(renderContent(state));

  root.appendChild(shell);
}

function renderHeader(): HTMLElement {
  const header = document.createElement("header");
  header.className = "header";
  header.innerHTML = `
    <p class="eyebrow">Async JS / TS demo</p>
    <h1>Weather</h1>
    <p class="subtitle">Fetch API · Promises · async/await · error handling</p>
  `;
  return header;
}

function renderSearch(state: AppState): HTMLElement {
  const wrapper = document.createElement("div");
  wrapper.className = "search-wrapper";

  const form = document.createElement("form");
  form.className = "search-form";
  form.setAttribute("aria-label", "Search weather by city");
  form.noValidate = true;

  const label = document.createElement("label");
  label.className = "search-label";
  label.htmlFor = "city-input";
  label.textContent = "City";

  const input = document.createElement("input");
  input.id = "city-input";
  input.type = "search";
  input.name = "city";
  input.className = "search-input";
  input.placeholder = "e.g. Tokyo, London,GB";
  input.autocomplete = "address-level2";
  input.enterKeyHint = "search";
  input.inputMode = "text";
  input.maxLength = 80;
  input.required = true;
  input.value = state.query;
  input.disabled = state.status === "loading";

  if (state.fieldError) {
    input.setAttribute("aria-invalid", "true");
    input.setAttribute("aria-describedby", "city-error");
  }

  const button = document.createElement("button");
  button.type = "submit";
  button.className = "search-button";
  button.disabled = state.status === "loading";
  button.textContent = state.status === "loading" ? "Searching…" : "Get weather";

  form.append(label, input, button);
  wrapper.appendChild(form);

  if (state.fieldError) {
    const fieldError = document.createElement("p");
    fieldError.id = "city-error";
    fieldError.className = "field-error";
    fieldError.setAttribute("role", "alert");
    fieldError.textContent = state.fieldError;
    wrapper.appendChild(fieldError);
  }

  return wrapper;
}

function renderContent(state: AppState): HTMLElement {
  const main = document.createElement("main");
  main.className = "content";
  main.setAttribute("aria-live", "polite");

  switch (state.status) {
    case "idle":
      main.appendChild(renderIdle());
      break;
    case "loading":
      main.appendChild(renderLoading(state.query));
      break;
    case "success":
      main.appendChild(renderWeather(state.data));
      break;
    case "error":
      main.appendChild(renderError(state));
      break;
  }

  return main;
}

function renderIdle(): HTMLElement {
  const panel = document.createElement("section");
  panel.className = "panel panel--idle";
  panel.innerHTML = `
    <div class="idle-icon" aria-hidden="true">☁️</div>
    <p>Enter a city to fetch live weather data.</p>
    <p class="hint">Input is normalized before the request — extra spaces and mixed separators are cleaned up.</p>
  `;
  return panel;
}

function renderLoading(query: string): HTMLElement {
  const panel = document.createElement("section");
  panel.className = "panel panel--loading";
  panel.innerHTML = `
    <div class="spinner" role="status" aria-label="Loading weather data"></div>
    <p>Fetching weather for <strong>${escapeHtml(query)}</strong>…</p>
    <p class="hint">await geocodeCity() → await fetchCurrentWeather()</p>
  `;
  return panel;
}

function renderWeather(data: WeatherData): HTMLElement {
  const panel = document.createElement("article");
  panel.className = "panel panel--success";

  const iconUrl = `${ICON_BASE}/${data.icon}@4x.png`;
  const time = data.fetchedAt.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  panel.innerHTML = `
    <div class="weather-header">
      <div class="weather-meta">
        <h2>${escapeHtml(data.location.name)}<span class="country">, ${escapeHtml(data.location.country)}</span></h2>
        <p class="description">${escapeHtml(capitalize(data.description))}</p>
      </div>
      <img
        src="${iconUrl}"
        alt="${escapeHtml(capitalize(data.description))}"
        width="120"
        height="120"
        class="weather-icon"
        loading="lazy"
        decoding="async"
      />
    </div>
    <p class="temperature" aria-label="${Math.round(data.tempC)} degrees Celsius">
      ${Math.round(data.tempC)}<span aria-hidden="true">°C</span>
    </p>
    <dl class="stats">
      <div><dt>Feels like</dt><dd>${Math.round(data.feelsLikeC)}°C</dd></div>
      <div><dt>Humidity</dt><dd>${data.humidity}%</dd></div>
      <div><dt>Wind</dt><dd>${data.windSpeedMs.toFixed(1)} m/s</dd></div>
      <div><dt>Updated</dt><dd>${time}</dd></div>
    </dl>
  `;
  return panel;
}

function renderError(state: Extract<AppState, { status: "error" }>): HTMLElement {
  const panel = document.createElement("section");
  panel.className = "panel panel--error";
  panel.setAttribute("role", "alert");

  const hint = ERROR_HINTS[state.code];
  const hintHtml = hint
    ? `<p class="hint error-hint">${escapeHtml(hint)}</p>`
    : "";

  panel.innerHTML = `
    <div class="error-icon" aria-hidden="true">⚠️</div>
    <h2>Something went wrong</h2>
    <p class="error-message">${escapeHtml(state.message)}</p>
    ${hintHtml}
    <p class="error-code">Error code: <code>${escapeHtml(state.code)}</code></p>
    <button type="button" class="retry-button" data-retry>Try again</button>
  `;

  const retry = panel.querySelector<HTMLButtonElement>("[data-retry]");
  retry?.addEventListener("click", () => {
    const form = panel.closest(".app")?.querySelector<HTMLFormElement>(".search-form");
    form?.requestSubmit();
  });

  return panel;
}

function capitalize(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function escapeHtml(text: string): string {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

export function bindSearchForm(
  root: HTMLElement,
  onSubmit: (city: string) => void,
  onInput: (city: string) => void
): void {
  const form = root.querySelector<HTMLFormElement>(".search-form");
  const input = root.querySelector<HTMLInputElement>("#city-input");
  if (!form || !input) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    onSubmit(input.value);
  });

  input.addEventListener("input", () => {
    // Clear inline field error without re-rendering the whole app.
    // Re-rendering would replace the <input> element and move the cursor.
    if (input.getAttribute("aria-invalid") === "true") {
      input.setAttribute("aria-invalid", "false");
      input.removeAttribute("aria-describedby");

      const fieldError = root.querySelector<HTMLElement>("#city-error");
      fieldError?.remove();
    }

    onInput(input.value);
  });
}
