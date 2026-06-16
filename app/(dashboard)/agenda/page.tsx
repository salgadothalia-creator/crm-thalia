"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Video, Phone, Plus, Calendar } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/Card";
import { Badge } from "@/components/Badge";

export const dynamic = "force-dynamic";

interface Cita {
  id: string;
  clienteId: string;
  cliente: string;
  fecha: string; // YYYY-MM-DD
  hora: string; // HH:MM
  duracion: number; // minutos
  tema: string;
  estado: "CONFIRMADA" | "PENDIENTE" | "CANCELADA";
  liga?: string; // Zoom/Meet
  notas?: string;
}

const mockCitas: Cita[] = [
  {
    id: "C001",
    clienteId: "1",
    cliente: "Juan Pérez",
    fecha: "2026-06-16",
    hora: "10:00",
    duracion: 30,
    tema: "Demo del producto",
    estado: "CONFIRMADA",
    liga: "https://zoom.us/j/123456789",
  },
  {
    id: "C002",
    clienteId: "2",
    cliente: "Ana Rodríguez",
    fecha: "2026-06-16",
    hora: "11:00",
    duracion: 30,
    tema: "Cierre de venta",
    estado: "CONFIRMADA",
    liga: "https://meet.google.com/abc-defg-hij",
  },
  {
    id: "C003",
    clienteId: "3",
    cliente: "Carlos López",
    fecha: "2026-06-17",
    hora: "14:00",
    duracion: 45,
    tema: "Presentación empresa",
    estado: "PENDIENTE",
  },
  {
    id: "C004",
    clienteId: "4",
    cliente: "Laura Martínez",
    fecha: "2026-06-18",
    hora: "15:30",
    duracion: 30,
    tema: "Primera llamada",
    estado: "CONFIRMADA",
    liga: "https://zoom.us/j/987654321",
  },
  {
    id: "C005",
    clienteId: "1",
    cliente: "Juan Pérez",
    fecha: "2026-06-20",
    hora: "10:00",
    duracion: 30,
    tema: "Seguimiento",
    estado: "CONFIRMADA",
  },
  {
    id: "C006",
    clienteId: "5",
    cliente: "Roberto Sánchez",
    fecha: "2026-06-22",
    hora: "13:00",
    duracion: 60,
    tema: "Negociación",
    estado: "PENDIENTE",
  },
];

const getDaysInMonth = (year: number, month: number) => {
  return new Date(year, month + 1, 0).getDate();
};

const getFirstDayOfMonth = (year: number, month: number) => {
  return new Date(year, month, 1).getDay();
};

const getEstadoColor = (estado: string) => {
  switch (estado) {
    case "CONFIRMADA":
      return "bg-green-100 dark:bg-green-900/30 text-green-900 dark:text-green-200";
    case "PENDIENTE":
      return "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-900 dark:text-yellow-200";
    case "CANCELADA":
      return "bg-red-100 dark:bg-red-900/30 text-red-900 dark:text-red-200";
    default:
      return "";
  }
};

export default function AgendaPage() {
  const [citas] = useState(mockCitas);
  const [mes, setMes] = useState(new Date().getMonth());
  const [año, setAño] = useState(new Date().getFullYear());
  const [citaSeleccionada, setCitaSeleccionada] = useState<Cita | null>(null);

  const daysInMonth = getDaysInMonth(año, mes);
  const firstDay = getFirstDayOfMonth(año, mes);
  const monthName = new Date(año, mes).toLocaleDateString("es-MX", {
    month: "long",
    year: "numeric",
  });

  const citasPorDia: Record<string, Cita[]> = {};
  citas.forEach((cita) => {
    const dia = new Date(cita.fecha).getDate().toString();
    const citaMes = new Date(cita.fecha).getMonth();
    const citaAño = new Date(cita.fecha).getFullYear();

    if (citaMes === mes && citaAño === año) {
      if (!citasPorDia[dia]) citasPorDia[dia] = [];
      citasPorDia[dia].push(cita);
    }
  });

  const dias = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const celdasVacias = Array.from({ length: firstDay }, (_, i) => null);

  const citasDelMes = Object.values(citasPorDia).flat();
  const confirmadas = citasDelMes.filter((c) => c.estado === "CONFIRMADA").length;
  const pendientes = citasDelMes.filter((c) => c.estado === "PENDIENTE").length;

  const prevMes = () => {
    if (mes === 0) {
      setMes(11);
      setAño(año - 1);
    } else {
      setMes(mes - 1);
    }
  };

  const nextMes = () => {
    if (mes === 11) {
      setMes(0);
      setAño(año + 1);
    } else {
      setMes(mes + 1);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Agenda
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Citas y calendario de clientes
          </p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors">
          <Plus className="w-4 h-4" />
          Agendar cita
        </button>
      </div>

      {/* Resumen */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs text-gray-600 dark:text-gray-400 uppercase font-semibold">
                  Citas este mes
                </p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white mt-2">
                  {citasDelMes.length}
                </p>
              </div>
              <Calendar className="w-6 h-6 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs text-gray-600 dark:text-gray-400 uppercase font-semibold">
                  Confirmadas
                </p>
                <p className="text-2xl font-bold text-green-600 mt-2">
                  {confirmadas}
                </p>
              </div>
              <Video className="w-6 h-6 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs text-gray-600 dark:text-gray-400 uppercase font-semibold">
                  Por confirmar
                </p>
                <p className="text-2xl font-bold text-yellow-600 mt-2">
                  {pendientes}
                </p>
              </div>
              <Phone className="w-6 h-6 text-yellow-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calendario */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <button
                  onClick={prevMes}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white capitalize">
                  {monthName}
                </h2>
                <button
                  onClick={nextMes}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </CardHeader>
            <CardContent>
              {/* Encabezados de días */}
              <div className="grid grid-cols-7 gap-2 mb-4">
                {["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"].map((d) => (
                  <div
                    key={d}
                    className="text-center text-xs font-semibold text-gray-600 dark:text-gray-400 py-2"
                  >
                    {d}
                  </div>
                ))}
              </div>

              {/* Días */}
              <div className="grid grid-cols-7 gap-2">
                {celdasVacias.map((_, i) => (
                  <div key={`vacio-${i}`} className="aspect-square" />
                ))}
                {dias.map((dia) => {
                  const citasDelDia = citasPorDia[dia.toString()] || [];
                  const tieneConfirmada = citasDelDia.some(
                    (c) => c.estado === "CONFIRMADA"
                  );

                  return (
                    <div
                      key={dia}
                      className={`aspect-square rounded-lg border-2 p-2 cursor-pointer transition-colors ${
                        tieneConfirmada
                          ? "border-green-500 bg-green-50 dark:bg-green-900/20"
                          : citasDelDia.length > 0
                            ? "border-yellow-500 bg-yellow-50 dark:bg-yellow-900/20"
                            : "border-gray-200 dark:border-slate-700 hover:border-gray-300 dark:hover:border-slate-600"
                      }`}
                      onClick={() => {
                        if (citasDelDia.length > 0) {
                          setCitaSeleccionada(citasDelDia[0]);
                        }
                      }}
                    >
                      <p className="text-sm font-semibold text-gray-900 dark:text-white">
                        {dia}
                      </p>
                      {citasDelDia.length > 0 && (
                        <div className="mt-1 space-y-1">
                          {citasDelDia.slice(0, 2).map((cita) => (
                            <div
                              key={cita.id}
                              className={`text-xs px-1 py-0.5 rounded truncate ${
                                cita.estado === "CONFIRMADA"
                                  ? "bg-green-500 text-white"
                                  : "bg-yellow-500 text-white"
                              }`}
                            >
                              {cita.hora}
                            </div>
                          ))}
                          {citasDelDia.length > 2 && (
                            <div className="text-xs text-gray-500 dark:text-gray-400">
                              +{citasDelDia.length - 2}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Detalles de cita seleccionada */}
        <div>
          {citaSeleccionada ? (
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Cita seleccionada</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-xs text-gray-600 dark:text-gray-400 uppercase font-semibold">
                    Cliente
                  </p>
                  <Link
                    href={`/clientes/${citaSeleccionada.clienteId}`}
                    className="text-lg font-semibold text-blue-600 hover:text-blue-700 dark:text-blue-400"
                  >
                    {citaSeleccionada.cliente}
                  </Link>
                </div>

                <div>
                  <p className="text-xs text-gray-600 dark:text-gray-400 uppercase font-semibold">
                    Fecha y hora
                  </p>
                  <p className="text-sm font-medium text-gray-900 dark:text-white">
                    {new Date(citaSeleccionada.fecha).toLocaleDateString("es-MX")} a las{" "}
                    {citaSeleccionada.hora}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Duración: {citaSeleccionada.duracion} min
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-600 dark:text-gray-400 uppercase font-semibold">
                    Tema
                  </p>
                  <p className="text-sm text-gray-900 dark:text-white">
                    {citaSeleccionada.tema}
                  </p>
                </div>

                <div>
                  <Badge
                    variant={
                      citaSeleccionada.estado === "CONFIRMADA"
                        ? "success"
                        : citaSeleccionada.estado === "PENDIENTE"
                          ? "warning"
                          : "error"
                    }
                  >
                    {citaSeleccionada.estado}
                  </Badge>
                </div>

                {citaSeleccionada.liga && (
                  <div>
                    <p className="text-xs text-gray-600 dark:text-gray-400 uppercase font-semibold mb-2">
                      Liga de reunión
                    </p>
                    <a
                      href={citaSeleccionada.liga}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors text-sm"
                    >
                      <Video className="w-4 h-4" />
                      Unirse ahora
                    </a>
                  </div>
                )}

                <div className="space-y-2 pt-4 border-t border-gray-200 dark:border-slate-700">
                  <button className="w-full px-4 py-2 bg-gray-200 dark:bg-slate-700 hover:bg-gray-300 dark:hover:bg-slate-600 text-gray-900 dark:text-white rounded-lg transition-colors text-sm font-medium">
                    Editar
                  </button>
                  <button className="w-full px-4 py-2 bg-red-100 dark:bg-red-900/30 hover:bg-red-200 dark:hover:bg-red-900/50 text-red-600 dark:text-red-400 rounded-lg transition-colors text-sm font-medium">
                    Cancelar cita
                  </button>
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardContent className="py-12 text-center">
                <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 dark:text-gray-400">
                  Haz clic en un día con citas para ver detalles
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      {/* Lista de citas próximas */}
      <Card>
        <CardHeader>
          <CardTitle>Próximas citas</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {citasDelMes.length > 0 ? (
              citasDelMes
                .sort((a, b) => {
                  const dateA = new Date(`${a.fecha}T${a.hora}`);
                  const dateB = new Date(`${b.fecha}T${b.hora}`);
                  return dateA.getTime() - dateB.getTime();
                })
                .slice(0, 5)
                .map((cita) => (
                  <div
                    key={cita.id}
                    className="flex items-start justify-between gap-4 p-3 rounded-lg bg-gray-50 dark:bg-slate-800"
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <Link
                          href={`/clientes/${cita.clienteId}`}
                          className="font-semibold text-gray-900 dark:text-white hover:text-blue-600"
                        >
                          {cita.cliente}
                        </Link>
                        <Badge
                          variant={
                            cita.estado === "CONFIRMADA"
                              ? "success"
                              : "warning"
                          }
                        >
                          {cita.estado === "CONFIRMADA" ? "✓" : "○"}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        📅 {new Date(cita.fecha).toLocaleDateString("es-MX")} a las{" "}
                        {cita.hora}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-500">
                        {cita.tema} • {cita.duracion} min
                      </p>
                    </div>
                    {cita.liga && (
                      <a
                        href={cita.liga}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-shrink-0 p-2 hover:bg-blue-100 dark:hover:bg-blue-900/20 rounded-lg transition-colors"
                        title="Abrir liga"
                      >
                        <Video className="w-5 h-5 text-blue-600" />
                      </a>
                    )}
                  </div>
                ))
            ) : (
              <p className="text-gray-600 dark:text-gray-400 text-center py-8">
                Sin citas este mes
              </p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
