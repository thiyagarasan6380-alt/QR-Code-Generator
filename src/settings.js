import { useCallback, useEffect, useState } from "react";

/*
  Everything shared between Home, Scanner and Settings lives in this one file:
    useSettings()      -> settings + scan history (saved in localStorage)
    useSyncedState()   -> state that follows a default value
    qrColorWarning()   -> warns about QR colors that are hard to scan
    THEME_CSS          -> makes the Light theme work
*/

const SETTINGS_KEY = "qr-studio-settings";
const HISTORY_KEY = "qr-studio-history";
const MAX_HISTORY = 20;

const DEFAULT_SETTINGS = {
  theme: "dark", // "dark" | "light" | "system"

  // QR generator defaults
  qrSize: 256,
  qrForeground: "#000000",
  qrBackground: "#ffffff",
  qrLevel: "M", // "L" | "M" | "Q" | "H"

  // Scanner preferences
  defaultCamera: "environment", // "environment" (rear) | "user" (front)
  autoStopAfterScan: true,
  vibrateOnScan: true,
  saveScanHistory: true,
};

/*
  Light theme: Tailwind v4 builds every color from CSS variables, so
  swapping the zinc scale flips the whole UI without touching any class.
  The sidebar keeps its own dark palette on purpose.
*/
export const THEME_CSS = `
:root.light {
  --color-zinc-950: #f4f4f5;
  --color-zinc-900: #ffffff;
  --color-zinc-800: #e4e4e7;
  --color-zinc-700: #d4d4d8;
  --color-zinc-600: #a1a1aa;
  --color-zinc-500: #71717a;
  --color-zinc-400: #52525b;
  --color-zinc-300: #3f3f46;
  --color-zinc-200: #27272a;
  --color-zinc-100: #18181b;
  --color-zinc-50: #09090b;
  --color-blue-400: #2563eb;
  --color-red-300: #b91c1c;
  --color-red-400: #dc2626;
  --color-green-400: #16a34a;
  --color-amber-400: #d97706;
}
:root.light .qs-sidebar {
  --color-zinc-950: #09090b;
  --color-zinc-900: #18181b;
  --color-zinc-800: #27272a;
  --color-zinc-700: #3f3f46;
  --color-zinc-600: #52525b;
  --color-zinc-500: #71717a;
  --color-zinc-400: #a1a1aa;
  --color-zinc-300: #d4d4d8;
  --color-zinc-200: #e4e4e7;
  --color-zinc-100: #f4f4f5;
  --color-zinc-50: #fafafa;
  --color-blue-400: #60a5fa;
}
`;

/* ---------- localStorage helpers ---------- */

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage full or blocked: the app still works for this session */
  }
}

// Keep only known keys whose value type matches the defaults
function loadSettings() {
  const saved = readStorage(SETTINGS_KEY, {});
  const clean = { ...DEFAULT_SETTINGS };
  for (const key of Object.keys(DEFAULT_SETTINGS)) {
    if (typeof saved?.[key] === typeof DEFAULT_SETTINGS[key]) {
      clean[key] = saved[key];
    }
  }
  return clean;
}

function loadHistory() {
  const saved = readStorage(HISTORY_KEY, []);
  return Array.isArray(saved) ? saved.slice(0, MAX_HISTORY) : [];
}

// Light theme needs Tailwind v4 color variables, so check they exist
function detectLightSupport() {
  if (typeof document === "undefined") return true;
  const value = getComputedStyle(document.documentElement).getPropertyValue(
    "--color-zinc-950",
  );
  return value.trim().length > 0;
}

/* ---------- Hooks ---------- */

export function useSettings() {
  const [settings, setSettings] = useState(loadSettings);
  const [history, setHistory] = useState(loadHistory);
  const [lightSupported] = useState(detectLightSupport);

  // Save on every change
  useEffect(() => {
    writeStorage(SETTINGS_KEY, settings);
  }, [settings]);

  useEffect(() => {
    writeStorage(HISTORY_KEY, history);
  }, [history]);

  // Apply the theme (and follow the device when set to "system")
  useEffect(() => {
    const root = document.documentElement;
    const media = window.matchMedia("(prefers-color-scheme: light)");

    const apply = () => {
      const light =
        settings.theme === "light" ||
        (settings.theme === "system" && media.matches);
      root.classList.toggle("light", light);
      root.style.colorScheme = light ? "light" : "dark";
    };

    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, [settings.theme]);

  const updateSetting = useCallback((key, value) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
  }, []);

  const resetSettings = useCallback(() => setSettings(DEFAULT_SETTINGS), []);

  const addScan = useCallback((text) => {
    setHistory((prev) => {
      if (prev[0]?.text === text) return prev; // skip back-to-back duplicates
      const entry = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        text,
        time: Date.now(),
      };
      return [entry, ...prev].slice(0, MAX_HISTORY);
    });
  }, []);

  const removeScan = useCallback((id) => {
    setHistory((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const clearHistory = useCallback(() => setHistory([]), []);

  return {
    settings,
    updateSetting,
    resetSettings,
    history,
    addScan,
    removeScan,
    clearHistory,
    lightSupported,
  };
}

/*
  State that starts from a default value and follows it whenever it changes.
  It adjusts during render (the pattern recommended by the React docs),
  so no effect is needed.
*/
export function useSyncedState(defaultValue) {
  const [value, setValue] = useState(defaultValue);
  const [lastDefault, setLastDefault] = useState(defaultValue);

  if (lastDefault !== defaultValue) {
    setLastDefault(defaultValue);
    setValue(defaultValue);
  }

  return [value, setValue];
}

/* ---------- QR color check ---------- */

function luminance(hex) {
  let c = hex.replace("#", "");
  if (c.length === 3) {
    c = c
      .split("")
      .map((x) => x + x)
      .join("");
  }
  const n = parseInt(c, 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

// Returns a warning message, or an empty string when the colors are fine
export function qrColorWarning(foreground, background) {
  const fg = luminance(foreground);
  const bg = luminance(background);

  if (fg > bg) {
    return "Light-on-dark (inverted) QR codes fail on many scanners. Use a dark foreground on a light background.";
  }
  if ((bg + 0.05) / (fg + 0.05) < 3) {
    return "Low contrast. This QR code may be hard to scan.";
  }
  return "";
}