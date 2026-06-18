"use client";

import React, { useState } from "react";
import { X, Loader } from "lucide-react";
import { Card, CardContent } from "@/components/Card";
import { Input } from "@/components/Input";
import { Button } from "@/components/Button";

interface ModalCrearClienteProps {
  abierto: boolean;
  cerrar: () => void;
  onExito: () => void;
}

export function ModalCrearCliente({
  abierto,
  cerrar,
  onExito,
}: ModalCrearClienteProps) {
  const [formulario, setFormulario] = useState({
    nombre: "",
    apellido: "",
    telefono: "",
    correo: "",
    valor: 0,
    origen: "Manual",
  });
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormulario((prev) => ({
      ...prev,
      [name]: name === "valor" ? parseFloat(value) || 0 : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setCargando(true);
    setError("");

    try {
      const res = await fetch("/api/clientes/crear", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formulario),
      });

      if (!res.ok) {
        throw new Error("Error al crear cliente");
      }

      // Éxito
      setFormulario({
        nombre: "",
        apellido: "",
        telefono: "",
        correo: "",
        valor: 0,
        origen: "Manual",
      });
      cerrar();
      onExito();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error desconocido");
    } finally {
      setCargando(false);
    }
  };

  if (!abierto) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-md">
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            Nuevo cliente
          </h2>
          <button
            onClick={cerrar}
            className="p-1 hover:bg-gray-100 dark:hover:bg-gray-800 rounded"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <CardContent className="pt-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Nombre *
                </label>
                <Input
                  name="nombre"
                  value={formulario.nombre}
                  onChange={handleChange}
                  placeholder="Juan"
                  required
                />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Apellido
                </label>
                <Input
                  name="apellido"
                  value={formulario.apellido}
                  onChange={handleChange}
                  placeholder="Pérez"
                />
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Teléfono / WhatsApp *
              </label>
              <Input
                name="telefono"
                type="tel"
                value={formulario.telefono}
                onChange={handleChange}
                placeholder="5511234567"
                required
              />
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Correo
              </label>
              <Input
                name="correo"
                type="email"
                value={formulario.correo}
                onChange={handleChange}
                placeholder="juan@empresa.com"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Valor estimado
                </label>
                <Input
                  name="valor"
                  type="number"
                  value={formulario.valor}
                  onChange={handleChange}
                  placeholder="0"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Origen
                </label>
                <select
                  name="origen"
                  value={formulario.origen}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-800 text-sm"
                >
                  <option value="Manual">Manual</option>
                  <option value="Landing">Landing</option>
                  <option value="Referido">Referido</option>
                  <option value="Instagram">Instagram</option>
                  <option value="Facebook">Facebook</option>
                </select>
              </div>
            </div>

            {error && (
              <div className="p-3 bg-red-100 dark:bg-red-900/30 border border-red-300 dark:border-red-700 rounded text-sm text-red-700 dark:text-red-300">
                {error}
              </div>
            )}

            <div className="flex gap-2 pt-4">
              <Button
                type="button"
                variant="secondary"
                onClick={cerrar}
                className="flex-1"
              >
                Cancelar
              </Button>
              <Button
                type="submit"
                disabled={cargando}
                className="flex-1 flex items-center justify-center gap-2"
              >
                {cargando && <Loader className="w-4 h-4 animate-spin" />}
                Crear
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
