"use client";

import React, { useState, useEffect } from "react";
import { Plus } from "lucide-react";
import { Card, CardContent } from "@/components/Card";
import { Button } from "@/components/Button";
import { Badge } from "@/components/Badge";
import { Skeleton } from "@/components/Skeleton";
import { ModalCrearCliente } from "@/components/ModalCrearCliente";
import Link from "next/link";

export const dynamic = "force-dynamic";

interface Cliente {
  id: string;
  nombre: string;
  apellido: string;
  telefono: string;
  correo?: string;
  etapa: string;
  valor: number;
  temperatura: string;
  origen: string;
  estado: string;
  vendedor: { nombre: string };
}

const LABELS_ETAPA: Record<string, string> = {
  NUEVO: "Nuevo",
  INFORMACION_ENVIADA: "Info enviada",
  CONTACTADO: "Contactado",
  CITA_AGENDADA: "Cita agendada",
  PROPUESTA_ENVIADA: "Propuesta enviada",
};

export default function ClientesPage() {
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [loading, setLoading] = useState(true);
  const [filtroEtapa, setFiltroEtapa] = useState<string>("");
  const [filtroTemp, setFiltroTemp] = useState<string>("");
  const [modalAbierto, setModalAbierto] = useState(false);

  const cargarClientes = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (filtroEtapa) params.append("etapa", filtroEtapa);
      if (filtroTemp) params.append("temperatura", filtroTemp);

      const res = await fetch(`/api/clientes?${params}`);
      if (!res.ok) throw new Error("Error al cargar clientes");
      const data = await res.json();
      setClientes(data.clientes);
    } catch (err) {
      console.error("Error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    cargarClientes();
  }, [filtroEtapa, filtroTemp]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Clientes
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Todos tus contactos en un solo lugar
          </p>
        </div>
        <Button
          onClick={() => setModalAbierto(true)}
          className="flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Nuevo cliente
        </Button>
      </div>

      {/* Filtros */}
      <div className="flex flex-col gap-4 md:flex-row">
        <select
          value={filtroEtapa}
          onChange={(e) => setFiltroEtapa(e.target.value)}
          className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-800 text-sm"
        >
          <option value="">Todas las etapas</option>
          {Object.entries(LABELS_ETAPA).map(([key, label]) => (
            <option key={key} value={key}>
              {label}
            </option>
          ))}
        </select>

        <select
          value={filtroTemp}
          onChange={(e) => setFiltroTemp(e.target.value)}
          className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-800 text-sm"
        >
          <option value="">Todas las temperaturas</option>
          <option value="🔥">🔥 Caliente</option>
          <option value="🟡">🟡 Tibio</option>
          <option value="🔵">🔵 Frío</option>
        </select>
      </div>

      {/* Lista de clientes */}
      <div className="space-y-3">
        {loading ? (
          <>
            {[1, 2, 3, 4, 5].map((i) => (
              <Card key={i}>
                <CardContent className="pt-6">
                  <Skeleton className="h-6 w-48 mb-2" />
                  <Skeleton className="h-4 w-96" />
                </CardContent>
              </Card>
            ))}
          </>
        ) : clientes.length === 0 ? (
          <Card>
            <CardContent className="pt-6 text-center">
              <p className="text-gray-600 dark:text-gray-400">
                No hay clientes con estos filtros
              </p>
            </CardContent>
          </Card>
        ) : (
          clientes.map((cliente) => (
            <Link href={`/clientes/${cliente.id}`} key={cliente.id}>
              <Card className="hover:shadow-md transition-shadow cursor-pointer">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <p className="font-semibold text-gray-900 dark:text-white">
                          {cliente.nombre} {cliente.apellido}
                        </p>
                        <span className="text-lg">{cliente.temperatura}</span>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                        {cliente.telefono} • {cliente.correo}
                      </p>
                      <div className="flex gap-2 mt-2 flex-wrap">
                        <Badge variant="info">{LABELS_ETAPA[cliente.etapa]}</Badge>
                        <Badge variant="gray" className="text-xs">
                          {cliente.origen}
                        </Badge>
                        <span className="text-xs font-mono text-gray-600 dark:text-gray-400">
                          ${cliente.valor.toLocaleString()}
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {cliente.vendedor.nombre}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))
        )}
      </div>

      {/* Modal */}
      <ModalCrearCliente
        abierto={modalAbierto}
        cerrar={() => setModalAbierto(false)}
        onExito={() => {
          setModalAbierto(false);
          cargarClientes();
        }}
      />
    </div>
  );
}
