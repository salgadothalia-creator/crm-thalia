"use client";

import React from "react";
import { ArrowLeft, Phone, Mail, Building2, Calendar, DollarSign } from "lucide-react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/Card";
import { Badge } from "@/components/Badge";
import { Button } from "@/components/Button";
import { TEMPERATURAS, ETAPAS } from "@/lib/constants";

export const dynamic = "force-dynamic";

// Mock data
const mockCliente = {
  id: "1",
  nombre: "Juan Pérez",
  apellido: "García",
  email: "juan@example.com",
  telefono: "+52 33 1234 5678",
  whatsapp: "5233312345678",
  etapa: "PROPUESTA_ENVIADA",
  temperatura: "CALIENTE",
  valor: 25000,
  objecion: "Está un poco caro",
  origen: "Instagram",
  proximaAccion: "Seguimiento de propuesta",
  proximaAccionFecha: "2026-06-17",
  empresa: "Empresa XYZ",
  giro: "Tecnología",
  ultimoContacto: "2026-06-15",
  historial: [
    {
      id: "1",
      fecha: "2026-06-15",
      tipo: "LLAMADA",
      descripcion: "Llamada de seguimiento",
      usuario: "Thalía Salgado",
    },
    {
      id: "2",
      fecha: "2026-06-13",
      tipo: "EMAIL",
      descripcion: "Enviada propuesta",
      usuario: "Thalía Salgado",
    },
    {
      id: "3",
      fecha: "2026-06-10",
      tipo: "MENSAJE",
      descripcion: "Primer contacto por WhatsApp",
      usuario: "Thalía Salgado",
    },
  ],
  pagos: [
    {
      id: "1",
      monto: 25000,
      metodo: "TRANSFERENCIA",
      estatus: "PENDIENTE",
      fecha: "2026-06-20",
    },
  ],
};

export default function ClientePage({ params }: { params: { id: string } }) {
  const etapasMap = Object.fromEntries(ETAPAS.map((e) => [e.id, e]));
  const etapa = etapasMap[mockCliente.etapa];
  const temp = TEMPERATURAS[mockCliente.temperatura as keyof typeof TEMPERATURAS];

  return (
    <div className="space-y-6">
      {/* Header */}
      <Link
        href="/clientes"
        className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 font-medium"
      >
        <ArrowLeft className="w-4 h-4" />
        Volver a clientes
      </Link>

      {/* Cliente info */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            {mockCliente.nombre} {mockCliente.apellido}
          </h1>
          <div className="flex items-center gap-3 mt-2">
            {etapa && (
              <Badge variant="info">{etapa.label}</Badge>
            )}
            <span className={`text-sm font-medium ${temp?.color}`}>
              {temp?.label}
            </span>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" icon={<Phone className="w-5 h-5" />}>
            WhatsApp
          </Button>
          <Button variant="secondary" icon={<Mail className="w-5 h-5" />}>
            Email
          </Button>
        </div>
      </div>

      {/* Main grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Lado izquierdo - Info principal */}
        <div className="lg:col-span-2 space-y-6">
          {/* Contacto */}
          <Card>
            <CardHeader>
              <CardTitle>Información de contacto</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Email</p>
                  <p className="text-gray-900 dark:text-white">{mockCliente.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Teléfono</p>
                  <p className="text-gray-900 dark:text-white">{mockCliente.telefono}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Empresa */}
          <Card>
            <CardHeader>
              <CardTitle>Empresa</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <Building2 className="w-5 h-5 text-gray-400" />
                <div className="flex-1">
                  <p className="text-sm text-gray-600 dark:text-gray-400">Nombre</p>
                  <p className="text-gray-900 dark:text-white">{mockCliente.empresa}</p>
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Giro</p>
                <p className="text-gray-900 dark:text-white">{mockCliente.giro}</p>
              </div>
            </CardContent>
          </Card>

          {/* Historial */}
          <Card>
            <CardHeader>
              <CardTitle>Historial</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockCliente.historial.map((evento) => (
                  <div
                    key={evento.id}
                    className="pb-4 border-b border-gray-200 dark:border-slate-700 last:border-b-0 last:pb-0"
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-blue-600 mt-2 flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 dark:text-white">
                          {evento.descripcion}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                          {new Date(evento.fecha).toLocaleDateString("es-MX")} · {evento.usuario}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Lado derecho - Resumen */}
        <div className="space-y-6">
          {/* Próxima acción */}
          <Card className="border-blue-200 dark:border-blue-900 bg-blue-50 dark:bg-blue-900/20">
            <CardContent className="pt-6">
              <p className="text-sm text-blue-900 dark:text-blue-200 font-medium">
                Próxima acción
              </p>
              <p className="text-blue-900 dark:text-blue-100 font-semibold mt-2">
                {mockCliente.proximaAccion}
              </p>
              <div className="flex items-center gap-2 mt-3 text-sm text-blue-800 dark:text-blue-300">
                <Calendar className="w-4 h-4" />
                {new Date(mockCliente.proximaAccionFecha).toLocaleDateString("es-MX")}
              </div>
            </CardContent>
          </Card>

          {/* Objeción */}
          {mockCliente.objecion && (
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Objeción principal</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-900 dark:text-white">
                  "{mockCliente.objecion}"
                </p>
              </CardContent>
            </Card>
          )}

          {/* Valor */}
          <Card>
            <CardContent className="pt-6">
              <p className="text-sm text-gray-600 dark:text-gray-400">Valor estimado</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white mt-2">
                ${mockCliente.valor.toLocaleString()}
              </p>
            </CardContent>
          </Card>

          {/* Origen */}
          <Card>
            <CardContent className="pt-6">
              <p className="text-sm text-gray-600 dark:text-gray-400">Origen</p>
              <p className="text-gray-900 dark:text-white font-medium mt-2">
                {mockCliente.origen}
              </p>
            </CardContent>
          </Card>

          {/* Pagos */}
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Pagos</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {mockCliente.pagos.map((pago) => (
                <div key={pago.id} className="pb-3 border-b border-gray-200 dark:border-slate-700 last:border-b-0 last:pb-0">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-900 dark:text-white">
                        ${pago.monto.toLocaleString()}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {pago.metodo}
                      </p>
                    </div>
                    <Badge
                      variant={pago.estatus === "PAGADO" ? "success" : "warning"}
                    >
                      {pago.estatus}
                    </Badge>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
