"use client";

import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/Card";
import { Skeleton } from "@/components/Skeleton";
import Link from "next/link";

export const dynamic = "force-dynamic";

interface Cliente {
  id: string;
  nombre: string;
  apellido: string;
  temperatura: string;
  valor: number;
}

interface Etapa {
  etapa: string;
  cantidad: number;
  dineroTotal: number;
  clientes: Cliente[];
}

const LABELS_ETAPA: Record<string, string> = {
  NUEVO: "Nuevo",
  INFORMACION_ENVIADA: "Info enviada",
  CONTACTADO: "Contactado",
  CITA_AGENDADA: "Cita agendada",
  PROPUESTA_ENVIADA: "Propuesta enviada",
};

const COLORES_ETAPA: Record<string, string> = {
  NUEVO: "bg-blue-50 dark:bg-blue-950/20 border-blue-200 dark:border-blue-800",
  INFORMACION_ENVIADA:
    "bg-cyan-50 dark:bg-cyan-950/20 border-cyan-200 dark:border-cyan-800",
  CONTACTADO:
    "bg-purple-50 dark:bg-purple-950/20 border-purple-200 dark:border-purple-800",
  CITA_AGENDADA:
    "bg-green-50 dark:bg-green-950/20 border-green-200 dark:border-green-800",
  PROPUESTA_ENVIADA:
    "bg-orange-50 dark:bg-orange-950/20 border-orange-200 dark:border-orange-800",
};

export default function EmbudoPage() {
  const [etapas, setEtapas] = useState<Etapa[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function cargar() {
      try {
        const res = await fetch("/api/embudo");
        if (!res.ok) throw new Error("Error al cargar embudo");
        const data = await res.json();
        setEtapas(data);
      } catch (err) {
        console.error("Error:", err);
      } finally {
        setLoading(false);
      }
    }

    cargar();
  }, []);

  const totalDinero = etapas.reduce((sum, e) => sum + e.dineroTotal, 0);
  const totalClientes = etapas.reduce((sum, e) => sum + e.cantidad, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Embudo de ventas
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Visualiza el progreso de tus clientes
        </p>
      </div>

      {/* Métricas */}
      {!loading && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card>
            <CardContent className="pt-6">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Dinero en negociación
              </p>
              <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">
                ${totalDinero.toLocaleString()}
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Clientes activos
              </p>
              <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">
                {totalClientes}
              </p>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Embudo */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {loading ? (
          <>
            {[1, 2, 3, 4, 5].map((i) => (
              <Card key={i}>
                <CardContent className="pt-6">
                  <Skeleton className="h-6 w-24 mb-4" />
                  <Skeleton className="h-12 w-full mb-4" />
                  {[1, 2].map((j) => (
                    <Skeleton key={j} className="h-20 w-full mb-2" />
                  ))}
                </CardContent>
              </Card>
            ))}
          </>
        ) : (
          etapas.map((etapa) => (
            <Card
              key={etapa.etapa}
              className={`${COLORES_ETAPA[etapa.etapa]} border-2`}
            >
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">
                  {LABELS_ETAPA[etapa.etapa]}
                </CardTitle>
                <div className="flex items-baseline gap-2 mt-2">
                  <span className="text-2xl font-bold text-gray-900 dark:text-white">
                    {etapa.cantidad}
                  </span>
                  <span className="text-xs text-gray-600 dark:text-gray-400">
                    {etapa.cantidad === 1 ? "cliente" : "clientes"}
                  </span>
                </div>
                <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 mt-2">
                  ${etapa.dineroTotal.toLocaleString()}
                </p>
              </CardHeader>

              <CardContent className="space-y-2">
                {etapa.clientes.length === 0 ? (
                  <p className="text-sm text-gray-600 dark:text-gray-400 text-center py-4">
                    Sin clientes
                  </p>
                ) : (
                  etapa.clientes.map((cliente) => (
                    <Link href={`/clientes/${cliente.id}`} key={cliente.id}>
                      <div className="p-3 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 hover:shadow-md transition-shadow cursor-pointer">
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex-1 min-w-0">
                            <p className="font-semibold text-gray-900 dark:text-white text-sm truncate">
                              {cliente.nombre} {cliente.apellido}
                            </p>
                            <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                              ${cliente.valor.toLocaleString()}
                            </p>
                          </div>
                          <span className="text-lg flex-shrink-0">
                            {cliente.temperatura}
                          </span>
                        </div>
                      </div>
                    </Link>
                  ))
                )}
              </CardContent>
            </Card>
          ))
        )}
      </div>

      {/* Info */}
      <Card className="bg-blue-50 dark:bg-blue-950/20 border-blue-200 dark:border-blue-800">
        <CardContent className="pt-6">
          <p className="text-sm text-blue-700 dark:text-blue-300">
            💡 <strong>Tip:</strong> Haz clic en un cliente para abrir su
            expediente y cambiar su etapa, temperatura u otra información.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
