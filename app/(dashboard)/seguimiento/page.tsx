"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AlertCircle, CheckCircle2, Clock, Phone, Mail, ArrowRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/Card";
import { Badge } from "@/components/Badge";
import { Button } from "@/components/Button";
import { TEMPERATURAS } from "@/lib/constants";

export const dynamic = "force-dynamic";

interface Accion {
  id: string;
  clienteId: string;
  cliente: string;
  temperatura: string;
  proximaAccion: string;
  fecha: string;
  dias: number;
  valor: number;
  whatsapp?: string;
  email?: string;
}

// Mock data
const mockAcciones: Accion[] = [
  {
    id: "1",
    clienteId: "1",
    cliente: "Juan Pérez",
    temperatura: "CALIENTE",
    proximaAccion: "Seguimiento de propuesta",
    fecha: "2026-06-15",
    dias: 2, // vencida
    valor: 25000,
    whatsapp: "5233312345678",
    email: "juan@example.com",
  },
  {
    id: "2",
    clienteId: "2",
    cliente: "Ana Rodríguez",
    temperatura: "CALIENTE",
    proximaAccion: "Cerrar venta",
    fecha: "2026-06-15",
    dias: 2, // vencida
    valor: 35000,
    whatsapp: "5245554444444",
    email: "ana@example.com",
  },
  {
    id: "3",
    clienteId: "6",
    cliente: "Roberto Sánchez",
    temperatura: "CALIENTE",
    proximaAccion: "Enviar detalles adicionales",
    fecha: "2026-06-16",
    dias: 1, // hoy
    valor: 12000,
    whatsapp: "5512345678",
    email: "roberto@example.com",
  },
  {
    id: "4",
    clienteId: "4",
    cliente: "Laura Martínez",
    temperatura: "TIBIO",
    proximaAccion: "Primera llamada",
    fecha: "2026-06-16",
    dias: 1, // hoy
    valor: 8000,
    whatsapp: "5587654321",
    email: "laura@example.com",
  },
  {
    id: "5",
    clienteId: "3",
    cliente: "Carlos López",
    temperatura: "FRIO",
    proximaAccion: "Seguimiento inicial",
    fecha: "2026-06-17",
    dias: 0, // mañana
    valor: 0,
    whatsapp: "5599999999",
  },
  {
    id: "6",
    clienteId: "7",
    cliente: "Patricia Gómez",
    temperatura: "TIBIO",
    proximaAccion: "Demo del producto",
    fecha: "2026-06-18",
    dias: 0,
    valor: 20000,
  },
];

export default function SeguimientoPage() {
  const [acciones] = useState(mockAcciones);

  // Separar por categoría
  const vencidas = acciones.filter((a) => a.dias > 0);
  const hoy = acciones.filter((a) => a.dias === 1);
  const proximas = acciones.filter((a) => a.dias === 0);
  const sinFecha = acciones.filter((a) => !a.fecha);

  const temp = (t: string) => TEMPERATURAS[t as keyof typeof TEMPERATURAS];

  const totalValorVencido = vencidas.reduce((sum, a) => sum + a.valor, 0);
  const clientesEnRiesgo = acciones.filter((a) => a.dias > 5).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Hoy te toca
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          A quién contactar hoy para vender más
        </p>
      </div>

      {/* Alertas críticas */}
      {vencidas.length > 0 && (
        <Card className="border-red-200 dark:border-red-900 bg-red-50 dark:bg-red-900/20">
          <CardContent className="pt-6">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <p className="font-semibold text-red-900 dark:text-red-200">
                  {vencidas.length} acciones vencidas
                </p>
                <p className="text-sm text-red-800 dark:text-red-300 mt-1">
                  ${totalValorVencido.toLocaleString()} en dinero estancado. Atiéndelos hoy.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {clientesEnRiesgo > 0 && (
        <Card className="border-orange-200 dark:border-orange-900 bg-orange-50 dark:bg-orange-900/20">
          <CardContent className="pt-6">
            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-orange-600 dark:text-orange-400 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <p className="font-semibold text-orange-900 dark:text-orange-200">
                  {clientesEnRiesgo} clientes en riesgo
                </p>
                <p className="text-sm text-orange-800 dark:text-orange-300 mt-1">
                  Llevan más de una semana sin movimiento. Reactivarlos ahora.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Acciones vencidas */}
      {vencidas.length > 0 && (
        <div>
          <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
            ⚠️ Vencidas (actúa ya)
          </h2>
          <div className="space-y-3">
            {vencidas.map((accion) => (
              <Card key={accion.id} className="border-red-200 dark:border-red-900">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2">
                        <Link
                          href={`/clientes/${accion.clienteId}`}
                          className="font-semibold text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400"
                        >
                          {accion.cliente}
                        </Link>
                        <span className={`text-sm font-medium ${temp(accion.temperatura)?.color}`}>
                          {temp(accion.temperatura)?.label}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                        {accion.proximaAccion}
                      </p>
                      {accion.valor > 0 && (
                        <p className="text-sm font-semibold text-gray-900 dark:text-white">
                          ${accion.valor.toLocaleString()}
                        </p>
                      )}
                    </div>
                    <div className="flex gap-2 flex-shrink-0">
                      {accion.whatsapp && (
                        <a
                          href={`https://wa.me/${accion.whatsapp}?text=${encodeURIComponent("Hola, te escribo para darle seguimiento a tu interés. ¿Tienes 5 minutos para hablar?")}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 hover:bg-green-100 dark:hover:bg-green-900/20 rounded-lg transition-colors"
                          title="WhatsApp"
                        >
                          <Phone className="w-5 h-5 text-green-600" />
                        </a>
                      )}
                      {accion.email && (
                        <a
                          href={`mailto:${accion.email}?subject=Seguimiento a tu interés`}
                          className="p-2 hover:bg-blue-100 dark:hover:bg-blue-900/20 rounded-lg transition-colors"
                          title="Email"
                        >
                          <Mail className="w-5 h-5 text-blue-600" />
                        </a>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Hoy */}
      {hoy.length > 0 && (
        <div>
          <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
            📅 Hoy ({hoy.length})
          </h2>
          <div className="space-y-3">
            {hoy.map((accion) => (
              <Card key={accion.id}>
                <CardContent className="p-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2">
                        <Link
                          href={`/clientes/${accion.clienteId}`}
                          className="font-semibold text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400"
                        >
                          {accion.cliente}
                        </Link>
                        <span className={`text-sm font-medium ${temp(accion.temperatura)?.color}`}>
                          {temp(accion.temperatura)?.label}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                        {accion.proximaAccion}
                      </p>
                      {accion.valor > 0 && (
                        <p className="text-sm font-semibold text-gray-900 dark:text-white">
                          ${accion.valor.toLocaleString()}
                        </p>
                      )}
                    </div>
                    <div className="flex gap-2 flex-shrink-0">
                      {accion.whatsapp && (
                        <a
                          href={`https://wa.me/${accion.whatsapp}?text=${encodeURIComponent("Hola, te escribo para darle seguimiento a tu interés. ¿Tienes 5 minutos para hablar?")}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 hover:bg-green-100 dark:hover:bg-green-900/20 rounded-lg transition-colors"
                          title="WhatsApp"
                        >
                          <Phone className="w-5 h-5 text-green-600" />
                        </a>
                      )}
                      {accion.email && (
                        <a
                          href={`mailto:${accion.email}?subject=Seguimiento a tu interés`}
                          className="p-2 hover:bg-blue-100 dark:hover:bg-blue-900/20 rounded-lg transition-colors"
                          title="Email"
                        >
                          <Mail className="w-5 h-5 text-blue-600" />
                        </a>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Próximas */}
      {proximas.length > 0 && (
        <div>
          <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
            Próximamente ({proximas.length})
          </h2>
          <div className="space-y-3">
            {proximas.map((accion) => (
              <Card key={accion.id} className="opacity-75">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2">
                        <Link
                          href={`/clientes/${accion.clienteId}`}
                          className="font-semibold text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400"
                        >
                          {accion.cliente}
                        </Link>
                        <span className={`text-sm font-medium ${temp(accion.temperatura)?.color}`}>
                          {temp(accion.temperatura)?.label}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                        {accion.proximaAccion}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-500">
                        📅 {new Date(accion.fecha).toLocaleDateString("es-MX")}
                      </p>
                    </div>
                    <ArrowRight className="w-5 h-5 text-gray-400 flex-shrink-0 mt-1" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Vacío */}
      {vencidas.length === 0 && hoy.length === 0 && proximas.length === 0 && (
        <Card>
          <CardContent className="py-12 text-center">
            <CheckCircle2 className="w-12 h-12 text-green-600 dark:text-green-400 mx-auto mb-4" />
            <p className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              ¡Todo en orden! 🎉
            </p>
            <p className="text-gray-600 dark:text-gray-400">
              No hay acciones pendientes. Todos tus clientes tienen seguimiento asignado.
            </p>
          </CardContent>
        </Card>
      )}

      {/* Resumen */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm">Resumen del día</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <p className="text-xs text-gray-600 dark:text-gray-400 uppercase font-semibold">
                Vencidas
              </p>
              <p className="text-2xl font-bold text-red-600 mt-1">
                {vencidas.length}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-600 dark:text-gray-400 uppercase font-semibold">
                Hoy
              </p>
              <p className="text-2xl font-bold text-blue-600 mt-1">
                {hoy.length}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-600 dark:text-gray-400 uppercase font-semibold">
                Próximas
              </p>
              <p className="text-2xl font-bold text-gray-600 dark:text-gray-400 mt-1">
                {proximas.length}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-600 dark:text-gray-400 uppercase font-semibold">
                En riesgo
              </p>
              <p className="text-2xl font-bold text-orange-600 mt-1">
                {clientesEnRiesgo}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
