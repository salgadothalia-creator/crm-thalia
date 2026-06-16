"use client";

import React, { useState, useEffect } from "react";
import { Menu, Sun, Moon, Monitor } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";
import { Search } from "./Search";

interface TopBarProps {
  onMenuClick: () => void;
  userName?: string;
  userInitials?: string;
}

export const TopBar: React.FC<TopBarProps> = ({
  onMenuClick,
  userName = "Usuario",
  userInitials = "U",
}) => {
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme, isDark } = useTheme();
  const [showThemeMenu, setShowThemeMenu] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <header className="sticky top-0 z-30 bg-white dark:bg-slate-900 border-b border-gray-200 dark:border-slate-700">
      <div className="flex items-center justify-between px-4 py-3">
        {/* Botón menú móvil + Buscador */}
        <div className="flex items-center gap-4 flex-1">
          <button
            onClick={onMenuClick}
            className="p-2 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-lg transition-colors md:hidden"
          >
            <Menu className="w-5 h-5 text-gray-700 dark:text-gray-300" />
          </button>
          <div className="flex-1 max-w-md">
            <Search />
          </div>
        </div>

        {/* Controles de tema y usuario */}
        <div className="flex items-center gap-2">
          {/* Selector de tema */}
          {mounted && (
          <div className="relative">
            <button
              onClick={() => setShowThemeMenu(!showThemeMenu)}
              className="p-2 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
              title="Cambiar tema"
            >
              {isDark ? (
                <Moon className="w-5 h-5 text-gray-700 dark:text-gray-300" />
              ) : (
                <Sun className="w-5 h-5 text-gray-700 dark:text-gray-300" />
              )}
            </button>

            {/* Dropdown de tema */}
            {mounted && showThemeMenu && (
              <div
                className="absolute right-0 mt-2 w-48 bg-white dark:bg-slate-800 rounded-lg shadow-lg border border-gray-200 dark:border-slate-700 py-1"
                onMouseLeave={() => setShowThemeMenu(false)}
              >
                {[
                  { id: "light", label: "☀️ Claro", icon: Sun },
                  { id: "dark", label: "🌙 Oscuro", icon: Moon },
                  { id: "auto", label: "🖥️ Automático", icon: Monitor },
                ].map((option) => (
                  <button
                    key={option.id}
                    onClick={() => {
                      setTheme(option.id as any);
                      setShowThemeMenu(false);
                    }}
                    className={`w-full text-left px-4 py-2 text-sm transition-colors ${
                      theme === option.id
                        ? "bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 font-medium"
                        : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-700"
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            )}
          </div>
          )}

          {/* Avatar usuario */}
          <div className="flex items-center gap-3 pl-3 border-l border-gray-200 dark:border-slate-700">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-medium text-gray-900 dark:text-white">
                {userName}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Admin
              </p>
            </div>
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white font-semibold text-sm">
              {userInitials}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
