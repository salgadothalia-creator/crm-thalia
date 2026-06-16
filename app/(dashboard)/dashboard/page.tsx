"use client";

import React, { useState } from "react";
import { TrendingUp, Target, Zap, Users } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/Card";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

export const dynamic = "force-dynamic";

// Datos de los últimos 6 meses
const dataMeses = [
  { mes: "Diciembre", meta: 300000, real: 245000, clientes: 12 },
  { mes: "Enero", meta: 300000, real: 280000, clientes: 14 },
  { mes: "Febrero", meta: 300000, real: 290000, clientes: 15 },
  { mes: "Marzo", meta: 300000, real: 310000, clientes: 16 },
  { mes: "Abril", meta: 300000, real: 325000, clientes: 18 },
  { mes: "Mayo", meta: 300000, real: 342000, clientes: 20 },
  { mes: "Junio (hoy)", meta: 300000, real: 145000, clientes: 11 },
];

// Ranking del equipo
const equipoRanking = [
  { nombre: "Tú", ventas: 145000, meta: 300000, comisiones: 8700 },
  { nombre: "Vendedor 2", ventas: 120000, meta: 300000, comisiones: 7200 },
  { nombre: "Vendedor 3", ventas: 98000, meta: 300000, comisiones: 5880 },
];

const calcularPronostico = () => {
  const junioData = dataMeses[dataMeses.length - 1];
  const diasTranscurridos = 15;
  const diasDelMes = 30;
  const velocidadDiaria = junioData.real / diasTranscurridos;
  return Math.round(velocidadDiaria * diasDelMes);
};

const pronosticoMes = calcularPronostico();
const metaActual = dataMeses[dataMeses.length - 1].meta;
const realActual = dataMeses[dataMeses.length - 1].real;
const porcentajeMeta = Math.round((realActual / metaActual) * 100);

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Dashboard del mes
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Junio 2026 — Meta vs. Real y pronóstico
        </p>
      </div>

      {/* KPIs principales */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs text-gray-600 dark:text-gray-400 uppercase font-semibold">
                  Meta vs Real
                </p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white mt-2">
                  {porcentajeMeta}%
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                  ${realActual.toLocaleString()} de ${metaActual.toLocaleString()}
                </p>
              </div>
              <div
                className={`p-2 rounded-lg ${
                  porcentajeMeta >= 100
                    ? "bg-green-100 dark:bg-green-900/30"
                    : "bg-blue-100 dark:bg-blue-900/30"
                }`}
              >
                <Target
                  className={`w-6 h-6 ${
                    porcentajeMeta >= 100
                      ? "text-green-600"
                      : "text-blue-600"
                  }`}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs text-gray-600 dark:text-gray-400 uppercase font-semibold">
                  Pronóstico cierre
                </p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white mt-2">
                  ${(pronosticoMes / 1000).toFixed(0)}K
                </p>
                <p
                  className={`text-xs font-semibold mt-1 ${
                    pronosticoMes >= metaActual
                      ? "text-green-600"
                      : "text-orange-600"
                  }`}
                >
                  {pronosticoMes >= metaActual
                    ? `+${((pronosticoMes - metaActual) / 1000).toFixed(0)}K`
                    : `-${((metaActual - pronosticoMes) / 1000).toFixed(0)}K`}
                </p>
              </div>
              <div className="p-2 rounded-lg bg-purple-100 dark:bg-purple-900/30">
                <TrendingUp className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs text-gray-600 dark:text-gray-400 uppercase font-semibold">
                  Clientes activos
                </p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white mt-2">
                  {dataMeses[dataMeses.length - 1].clientes}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                  En negociación
                </p>
              </div>
              <div className="p-2 rounded-lg bg-blue-100 dark:bg-blue-900/30">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs text-gray-600 dark:text-gray-400 uppercase font-semibold">
                  Velocidad diaria
                </p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white mt-2">
                  ${(realActual / 15).toLocaleString("es-MX", {
                    maximumFractionDigits: 0,
                  })}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                  Promedio por día
                </p>
              </div>
              <div className="p-2 rounded-lg bg-orange-100 dark:bg-orange-900/30">
                <Zap className="w-6 h-6 text-orange-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Gráfica Meta vs Real */}
      <Card>
        <CardHeader>
          <CardTitle>Meta vs Real — Últimos 6 meses</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={dataMeses}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="mes" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip
                formatter={(value) => value ? `$${Number(value).toLocaleString()}` : '-'}
                contentStyle={{
                  backgroundColor: "#1f2937",
                  border: "1px solid #374151",
                  borderRadius: "8px",
                  color: "#fff",
                }}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="meta"
                stroke="#3b82f6"
                strokeWidth={2}
                dot={{ fill: "#3b82f6", r: 4 }}
                name="Meta"
              />
              <Line
                type="monotone"
                dataKey="real"
                stroke="#10b981"
                strokeWidth={2}
                dot={{ fill: "#10b981", r: 4 }}
                name="Real"
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Gráfica de clientes */}
      <Card>
        <CardHeader>
          <CardTitle>Clientes cerrados por mes</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={dataMeses}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="mes" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1f2937",
                  border: "1px solid #374151",
                  borderRadius: "8px",
                  color: "#fff",
                }}
              />
              <Bar dataKey="clientes" fill="#7cc2e8" name="Clientes" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Ranking */}
      <Card>
        <CardHeader>
          <CardTitle>Ranking del equipo — Junio</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {equipoRanking.map((vendedor, idx) => (
              <div key={idx} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm ${
                        idx === 0
                          ? "bg-yellow-500"
                          : idx === 1
                            ? "bg-gray-400"
                            : "bg-orange-700"
                      }`}
                    >
                      {idx + 1}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 dark:text-white">
                        {vendedor.nombre}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        ${vendedor.ventas.toLocaleString()} / ${vendedor.meta.toLocaleString()}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-gray-900 dark:text-white">
                      {Math.round((vendedor.ventas / vendedor.meta) * 100)}%
                    </p>
                    <p className="text-xs text-green-600 font-semibold">
                      +${vendedor.comisiones.toLocaleString()}
                    </p>
                  </div>
                </div>
                <div className="w-full bg-gray-200 dark:bg-slate-700 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full transition-all ${
                      vendedor.ventas >= vendedor.meta
                        ? "bg-green-600"
                        : "bg-blue-600"
                    }`}
                    style={{
                      width: `${Math.min((vendedor.ventas / vendedor.meta) * 100, 100)}%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Insights */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm">Insights y recomendaciones</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex gap-3">
            <div className="text-xl">📈</div>
            <div>
              <p className="font-semibold text-gray-900 dark:text-white text-sm">
                Tendencia positiva
              </p>
              <p className="text-xs text-gray-600 dark:text-gray-400">
                Llevas {porcentajeMeta}% de la meta. Si mantienes el ritmo, cerrarás en
                ${pronosticoMes.toLocaleString()}.
              </p>
            </div>
          </div>
          <div className="flex gap-3">
            <div className="text-xl">🎯</div>
            <div>
              <p className="font-semibold text-gray-900 dark:text-white text-sm">
                Próximos pasos
              </p>
              <p className="text-xs text-gray-600 dark:text-gray-400">
                Enfócate en los 4 clientes vencidos en "Hoy te toca". Son $80K a recuperar.
              </p>
            </div>
          </div>
          <div className="flex gap-3">
            <div className="text-xl">⚡</div>
            <div>
              <p className="font-semibold text-gray-900 dark:text-white text-sm">
                Velocidad necesaria
              </p>
              <p className="text-xs text-gray-600 dark:text-gray-400">
                Necesitas cerrar ~${((metaActual - realActual) / 15).toLocaleString("es-MX", { maximumFractionDigits: 0 })} diarios
                para alcanzar la meta.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
