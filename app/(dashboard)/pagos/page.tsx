"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, Clock, AlertCircle, Download, Plus } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/Card";
import { Badge } from "@/components/Badge";

export const dynamic = "force-dynamic";

interface Pago {
  id: string;
  clienteId: string;
  cliente: string;
  monto: number;
  metodo: "TRANSFERENCIA" | "TARJETA" | "LIGA_PAGO" | "DEPOSITO";
  estado: "PAGADO" | "VENCIDO" | "PENDIENTE" | "PARCIAL";
  fecha: string;
  vencimiento: string;
  referencia: string;
}

const mockPagos: Pago[] = [
  {
    id: "P001",
    clienteId: "1",
    cliente: "Juan Pérez",
    monto: 25000,
    metodo: "TRANSFERENCIA",
    estado: "PAGADO",
    fecha: "2026-06-10",
    vencimiento: "2026-06-15",
    referencia: "REF-001-JP",
  },
  {
    id: "P002",
    clienteId: "2",
    cliente: "Ana Rodríguez",
    monto: 35000,
    metodo: "TARJETA",
    estado: "VENCIDO",
    fecha: "2026-06-05",
    vencimiento: "2026-06-10",
    referencia: "REF-002-AR",
  },
  {
    id: "P003",
    clienteId: "3",
    cliente: "Carlos López",
    monto: 15000,
    metodo: "DEPOSITO",
    estado: "PAGADO",
    fecha: "2026-06-12",
    vencimiento: "2026-06-20",
    referencia: "REF-003-CL",
  },
  {
    id: "P004",
    clienteId: "1",
    cliente: "Juan Pérez",
    monto: 12000,
    metodo: "TRANSFERENCIA",
    estado: "PENDIENTE",
    fecha: "2026-06-15",
    vencimiento: "2026-06-22",
    referencia: "REF-004-JP",
  },
  {
    id: "P005",
    clienteId: "4",
    cliente: "Laura Martínez",
    monto: 8000,
    metodo: "LIGA_PAGO",
    estado: "PAGADO",
    fecha: "2026-06-14",
    vencimiento: "2026-06-18",
    referencia: "REF-005-LM",
  },
  {
    id: "P006",
    clienteId: "2",
    cliente: "Ana Rodríguez",
    monto: 15000,
    metodo: "TRANSFERENCIA",
    estado: "VENCIDO",
    fecha: "2026-06-01",
    vencimiento: "2026-06-08",
    referencia: "REF-006-AR-ABONO",
  },
];

const getStatusIcon = (estado: string) => {
  switch (estado) {
    case "PAGADO":
      return <Check className="w-4 h-4 text-green-600" />;
    case "VENCIDO":
      return <AlertCircle className="w-4 h-4 text-red-600" />;
    case "PENDIENTE":
      return <Clock className="w-4 h-4 text-yellow-600" />;
    case "PARCIAL":
      return <Clock className="w-4 h-4 text-orange-600" />;
    default:
      return null;
  }
};

const getStatusColor = (estado: string) => {
  switch (estado) {
    case "PAGADO":
      return "bg-green-100 dark:bg-green-900/30 text-green-900 dark:text-green-200";
    case "VENCIDO":
      return "bg-red-100 dark:bg-red-900/30 text-red-900 dark:text-red-200";
    case "PENDIENTE":
      return "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-900 dark:text-yellow-200";
    case "PARCIAL":
      return "bg-orange-100 dark:bg-orange-900/30 text-orange-900 dark:text-orange-200";
    default:
      return "";
  }
};

const getMetodoIcon = (metodo: string) => {
  switch (metodo) {
    case "TRANSFERENCIA":
      return "🏦";
    case "TARJETA":
      return "💳";
    case "LIGA_PAGO":
      return "🔗";
    case "DEPOSITO":
      return "💰";
    default:
      return "💵";
  }
};

export default function PagosPage() {
  const [pagos] = useState(mockPagos);
  const [filtro, setFiltro] = useState("TODOS");
  const [busqueda, setBusqueda] = useState("");

  // Filtrar pagos
  const pagosFiltrados = pagos.filter((p) => {
    const coincideBusqueda =
      p.cliente.toLowerCase().includes(busqueda.toLowerCase()) ||
      p.referencia.toLowerCase().includes(busqueda.toLowerCase());
    const coincideFiltro =
      filtro === "TODOS" || p.estado === filtro;
    return coincideBusqueda && coincideFiltro;
  });

  // Calcular resumen
  const totalCobrado = pagos
    .filter((p) => p.estado === "PAGADO")
    .reduce((sum, p) => sum + p.monto, 0);
  const totalVencido = pagos
    .filter((p) => p.estado === "VENCIDO")
    .reduce((sum, p) => sum + p.monto, 0);
  const totalPendiente = pagos
    .filter((p) => p.estado === "PENDIENTE" || p.estado === "PARCIAL")
    .reduce((sum, p) => sum + p.monto, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Pagos
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Cobros, abonos y estado de pagos
          </p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors">
          <Plus className="w-4 h-4" />
          Registrar pago
        </button>
      </div>

      {/* Resumen */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs text-gray-600 dark:text-gray-400 uppercase font-semibold">
                  Cobrado
                </p>
                <p className="text-2xl font-bold text-green-600 mt-2">
                  ${totalCobrado.toLocaleString()}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                  {pagos.filter((p) => p.estado === "PAGADO").length} pagos
                </p>
              </div>
              <Check className="w-6 h-6 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs text-gray-600 dark:text-gray-400 uppercase font-semibold">
                  Vencido
                </p>
                <p className="text-2xl font-bold text-red-600 mt-2">
                  ${totalVencido.toLocaleString()}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                  {pagos.filter((p) => p.estado === "VENCIDO").length} pagos
                </p>
              </div>
              <AlertCircle className="w-6 h-6 text-red-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs text-gray-600 dark:text-gray-400 uppercase font-semibold">
                  Por cobrar
                </p>
                <p className="text-2xl font-bold text-yellow-600 mt-2">
                  ${totalPendiente.toLocaleString()}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                  {pagos.filter((p) => p.estado === "PENDIENTE" || p.estado === "PARCIAL").length} pagos
                </p>
              </div>
              <Clock className="w-6 h-6 text-yellow-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filtros */}
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setFiltro("TODOS")}
            className={`px-4 py-2 rounded-lg transition-colors text-sm font-medium ${
              filtro === "TODOS"
                ? "bg-blue-600 text-white"
                : "bg-gray-200 dark:bg-slate-700 text-gray-900 dark:text-white hover:bg-gray-300 dark:hover:bg-slate-600"
            }`}
          >
            Todos
          </button>
          <button
            onClick={() => setFiltro("PAGADO")}
            className={`px-4 py-2 rounded-lg transition-colors text-sm font-medium ${
              filtro === "PAGADO"
                ? "bg-green-600 text-white"
                : "bg-gray-200 dark:bg-slate-700 text-gray-900 dark:text-white hover:bg-gray-300 dark:hover:bg-slate-600"
            }`}
          >
            Pagados
          </button>
          <button
            onClick={() => setFiltro("VENCIDO")}
            className={`px-4 py-2 rounded-lg transition-colors text-sm font-medium ${
              filtro === "VENCIDO"
                ? "bg-red-600 text-white"
                : "bg-gray-200 dark:bg-slate-700 text-gray-900 dark:text-white hover:bg-gray-300 dark:hover:bg-slate-600"
            }`}
          >
            Vencidos
          </button>
          <button
            onClick={() => setFiltro("PENDIENTE")}
            className={`px-4 py-2 rounded-lg transition-colors text-sm font-medium ${
              filtro === "PENDIENTE"
                ? "bg-yellow-600 text-white"
                : "bg-gray-200 dark:bg-slate-700 text-gray-900 dark:text-white hover:bg-gray-300 dark:hover:bg-slate-600"
            }`}
          >
            Pendientes
          </button>
        </div>

        <input
          type="text"
          placeholder="Buscar cliente o referencia..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-600"
        />
      </div>

      {/* Lista de pagos */}
      <div className="space-y-3">
        {pagosFiltrados.length > 0 ? (
          pagosFiltrados.map((pago) => (
            <Card key={pago.id}>
              <CardContent className="p-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2">
                      <Link
                        href={`/clientes/${pago.clienteId}`}
                        className="font-semibold text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400"
                      >
                        {pago.cliente}
                      </Link>
                      <span className={`inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium ${getStatusColor(pago.estado)}`}>
                        {getStatusIcon(pago.estado)}
                        {pago.estado}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mb-2">
                      <div>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          Monto
                        </p>
                        <p className="text-lg font-bold text-gray-900 dark:text-white">
                          ${pago.monto.toLocaleString()}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          Método
                        </p>
                        <p className="text-sm font-medium">
                          {getMetodoIcon(pago.metodo)} {pago.metodo.replace("_", " ")}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                      <span>Ref: {pago.referencia}</span>
                      <span>
                        {pago.estado === "PAGADO"
                          ? `Pagado: ${new Date(pago.fecha).toLocaleDateString("es-MX")}`
                          : `Vence: ${new Date(pago.vencimiento).toLocaleDateString("es-MX")}`}
                      </span>
                    </div>
                  </div>

                  <div className="flex gap-2 flex-shrink-0">
                    <button className="p-2 hover:bg-blue-100 dark:hover:bg-blue-900/20 rounded-lg transition-colors" title="Descargar recibo">
                      <Download className="w-5 h-5 text-blue-600" />
                    </button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        ) : (
          <Card>
            <CardContent className="py-12 text-center">
              <p className="text-gray-600 dark:text-gray-400">
                No hay pagos que coincidan con tu búsqueda.
              </p>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Tips */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm">💡 Tips para cobrar más rápido</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm">
          <div className="flex gap-2">
            <span className="text-lg">1️⃣</span>
            <div>
              <p className="font-semibold text-gray-900 dark:text-white">
                Cobra el mismo día de la firma
              </p>
              <p className="text-xs text-gray-600 dark:text-gray-400">
                No esperes. Si firman, cobran.
              </p>
            </div>
          </div>
          <div className="flex gap-2">
            <span className="text-lg">2️⃣</span>
            <div>
              <p className="font-semibold text-gray-900 dark:text-white">
                Registra abonos, no pagues al cierre
              </p>
              <p className="text-xs text-gray-600 dark:text-gray-400">
                Si prometieron $5K ahora y $5K en 15 días, cóbralos así.
              </p>
            </div>
          </div>
          <div className="flex gap-2">
            <span className="text-lg">3️⃣</span>
            <div>
              <p className="font-semibold text-gray-900 dark:text-white">
                Alarma a los 2 días de vencido
              </p>
              <p className="text-xs text-gray-600 dark:text-gray-400">
                Mira "Pagos" cada mañana. Vencido = llamada o WhatsApp.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
