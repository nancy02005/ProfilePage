import { getWeatherByCity } from "./api/weather";
import { AppState, WeatherError } from "./types/weather";
import { normalizeCityQuery } from "./utils/normalize";
import { bindSearchForm, renderApp } from "./ui/render";
import "./styles/main.css";

const appRoot = document.querySelector<HTMLElement>("#app");
if (!appRoot) {
  throw new Error("Root element #app not found");
}
const root: HTMLElement = appRoot;

let state: AppState = { status: "idle", query: "" };
let activeController: AbortController | null = null;

function setState(next: AppState): void {
  state = next;
  renderApp(root, state);
  bindSearchForm(root, handleSearch, handleInput);
}

function handleInput(raw: string): void {
  // Important: do NOT call setState() on every keystroke.
  // setState() re-renders the whole UI (root.innerHTML = ""), which replaces
  // the <input> element and causes the cursor to jump away after typing.
  state = {
    ...state,
    query: raw,
    fieldError: state.fieldError ? undefined : state.fieldError,
  };
}

async function handleSearch(raw: string): Promise<void> {
  activeController?.abort();
  activeController = new AbortController();

  const { value, error } = normalizeCityQuery(raw);

  if (error) {
    setState({
      status: "idle",
      query: value || raw.trim(),
      fieldError: error.message,
    });
    return;
  }

  setState({ status: "loading", query: value, fieldError: undefined });

  try {
    const data = await getWeatherByCity(value, {
      signal: activeController.signal,
    });
    setState({ status: "success", query: value, data });
  } catch (error) {
    if (error instanceof WeatherError) {
      if (error.code === "ABORTED") return;

      setState({
        status: "error",
        query: value,
        message: error.message,
        code: error.code,
      });
      return;
    }

    setState({
      status: "error",
      query: value,
      message: "An unexpected error occurred. Check the console for details.",
      code: "UNKNOWN",
    });
    console.error(error);
  }
}

setState({ status: "idle", query: "" });
