"use client";

import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/Card";
import { Button } from "@/components/Button";
import { Input } from "@/components/Input";
import { Badge } from "@/components/Badge";
import { Skeleton } from "@/components/Skeleton";
import { ArrowLeft, MessageCircle, Mail } from "lucide-react";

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
  objecion?: string;
  proximaAccion?: string;
  proximaAccionFecha?: string;
  vendedor: { nombre: string };
  historial: any[];
  pagos: any[];
}

const LABELS_ETAPA: Record<string, string> = {
  NUEVO: "Nuevo",
  INFORMACION_ENVIADA: "Info enviada",
  CONTACTADO: "Contactado",
  CITA_AGENDADA: "Cita agendada",
  PROPUESTA_ENVIADA: "Propuesta enviada",
};

export default function ClienteDetailPage() {
  const router = useRouter();
  const params = useParams();
  const clienteId = params.id as string;

  const [cliente, setCliente] = useState<Cliente | null>(null);
  const [loading, setLoading] = useState(true);
  const [editando, setEditando] = useState(false);
  const [form, setForm] = useState<Partial<Cliente>>({});

  useEffect(() => {
    async function cargar() {
      try {
        const res = await fetch(`/api/clientes/${clienteId}`);
        if (!res.ok) throw new Error("Error al cargar");
        const data = await res.json();
        setCliente(data);
        setForm(data);
      } catch (err) {
        console.error("Error:", err);
      } finally {
        setLoading(false);
      }
    }

    cargar();
  }, [clienteId]);

  const handleGuardar = async () => {
    try {
      const res = await fetch(`/api/clientes/${clienteId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Error al guardar");
      const data = await res.json();
      setCliente(data);
      setEditando(false);
    } catch (err) {
      console.error("Error:", err);
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-10 w-20" />
        <Skeleton className="h-96 w-full" />
      </div>
    );
  }

  if (!cliente) {
    return (
      <Card>
        <CardContent className="pt-6">
          <p>Cliente no encontrado</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <Button
          onClick={() => router.back()}
          className="flex items-center gap-2 bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white hover:bg-gray-300"
        >
          <ArrowLeft className="w-4 h-4" />
          Volver
        </Button>
        <Button onClick={() => setEditando(!editando)}>
          {editando ? "Cancelar" : "Editar"}
        </Button>
      </div>

      {/* Información principal */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-lg">
                {cliente.nombre[0]}{cliente.apellido?.[0] || ""}
              </div>
              <div>
                <CardTitle>
                  {cliente.nombre} {cliente.apellido}
                </CardTitle>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {cliente.vendedor.nombre}
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-3xl">{cliente.temperatura}</p>
              <Badge variant="info">{LABELS_ETAPA[cliente.etapa]}</Badge>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {editando ? (
            <div className="space-y-4">
              <Input
                label="Nombre"
                value={form.nombre || ""}
                onChange={(e) => setForm({ ...form, nombre: e.target.value })}
              />
              <Input
                label="Apellido"
                value={form.apellido || ""}
                onChange={(e) => setForm({ ...form, apellido: e.target.value })}
              />
              <Input
                label="Teléfono"
                value={form.telefono || ""}
                onChange={(e) => setForm({ ...form, telefono: e.target.value })}
              />
              <Input
                label="Correo"
                type="email"
                value={form.correo || ""}
                onChange={(e) => setForm({ ...form, correo: e.target.value })}
              />
              <Input
                label="Valor estimado"
                type="number"
                value={form.valor || 0}
                onChange={(e) => setForm({ ...form, valor: parseFloat(e.target.value) })}
              />
              <select
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-800"
                value={form.temperatura || ""}
                onChange={(e) => setForm({ ...form, temperatura: e.target.value })}
              >
                <option value="🔥">🔥 Caliente</option>
                <option value="🟡">🟡 Tibio</option>
                <option value="🔵">🔵 Frío</option>
              </select>
              <Button onClick={handleGuardar} className="w-full">
                Guardar cambios
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-gray-600 dark:text-gray-400 uppercase font-semibold">
                  Teléfono
                </p>
                <p className="font-semibold">{cliente.telefono}</p>
              </div>
              <div>
                <p className="text-xs text-gray-600 dark:text-gray-400 uppercase font-semibold">
                  Correo
                </p>
                <p className="font-semibold">{cliente.correo || "—"}</p>
              </div>
              <div>
                <p className="text-xs text-gray-600 dark:text-gray-400 uppercase font-semibold">
                  Valor estimado
                </p>
                <p className="font-semibold">${cliente.valor.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-xs text-gray-600 dark:text-gray-400 uppercase font-semibold">
                  Origen
                </p>
                <p className="font-semibold">{cliente.origen}</p>
              </div>
            </div>
          )}

          {/* Botones de contacto */}
          <div className="flex gap-2 pt-4">
            <a
              href={`https://wa.me/${cliente.telefono}?text=Hola%20${cliente.nombre},%20¿Cómo%20estás?`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded font-semibold transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp
            </a>
            {cliente.correo && (
              <a
                href={`mailto:${cliente.correo}`}
                className="flex-1 flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded font-semibold transition-colors"
              >
                <Mail className="w-4 h-4" />
                Correo
              </a>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Historial */}
      {cliente.historial.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Historial</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {cliente.historial.map((h) => (
                <div
                  key={h.id}
                  className="text-sm border-l-2 border-indigo-300 pl-3 py-1"
                >
                  <p className="font-semibold text-gray-900 dark:text-white">
                    {h.tipo}
                  </p>
                  <p className="text-gray-600 dark:text-gray-400">
                    {h.descripcion}
                  </p>
                  <p className="text-xs text-gray-500">
                    {new Date(h.createdAt).toLocaleDateString("es-MX")}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Pagos */}
      {cliente.pagos.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Pagos</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {cliente.pagos.map((p) => (
                <div
                  key={p.id}
                  className="flex items-center justify-between p-2 bg-gray-50 dark:bg-gray-900 rounded"
                >
                  <div>
                    <p className="font-semibold">${p.monto.toLocaleString()}</p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      {p.metodo} — {p.estatus}
                    </p>
                  </div>
                  <p className="text-xs text-gray-500">
                    {p.fechaPago
                      ? new Date(p.fechaPago).toLocaleDateString("es-MX")
                      : "Pendiente"}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
