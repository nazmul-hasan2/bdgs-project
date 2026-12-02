import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";

/**
 * Normalise clean paths into hash routes so that every page keeps its own URL
 * (`/about-us` -> `/#/about-us`) even when the site is served as a single file.
 */
function normaliseRoute() {
  const { pathname, hash } = window.location;
  const clean = pathname.replace(/\/index\.html$/, "").replace(/\/+$/, "");
  if (clean && !hash) {
    window.history.replaceState(null, "", `${pathname}#${clean}`);
  }
}

normaliseRoute();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
