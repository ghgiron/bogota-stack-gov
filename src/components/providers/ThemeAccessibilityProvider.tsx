"use client";

import type React from "react";
import { createContext, useCallback, useContext, useEffect, useState } from "react";

export type ThemeMode = "light" | "dark" | "high-contrast";
export type FontScale = 90 | 100 | 115 | 130;

export interface AccessibilitySettings {
  theme: ThemeMode;
  fontScale: FontScale;
  focusLinks: boolean;
  readingSpacing: boolean;
  reduceMotion: boolean;
}

export const A11Y_STORAGE_KEY = "bogota-stack-a11y-v1";

export const DEFAULT_ACCESSIBILITY_SETTINGS: AccessibilitySettings = {
  theme: "light",
  fontScale: 100,
  focusLinks: false,
  readingSpacing: false,
  reduceMotion: false,
};

const VALID_THEMES: ReadonlySet<string> = new Set(["light", "dark", "high-contrast"]);
const VALID_SCALES: ReadonlySet<number> = new Set([90, 100, 115, 130]);

export function parseStoredSettings(raw: string | null): AccessibilitySettings {
  if (!raw) return DEFAULT_ACCESSIBILITY_SETTINGS;
  try {
    const parsed = JSON.parse(raw) as Partial<AccessibilitySettings>;
    return {
      theme: parsed.theme && VALID_THEMES.has(parsed.theme) ? parsed.theme : "light",
      fontScale:
        typeof parsed.fontScale === "number" && VALID_SCALES.has(parsed.fontScale)
          ? (parsed.fontScale as FontScale)
          : 100,
      focusLinks: Boolean(parsed.focusLinks),
      readingSpacing: Boolean(parsed.readingSpacing),
      reduceMotion: Boolean(parsed.reduceMotion),
    };
  } catch {
    return DEFAULT_ACCESSIBILITY_SETTINGS;
  }
}

export function applySettingsToDocument(settings: AccessibilitySettings): void {
  if (typeof document === "undefined") return;
  const root = document.documentElement;

  root.classList.toggle("dark", settings.theme === "dark");
  root.classList.toggle("high-contrast", settings.theme === "high-contrast");
  root.classList.toggle("a11y-focus-links", settings.focusLinks);
  root.classList.toggle("a11y-reading-spacing", settings.readingSpacing);
  root.classList.toggle("a11y-reduce-motion", settings.reduceMotion);
  root.dataset.theme = settings.theme;
  root.style.fontSize = settings.fontScale === 100 ? "" : `${settings.fontScale}%`;

  let colorSchemeMeta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
  if (!colorSchemeMeta) {
    colorSchemeMeta = document.createElement("meta");
    colorSchemeMeta.name = "color-scheme";
    document.head.appendChild(colorSchemeMeta);
  }
  colorSchemeMeta.content = settings.theme === "light" ? "light" : "dark";
}

interface ThemeAccessibilityContextValue {
  settings: AccessibilitySettings;
  mounted: boolean;
  setTheme: (theme: ThemeMode) => void;
  toggleLightDark: () => void;
  setFontScale: (fontScale: FontScale) => void;
  toggleFocusLinks: () => void;
  toggleReadingSpacing: () => void;
  toggleReduceMotion: () => void;
  resetSettings: () => void;
}

const ThemeAccessibilityContext = createContext<ThemeAccessibilityContextValue | undefined>(
  undefined,
);

export const ThemeAccessibilityProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [settings, setSettings] = useState<AccessibilitySettings>(DEFAULT_ACCESSIBILITY_SETTINGS);
  const [mounted, setMounted] = useState(false);
  const [announcement, setAnnouncement] = useState("");

  useEffect(() => {
    let initial = DEFAULT_ACCESSIBILITY_SETTINGS;
    try {
      initial = parseStoredSettings(window.localStorage.getItem(A11Y_STORAGE_KEY));
    } catch {
      initial = DEFAULT_ACCESSIBILITY_SETTINGS;
    }
    setSettings(initial);
    applySettingsToDocument(initial);
    setMounted(true);

    const handleStorage = (event: StorageEvent) => {
      if (event.key !== A11Y_STORAGE_KEY) return;
      const synced = parseStoredSettings(event.newValue);
      setSettings(synced);
      applySettingsToDocument(synced);
    };

    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  const persistAndApply = useCallback((next: AccessibilitySettings, message: string) => {
    setSettings(next);
    applySettingsToDocument(next);
    setAnnouncement(message);
    try {
      window.localStorage.setItem(A11Y_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Si el almacenamiento local está bloqueado, se mantiene el cambio en la sesión actual
    }
  }, []);

  const setTheme = useCallback(
    (theme: ThemeMode) => {
      const labels: Record<ThemeMode, string> = {
        light: "Tema cambiado a modo claro",
        dark: "Tema cambiado a modo oscuro",
        "high-contrast": "Tema cambiado a modo de alto contraste",
      };
      persistAndApply({ ...settings, theme }, labels[theme]);
    },
    [persistAndApply, settings],
  );

  const toggleLightDark = useCallback(() => {
    const nextTheme: ThemeMode = settings.theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
  }, [setTheme, settings.theme]);

  const setFontScale = useCallback(
    (fontScale: FontScale) => {
      persistAndApply({ ...settings, fontScale }, `Tamaño de texto ajustado al ${fontScale}%`);
    },
    [persistAndApply, settings],
  );

  const toggleFocusLinks = useCallback(() => {
    const nextVal = !settings.focusLinks;
    persistAndApply(
      { ...settings, focusLinks: nextVal },
      nextVal
        ? "Resaltado de foco y enlaces activado"
        : "Resaltado de foco y enlaces desactivado",
    );
  }, [persistAndApply, settings]);

  const toggleReadingSpacing = useCallback(() => {
    const nextVal = !settings.readingSpacing;
    persistAndApply(
      { ...settings, readingSpacing: nextVal },
      nextVal ? "Espaciado de lectura activado" : "Espaciado de lectura desactivado",
    );
  }, [persistAndApply, settings]);

  const toggleReduceMotion = useCallback(() => {
    const nextVal = !settings.reduceMotion;
    persistAndApply(
      { ...settings, reduceMotion: nextVal },
      nextVal ? "Reducción de movimiento activada" : "Reducción de movimiento desactivada",
    );
  }, [persistAndApply, settings]);

  const resetSettings = useCallback(() => {
    setSettings(DEFAULT_ACCESSIBILITY_SETTINGS);
    applySettingsToDocument(DEFAULT_ACCESSIBILITY_SETTINGS);
    setAnnouncement("Valores de accesibilidad y tema restablecidos por defecto");
    try {
      window.localStorage.removeItem(A11Y_STORAGE_KEY);
    } catch {
      // Ignorar si localStorage no está disponible
    }
  }, []);

  return (
    <ThemeAccessibilityContext.Provider
      value={{
        settings,
        mounted,
        setTheme,
        toggleLightDark,
        setFontScale,
        toggleFocusLinks,
        toggleReadingSpacing,
        toggleReduceMotion,
        resetSettings,
      }}
    >
      {children}
      <div role="status" aria-live="polite" aria-atomic="true" className="sr-only">
        {announcement}
      </div>
    </ThemeAccessibilityContext.Provider>
  );
};

export function useThemeAccessibility(): ThemeAccessibilityContextValue {
  const ctx = useContext(ThemeAccessibilityContext);
  if (!ctx) {
    throw new Error("useThemeAccessibility debe usarse dentro de ThemeAccessibilityProvider");
  }
  return ctx;
}
