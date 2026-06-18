"use client";

import React from "react";
import { TrendingUp, Target, Zap, Users, AlertCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/Card";
import { Skeleton } from "@/components/Skeleton";
import { useDashboard } from "@/lib/hooks/useDashboard";

export const dynamic = "force-dynamic";

export default function DashboardPage() {
  const { datos, loading, error } = useDashboard();

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Card className="max-w-md">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3 text-red-600">
              <AlertCircle className="w-5 h-5" />
              <p>{error}</p>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  const d = datos;
  const porcentajeMeta = d?.porcentajeMeta || 0;
  const estaGanando = porcentajeMeta >= 100;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Dashboard del mes
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          {loading ? "Cargando..." : "Tu avance hacia la meta"}
        </p>
      </div>

      {/* KPIs principales */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Meta vs Real */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <p className="text-xs text-gray-600 dark:text-gray-400 uppercase font-semibold">
                  Meta del mes
                </p>
                {loading ? (
                  <Skeleton className="h-8 w-24 mt-2" />
                ) : (
                  <div>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white mt-2">
                      {porcentajeMeta}%
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                      ${(d?.cobrado || 0).toLocaleString()} de $
                      {(d?.metaMes || 0).toLocaleString()}
                    </p>
                  </div>
                )}
              </div>
              <div
                className={`p-2 rounded-lg ${
                  estaGanando
                    ? "bg-green-100 dark:bg-green-900/30"
                    : "bg-blue-100 dark:bg-blue-900/30"
                }`}
              >
                <Target
                  className={`w-6 h-6 ${
                    estaGanando ? "text-green-600" : "text-blue-600"
                  }`}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Nuevos */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <p className="text-xs text-gray-600 dark:text-gray-400 uppercase font-semibold">
                  Nuevos interesados
                </p>
                {loading ? (
                  <Skeleton className="h-8 w-16 mt-2" />
                ) : (
                  <div>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white mt-2">
                      {d?.nuevosDelMes}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                      Este mes
                    </p>
                  </div>
                )}
              </div>
              <div className="p-2 rounded-lg bg-blue-100 dark:bg-blue-900/30">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Citas */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <p className="text-xs text-gray-600 dark:text-gray-400 uppercase font-semibold">
                  Citas agendadas
                </p>
                {loading ? (
                  <Skeleton className="h-8 w-16 mt-2" />
                ) : (
                  <div>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white mt-2">
                      {d?.citasAgendadas}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                      Este mes
                    </p>
                  </div>
                )}
              </div>
              <div className="p-2 rounded-lg bg-green-100 dark:bg-green-900/30">
                <Zap className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Ganados */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <p className="text-xs text-gray-600 dark:text-gray-400 uppercase font-semibold">
                  Clientes ganados
                </p>
                {loading ? (
                  <Skeleton className="h-8 w-16 mt-2" />
                ) : (
                  <div>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white mt-2">
                      {d?.clientesGanados}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                      Este mes
                    </p>
                  </div>
                )}
              </div>
              <div className="p-2 rounded-lg bg-purple-100 dark:bg-purple-900/30">
                <TrendingUp className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Segunda fila - Riesgos y estado */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* En riesgo */}
        <Card>
          <CardContent className="pt-6">
            <div>
              <p className="text-xs text-gray-600 dark:text-gray-400 uppercase font-semibold">
                Clientes en riesgo
              </p>
              {loading ? (
                <Skeleton className="h-8 w-16 mt-2" />
              ) : (
                <p className="text-2xl font-bold text-orange-600 dark:text-orange-400 mt-2">
                  {d?.clientesEnRiesgo}
                </p>
              )}
              <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                Sin seguimiento o vencidos
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Pagos pendientes */}
        <Card>
          <CardContent className="pt-6">
            <div>
              <p className="text-xs text-gray-600 dark:text-gray-400 uppercase font-semibold">
                Pagos pendientes
              </p>
              {loading ? (
                <Skeleton className="h-8 w-16 mt-2" />
              ) : (
                <div>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white mt-2">
                    {d?.pagosPendientes}
                  </p>
                  {d && d.pagoVencido > 0 && (
                    <p className="text-xs text-red-600 font-semibold mt-1">
                      {d.pagoVencido} vencidos
                    </p>
                  )}
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Valor en embudo */}
        <Card>
          <CardContent className="pt-6">
            <div>
              <p className="text-xs text-gray-600 dark:text-gray-400 uppercase font-semibold">
                Dinero en negociación
              </p>
              {loading ? (
                <Skeleton className="h-8 w-24 mt-2" />
              ) : (
                <p className="text-2xl font-bold text-gray-900 dark:text-white mt-2">
                  ${(d?.valorEmbudo || 0).toLocaleString()}
                </p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Aviso si falta para la meta */}
      {!loading && d && d.faltaCobrar > 0 && (
        <Card className="border-l-4 border-orange-500 bg-orange-50 dark:bg-orange-950/20">
          <CardContent className="pt-6">
            <p className="text-sm text-gray-700 dark:text-gray-300">
              <strong>Falta ${d.faltaCobrar.toLocaleString()}</strong> para
              cerrar la meta del mes.{" "}
              <span className="text-xs">
                Necesitas cerrar en los próximos{" "}
                {Math.max(0, d.diasDelMes - d.diasTranscurridos)} días.
              </span>
            </p>
          </CardContent>
        </Card>
      )}

      {!loading && d && d.faltaCobrar <= 0 && (
        <Card className="border-l-4 border-green-500 bg-green-50 dark:bg-green-950/20">
          <CardContent className="pt-6">
            <p className="text-sm text-gray-700 dark:text-gray-300">
              🎉 <strong>¡Meta alcanzada!</strong> Vas ${Math.abs(d.faltaCobrar).toLocaleString()} por
              encima de la meta del mes.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
