"use client";

import React, { useState } from "react";
import { Plus, Search } from "lucide-react";
import { Button } from "@/components/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/Card";
import { Input } from "@/components/Input";
import { Badge } from "@/components/Badge";
import { TEMPERATURAS, ETAPAS } from "@/lib/constants";

export const dynamic = "force-dynamic";

// Mock data - será reemplazado con datos de la BD
const mockClientes = [
  {
    id: "1",
    nombre: "Juan Pérez",
    email: "juan@example.com",
    telefono: "+52 33 1234 5678",
    etapa: "PROPUESTA_ENVIADA",
    temperatura: "CALIENTE",
    valor: 25000,
    proximaAccionFecha: "2026-06-17",
  },
  {
    id: "2",
    nombre: "María García",
    email: "maria@example.com",
    telefono: "+52 55 9876 5432",
    etapa: "CITA_AGENDADA",
    temperatura: "TIBIO",
    valor: 15000,
    proximaAccionFecha: "2026-06-20",
  },
  {
    id: "3",
    nombre: "Carlos López",
    email: "carlos@example.com",
    telefono: "+52 81 1111 2222",
    etapa: "NUEVO",
    temperatura: "FRIO",
    valor: 0,
    proximaAccionFecha: "2026-06-18",
  },
];

export default function ClientesPage() {
  const [clientes] = useState(mockClientes);
  const [filtro, setFiltro] = useState("");

  const etapasMap = Object.fromEntries(ETAPAS.map((e) => [e.id, e]));

  const clientesFiltrados = clientes.filter(
    (c) =>
      c.nombre.toLowerCase().includes(filtro.toLowerCase()) ||
      c.email.toLowerCase().includes(filtro.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Clientes
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Todas tus personas en un solo lugar
          </p>
        </div>
        <Button variant="primary" icon={<Plus className="w-5 h-5" />}>
          Nuevo cliente
        </Button>
      </div>

      {/* Filtro */}
      <div className="flex gap-4">
        <Input
          placeholder="Buscar por nombre o email..."
          value={filtro}
          onChange={(e) => setFiltro(e.target.value)}
          className="flex-1"
        />
      </div>

      {/* Tabla de clientes */}
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="border-b border-gray-200 dark:border-slate-700 bg-gray-50 dark:bg-slate-800">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900 dark:text-white">
                    Nombre
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900 dark:text-white">
                    Contacto
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900 dark:text-white">
                    Etapa
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900 dark:text-white">
                    Temperatura
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900 dark:text-white">
                    Valor
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900 dark:text-white">
                    Próx. Acción
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-slate-700">
                {clientesFiltrados.map((cliente) => {
                  const etapa = etapasMap[cliente.etapa];
                  const temp = TEMPERATURAS[cliente.temperatura as keyof typeof TEMPERATURAS];
                  return (
                    <tr
                      key={cliente.id}
                      className="hover:bg-gray-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                    >
                      <td className="px-6 py-4 text-sm font-medium text-gray-900 dark:text-white">
                        {cliente.nombre}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">
                        <div>{cliente.email}</div>
                        <div className="text-xs text-gray-500">{cliente.telefono}</div>
                      </td>
                      <td className="px-6 py-4 text-sm">
                        {etapa && (
                          <Badge variant="info">{etapa.label}</Badge>
                        )}
                      </td>
                      <td className="px-6 py-4 text-sm">
                        <span className={temp?.color}>{temp?.label}</span>
                      </td>
                      <td className="px-6 py-4 text-sm font-medium text-gray-900 dark:text-white">
                        ${cliente.valor.toLocaleString()}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">
                        {new Date(cliente.proximaAccionFecha).toLocaleDateString("es-MX")}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {clientesFiltrados.length === 0 && (
            <div className="p-12 text-center">
              <Search className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 dark:text-gray-400">
                No encontré clientes con "{filtro}"
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-gray-600 dark:text-gray-400">Total de clientes</p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
              {clientes.length}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-gray-600 dark:text-gray-400">En negociación</p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
              ${clientes.reduce((sum, c) => sum + c.valor, 0).toLocaleString()}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-gray-600 dark:text-gray-400">Calientes 🔥</p>
            <p className="text-2xl font-bold text-red-600 mt-1">
              {clientes.filter((c) => c.temperatura === "CALIENTE").length}
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
