"use client";

import React, { createContext, useCallback, useContext, useEffect, useSyncExternalStore } from "react";

export type DesignTheme = "royal" | "utsav" | "peacock";

export interface DesignThemeOption {
  id: DesignTheme;
  name: string;
  shortLabel: string;
  swatch: string;
  accentSwatch: string;
}

export const DESIGN_THEMES: DesignThemeOption[] = [
  {
    id: "royal",
    name: "Royal Maroon & Gold",
    shortLabel: "Royal",
    swatch: "#7A1C1C",
    accentSwatch: "#D4AF37",
  },
  {
    id: "utsav",
    name: "Marigold Utsav",
    shortLabel: "Utsav",
    swatch: "#B83B0B",
    accentSwatch: "#F39C12",
  },
  {
    id: "peacock",
    name: "Peacock Emerald & Gold",
    shortLabel: "Peacock",
    swatch: "#0F4C3A",
    accentSwatch: "#D4AF37",
  },
];

const STORAGE_KEY = "grih_pravesh_design_theme";
const THEME_EVENT = "grih-pravesh-theme-change";

interface DesignThemeContextValue {
  theme: DesignTheme;
  themeOption: DesignThemeOption;
  setTheme: (next: DesignTheme) => void;
  cycleTheme: () => void;
}

const DesignThemeContext = createContext<DesignThemeContextValue | null>(null);

function isValidTheme(val: string | null): val is DesignTheme {
  return val === "royal" || val === "utsav" || val === "peacock";
}

export function DesignThemeProvider({ children }: { children: React.ReactNode }) {
  const theme = useSyncExternalStore<DesignTheme>(
    (onStoreChange) => {
      window.addEventListener(THEME_EVENT, onStoreChange);
      window.addEventListener("storage", onStoreChange);
      return () => {
        window.removeEventListener(THEME_EVENT, onStoreChange);
        window.removeEventListener("storage", onStoreChange);
      };
    },
    () => {
      try {
        const stored = localStorage.getItem(STORAGE_KEY);
        return isValidTheme(stored) ? stored : "royal";
      } catch {
        return "royal";
      }
    },
    () => "royal"
  );

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const setTheme = useCallback((next: DesignTheme) => {
    try {
      localStorage.setItem(STORAGE_KEY, next);
      window.dispatchEvent(new Event(THEME_EVENT));
    } catch {
      document.documentElement.setAttribute("data-theme", next);
    }
  }, []);

  const cycleTheme = useCallback(() => {
    const idx = DESIGN_THEMES.findIndex((item) => item.id === theme);
    const next = DESIGN_THEMES[(idx + 1) % DESIGN_THEMES.length].id;
    setTheme(next);
  }, [theme, setTheme]);

  const themeOption =
    DESIGN_THEMES.find((item) => item.id === theme) ?? DESIGN_THEMES[0];

  return (
    <DesignThemeContext.Provider
      value={{ theme, themeOption, setTheme, cycleTheme }}
    >
      {children}
    </DesignThemeContext.Provider>
  );
}

export function useDesignTheme(): DesignThemeContextValue {
  const ctx = useContext(DesignThemeContext);
  if (!ctx) {
    return {
      theme: "royal",
      themeOption: DESIGN_THEMES[0],
      setTheme: () => {},
      cycleTheme: () => {},
    };
  }
  return ctx;
}
