"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { Card, CardContent } from "@/components/Card";
import { Skeleton } from "@/components/Skeleton";

export const dynamic = "force-dynamic";

interface Cliente {
  id: string;
  nombre: string;
  apellido: string;
  telefono: string;
  correo?: string;
  temperatura: string;
  valor: number;
  objecion?: string;
  proximaAccion?: string;
  proximaAccionFecha?: string;
}

const TEMP_COLOR: Record<string, string> = {
  "🔥": "border-red-300 bg-red-50 dark:border-red-700 dark:bg-red-900/20",
  "🟡": "border-yellow-300 bg-yellow-50 dark:border-yellow-700 dark:bg-yellow-900/20",
  "🔵": "border-blue-300 bg-blue-50 dark:border-blue-700 dark:bg-blue-900/20",
};

export default function SeguimientoPage() {
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function cargar() {
      try {
        const res = await fetch("/api/seguimiento/hoy");
        if (!res.ok) throw new Error("Error al cargar");
        const data = await res.json();
        setClientes(data);
      } catch (err) {
        console.error("Error:", err);
      } finally {
        setLoading(false);
      }
    }

    cargar();
  }, []);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Hoy te toca
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          {loading
            ? "Cargando..."
            : `${clientes.length} cliente${clientes.length !== 1 ? "s" : ""} para contactar hoy`}
        </p>
      </div>

      {/* Lista de clientes */}
      <div className="space-y-3">
        {loading ? (
          <>
            {[1, 2, 3, 4].map((i) => (
              <Card key={i}>
                <CardContent className="pt-6">
                  <Skeleton className="h-6 w-48 mb-2" />
                  <Skeleton className="h-4 w-96" />
                </CardContent>
              </Card>
            ))}
          </>
        ) : clientes.length === 0 ? (
          <Card className="border-green-200 bg-green-50 dark:bg-green-950/20">
            <CardContent className="pt-6 text-center">
              <CheckCircle2 className="w-12 h-12 text-green-600 mx-auto mb-3" />
              <p className="text-gray-700 dark:text-gray-300 font-semibold">
                ¡Todos al día!
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                No hay clientes con acciones vencidas
              </p>
            </CardContent>
          </Card>
        ) : (
          clientes.map((cliente) => (
            <Link href={`/clientes/${cliente.id}`} key={cliente.id}>
              <Card
                className={`hover:shadow-md transition-shadow cursor-pointer border-l-4 ${
                  TEMP_COLOR[cliente.temperatura] || ""
                }`}
              >
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3">
                        <span className="text-3xl">{cliente.temperatura}</span>
                        <div>
                          <p className="font-semibold text-gray-900 dark:text-white text-lg">
                            {cliente.nombre} {cliente.apellido}
                          </p>
                          <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                            ${cliente.valor.toLocaleString()}
                          </p>
                        </div>
                      </div>

                      {cliente.objecion && (
                        <div className="mt-3 p-2 bg-orange-100 dark:bg-orange-900/30 border border-orange-200 dark:border-orange-800 rounded">
                          <p className="text-xs font-semibold text-orange-700 dark:text-orange-300">
                            Objeción: {cliente.objecion}
                          </p>
                        </div>
                      )}

                      <div className="mt-3">
                        <p className="text-sm text-gray-700 dark:text-gray-300">
                          <strong>Próxima acción:</strong> {cliente.proximaAccion}
                        </p>
                      </div>

                      <div className="flex gap-2 mt-4">
                        <a
                          href={`https://wa.me/${cliente.telefono}?text=Hola%20${cliente.nombre},%20¿Cómo%20estás?`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm font-semibold bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded transition-colors"
                          onClick={(e) => e.stopPropagation()}
                        >
                          WhatsApp
                        </a>
                        {cliente.correo && (
                          <a
                            href={`mailto:${cliente.correo}?subject=Seguimiento`}
                            className="text-sm font-semibold bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded transition-colors"
                            onClick={(e) => e.stopPropagation()}
                          >
                            Correo
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))
        )}
      </div>
    </div>
  );
}
