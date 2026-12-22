export type Theme = "dark" | "light";

const storageKey = "portfolio-theme";
export const themeStyleId = "portfolio-color-scheme";
const changeEvent = "portfolio-theme-change";

export const themeStyle = `@media not all {
  :root:root {
    color-scheme: light;
    --bg: #ffffff;
    --surface: #f5f5f5;
    --raised: #eeeeef;
    --subtle: #fafafa;
    --stroke: #e4e4e7;
    --text: #111111;
    --muted: #52525b;
    --accent: #2563eb;
    --accent-hover: #1d4ed8;
    --accent-text: #1d4ed8;
    --on-accent: #ffffff;
    --theme-moon: hidden;
    --theme-sun: visible;
  }
}`;

// Enable the light palette before first paint without changing React's HTML.
export const themeBootstrap = `try {
  if (localStorage.getItem("${storageKey}") === "light") {
    document.getElementById("${themeStyleId}").sheet.cssRules[0].media.mediaText = "all";
  }
} catch {}`;

function themeRule() {
  const element = document.getElementById(themeStyleId) as HTMLStyleElement | null;
  return element?.sheet?.cssRules[0] as CSSMediaRule | undefined;
}

export function getTheme(): Theme {
  return themeRule()?.media.mediaText === "all" ? "light" : "dark";
}

export function getServerTheme(): Theme {
  return "dark";
}

export function setTheme(theme: Theme) {
  const rule = themeRule();
  if (rule) rule.media.mediaText = theme === "light" ? "all" : "not all";
  try {
    localStorage.setItem(storageKey, theme);
  } catch {
    // The theme still works for this visit when storage is unavailable.
  }
  window.dispatchEvent(new Event(changeEvent));
}

export function subscribeToTheme(listener: () => void) {
  window.addEventListener(changeEvent, listener);
  return () => window.removeEventListener(changeEvent, listener);
}
