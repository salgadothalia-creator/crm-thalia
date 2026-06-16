"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/Card";
import { Badge } from "@/components/Badge";
import { ETAPAS, TEMPERATURAS } from "@/lib/constants";

export const dynamic = "force-dynamic";

interface ClienteEnEmbudo {
  id: string;
  nombre: string;
  etapa: string;
  valor: number;
  temperatura: string;
  proximaAccionFecha?: string;
  diasSinMovimiento?: number;
}

// Mock data - distribuido por etapas
const mockClientes: ClienteEnEmbudo[] = [
  {
    id: "1",
    nombre: "Juan Pérez",
    etapa: "PROPUESTA_ENVIADA",
    valor: 25000,
    temperatura: "CALIENTE",
    proximaAccionFecha: "2026-06-17",
  },
  {
    id: "2",
    nombre: "María García",
    etapa: "CITA_AGENDADA",
    valor: 15000,
    temperatura: "TIBIO",
    proximaAccionFecha: "2026-06-20",
  },
  {
    id: "3",
    nombre: "Carlos López",
    etapa: "NUEVO",
    valor: 0,
    temperatura: "FRIO",
    proximaAccionFecha: "2026-06-18",
  },
  {
    id: "4",
    nombre: "Laura Martínez",
    etapa: "INFO_ENVIADA",
    valor: 8000,
    temperatura: "TIBIO",
    proximaAccionFecha: "2026-06-19",
  },
  {
    id: "5",
    nombre: "Roberto Sánchez",
    etapa: "CONTACTADO",
    valor: 12000,
    temperatura: "CALIENTE",
    proximaAccionFecha: "2026-06-17",
  },
  {
    id: "6",
    nombre: "Ana Rodríguez",
    etapa: "PROPUESTA_ENVIADA",
    valor: 35000,
    temperatura: "CALIENTE",
    proximaAccionFecha: "2026-06-16",
    diasSinMovimiento: 3,
  },
];

export default function EmbudoPage() {
  const [clientes, setClientes] = useState(mockClientes);

  // Agrupar clientes por etapa
  const clientesPorEtapa = ETAPAS.reduce(
    (acc, etapa) => {
      acc[etapa.id] = clientes.filter((c) => c.etapa === etapa.id);
      return acc;
    },
    {} as Record<string, ClienteEnEmbudo[]>
  );

  // Calcular suma por etapa
  const sumaPorEtapa = Object.entries(clientesPorEtapa).reduce(
    (acc, [etapa, clts]) => {
      acc[etapa] = clts.reduce((sum, c) => sum + c.valor, 0);
      return acc;
    },
    {} as Record<string, number>
  );

  const temp = (temp: string) =>
    TEMPERATURAS[temp as keyof typeof TEMPERATURAS];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Embudo de ventas
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Mueve a cada cliente hacia la venta
        </p>
      </div>

      {/* Kanban */}
      <div className="overflow-x-auto pb-6">
        <div className="flex gap-6 min-w-max">
          {ETAPAS.map((etapa) => {
            const clientesEnEtapa = clientesPorEtapa[etapa.id];
            const suma = sumaPorEtapa[etapa.id];

            return (
              <div
                key={etapa.id}
                className="flex flex-col w-80 flex-shrink-0"
              >
                {/* Encabezado de columna */}
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-gray-900 dark:text-white">
                      {etapa.label}
                    </h3>
                    <Badge variant="info">
                      {clientesEnEtapa.length}
                    </Badge>
                  </div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    ${suma.toLocaleString()}
                  </p>
                </div>

                {/* Columna de tarjetas */}
                <div className="flex-1 space-y-3 bg-gray-50 dark:bg-slate-800 rounded-lg p-4 min-h-[600px]">
                  {clientesEnEtapa.length > 0 ? (
                    clientesEnEtapa.map((cliente) => {
                      const t = temp(cliente.temperatura);
                      return (
                        <Link
                          key={cliente.id}
                          href={`/clientes/${cliente.id}`}
                          className="block"
                        >
                          <Card className="cursor-pointer hover:shadow-lg hover:scale-102 transition-all">
                            <CardContent className="p-4 space-y-3">
                              {/* Nombre */}
                              <div>
                                <p className="font-medium text-gray-900 dark:text-white truncate">
                                  {cliente.nombre}
                                </p>
                              </div>

                              {/* Temperatura */}
                              <div className="flex items-center gap-2">
                                <span className={`text-sm font-medium ${t?.color}`}>
                                  {t?.label}
                                </span>
                              </div>

                              {/* Valor */}
                              {cliente.valor > 0 && (
                                <p className="text-sm font-semibold text-gray-900 dark:text-white">
                                  ${cliente.valor.toLocaleString()}
                                </p>
                              )}

                              {/* Estancado */}
                              {cliente.diasSinMovimiento && (
                                <div className="text-xs text-orange-600 dark:text-orange-400 bg-orange-50 dark:bg-orange-900/20 p-2 rounded">
                                  🕒 {cliente.diasSinMovimiento} días sin avanzar
                                </div>
                              )}

                              {/* Próx. acción */}
                              {cliente.proximaAccionFecha && (
                                <p className="text-xs text-gray-500 dark:text-gray-400">
                                  Próx. 📅{" "}
                                  {new Date(
                                    cliente.proximaAccionFecha
                                  ).toLocaleDateString("es-MX")}
                                </p>
                              )}
                            </CardContent>
                          </Card>
                        </Link>
                      );
                    })
                  ) : (
                    <div className="flex items-center justify-center h-32 text-center">
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        Sin clientes
                      </p>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Resumen */}
      <Card>
        <CardHeader>
          <CardTitle>Valor total del embudo</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                En negociación
              </p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                ${clientes.reduce((sum, c) => sum + c.valor, 0).toLocaleString()}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Total de clientes
              </p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                {clientes.length}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Clientes calientes 🔥
              </p>
              <p className="text-2xl font-bold text-red-600 mt-1">
                {clientes.filter((c) => c.temperatura === "CALIENTE").length}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Próximas mejoras */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm">Próximas mejoras</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-2">
            <li>✓ Arrastrar y soltar clientes entre columnas</li>
            <li>✓ Indicadores de clientes estancados</li>
            <li>✓ Filtros por temperatura y valor</li>
            <li>✓ Automatización de movimientos</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
