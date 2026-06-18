"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

type Theme = "light" | "dark" | "auto";

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  isDark: boolean;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

function mapDbThemeToLocal(dbTheme: string | null): Theme {
  if (!dbTheme) return "auto";
  if (dbTheme === "CLARO") return "light";
  if (dbTheme === "OSCURO") return "dark";
  return "auto";
}

function mapLocalThemeToDb(theme: Theme): string {
  if (theme === "light") return "CLARO";
  if (theme === "dark") return "OSCURO";
  return "AUTOMATICO";
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>("auto");
  const [isDark, setIsDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const initTheme = async () => {
      try {
        const res = await fetch("/api/usuario/tema");
        if (res.ok) {
          const { tema } = await res.json();
          const localTheme = mapDbThemeToLocal(tema);
          setTheme(localTheme);
          localStorage.setItem("theme", localTheme);

          const isDarkMode =
            localTheme === "dark" ||
            (localTheme === "auto" &&
              window.matchMedia("(prefers-color-scheme: dark)").matches);

          setIsDark(isDarkMode);
          document.documentElement.classList.toggle("dark", isDarkMode);
        }
      } catch {
        const saved = (localStorage.getItem("theme") as Theme) || "auto";
        setTheme(saved);

        const isDarkMode =
          saved === "dark" ||
          (saved === "auto" &&
            window.matchMedia("(prefers-color-scheme: dark)").matches);

        setIsDark(isDarkMode);
        document.documentElement.classList.toggle("dark", isDarkMode);
      }
    };

    initTheme();
  }, []);

  const updateTheme = async (newTheme: Theme) => {
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);

    const isDarkMode =
      newTheme === "dark" ||
      (newTheme === "auto" &&
        window.matchMedia("(prefers-color-scheme: dark)").matches);

    setIsDark(isDarkMode);
    document.documentElement.classList.toggle("dark", isDarkMode);

    try {
      await fetch("/api/usuario/tema", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tema: mapLocalThemeToDb(newTheme) }),
      });
    } catch (error) {
      console.error("Error saving theme:", error);
    }
  };

  useEffect(() => {
    if (theme !== "auto") return;

    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const handleChange = () => {
      setIsDark(mediaQuery.matches);
      document.documentElement.classList.toggle("dark", mediaQuery.matches);
    };

    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, [theme]);

  if (!mounted) {
    return <>{children}</>;
  }

  return (
    <ThemeContext.Provider value={{ theme, setTheme: updateTheme, isDark }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme debe usarse dentro de ThemeProvider");
  }
  return context;
}
