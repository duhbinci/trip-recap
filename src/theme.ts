import {defineTheme} from "@astryxdesign/core/theme";
import {neutralTheme} from "@astryxdesign/theme-neutral/built";

// The solar look of kshitizwagle.com.np: dark, empty space with calm glass surfaces and one softened teal accent
// (Trip Recap is a moon of the Projects planet). Space is always dark, so there is one palette and no light mode.
// The hand-styled pieces read the same values from src/app/globals.css.
const solar = {
  space: "#090b10",
  space2: "#10131a",
  surface: "#15181f",
  surfaceRaised: "#1d2027",
  popover: "#181b22",
  fg: "#f2ede4",
  muted: "#a6a39f",
  disabled: "#6c6a68",
  border: "#2a2c31",
  accent: "#7fd6cc",
  accentInk: "#090b10",
  green: "#7bd389",
  blue: "#7cc4ff",
  pink: "#ff8fab",
  warning: "#ebbd52",
  danger: "#ff7a7a",
} as const;

const pair = (key: keyof typeof solar): [string, string] => [solar[key], solar[key]];

const sans = "ui-sans-serif, system-ui, -apple-system, \"Segoe UI\", sans-serif";

export const tripRecapTheme = defineTheme({
  name: "trip-recap",
  extends: neutralTheme,
  color: {
    accent: pair("accent"),
    neutralStyle: "cool",
    contrast: "standard",
  },
  typography: {
    body: {family: "Space Grotesk", fallbacks: sans},
    heading: {family: "Space Grotesk", fallbacks: sans, weight: "semibold"},
    code: {family: "Space Mono", fallbacks: "SFMono-Regular, Menlo, ui-monospace, monospace"},
  },
  // Pills 8 px, tiles 12 px: the portfolio's soft rectangles.
  radius: {base: 4, multiplier: 1},
  motion: {fast: 160, medium: 380, ratio: 0.75, easing: "cubic-bezier(0.23, 1, 0.32, 1)"},
  tokens: {
    "--color-background-body": pair("space"),
    "--color-background-surface": pair("surface"),
    "--color-background-card": pair("surface"),
    "--color-background-muted": pair("surfaceRaised"),
    "--color-background-popover": pair("popover"),
    "--color-text-primary": pair("fg"),
    "--color-text-secondary": pair("muted"),
    "--color-text-disabled": pair("disabled"),
    "--color-icon-primary": pair("fg"),
    "--color-icon-secondary": pair("muted"),
    "--color-icon-disabled": pair("disabled"),
    "--color-border": pair("border"),
    "--color-on-accent": pair("accentInk"),
    "--color-success": pair("green"),
    "--color-warning": pair("warning"),
    "--color-error": pair("danger"),
    "--color-text-green": pair("green"),
    "--color-text-blue": pair("blue"),
    "--color-text-pink": pair("pink"),
    "--color-text-orange": pair("warning"),
    "--color-text-red": pair("danger"),
  },
});
