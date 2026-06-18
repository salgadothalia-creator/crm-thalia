"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  KanbanSquare,
  CalendarDays,
  Wallet,
  ListChecks,
  Trophy,
  XCircle,
  Archive,
  Sparkles,
  Share2,
  Settings,
  HelpCircle,
  LogOut,
} from "lucide-react";
import { signOut as nextAuthSignOut } from "next-auth/react";

const navigation = [
  {
    label: "Principal",
    items: [
      { href: "/dashboard", label: "Tablero", icon: LayoutDashboard },
      { href: "/clientes", label: "Clientes", icon: Users },
      { href: "/embudo", label: "Embudo", icon: KanbanSquare },
      { href: "/seguimiento", label: "Hoy te toca", icon: ListChecks },
    ],
  },
  {
    label: "Gestión",
    items: [
      { href: "/agenda", label: "Agenda", icon: CalendarDays },
      { href: "/pagos", label: "Pagos", icon: Wallet },
    ],
  },
  {
    label: "Historial",
    items: [
      { href: "/completados", label: "Completados", icon: Trophy },
      { href: "/perdidos", label: "Perdidos", icon: XCircle },
      { href: "/archivados", label: "Archivados", icon: Archive },
    ],
  },
  {
    label: "Herramientas",
    items: [
      { href: "/comparte", label: "Comparte y crece", icon: Share2 },
      { href: "/asistente", label: "Asistente IA", icon: Sparkles },
    ],
  },
];

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const pathname = usePathname();

  const isActive = (href: string) => pathname.startsWith(href);

  return (
    <>
      {/* Overlay móvil */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 md:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed left-0 top-0 z-40 h-screen w-64 bg-white dark:bg-slate-900
          border-r border-gray-200 dark:border-slate-700
          overflow-y-auto transition-transform duration-300
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0 md:static md:z-0
        `}
      >
        {/* Logo */}
        <div className="p-6 border-b border-gray-200 dark:border-slate-700">
          <Link href="/dashboard" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-blue-700 flex items-center justify-center text-white font-bold">
              T
            </div>
            <div className="flex-1">
              <h1 className="text-sm font-bold text-gray-900 dark:text-white">
                THALÍA
              </h1>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                CRM
              </p>
            </div>
          </Link>
        </div>

        {/* Navegación */}
        <nav className="p-4 space-y-6">
          {navigation.map((group) => (
            <div key={group.label}>
              <h3 className="px-3 py-2 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                {group.label}
              </h3>
              <div className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const active = isActive(item.href);
                  const tourId =
                    item.label === "Tablero"
                      ? "dashboard"
                      : item.label === "Clientes"
                      ? "clientes"
                      : item.label === "Embudo"
                      ? "embudo"
                      : item.label === "Hoy te toca"
                      ? "seguimiento"
                      : item.label === "Pagos"
                      ? "pagos"
                      : undefined;

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={onClose}
                      data-tour={tourId}
                      className={`
                        flex items-center gap-3 px-3 py-2.5 rounded-lg
                        transition-colors duration-200
                        ${
                          active
                            ? "bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 font-medium"
                            : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-800"
                        }
                      `}
                    >
                      <Icon className="w-5 h-5 flex-shrink-0" />
                      <span className="text-sm">{item.label}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Footer */}
        <div className="absolute bottom-0 left-0 right-0 p-4 space-y-2 border-t border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-900">
          <Link
            href="/configuracion"
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors"
          >
            <Settings className="w-5 h-5" />
            <span className="text-sm">Configuración</span>
          </Link>
          <Link
            href="#"
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors"
          >
            <HelpCircle className="w-5 h-5" />
            <span className="text-sm">Ayuda</span>
          </Link>
          <button
            onClick={() => nextAuthSignOut({ redirect: true, callbackUrl: "/login" })}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors text-sm"
          >
            <LogOut className="w-5 h-5" />
            <span>Cerrar sesión</span>
          </button>
        </div>
      </aside>
    </>
  );
};
