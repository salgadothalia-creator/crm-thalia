import { useEffect, useState } from "react";

export interface DashboardData {
  nuevosDelMes: number;
  citasAgendadas: number;
  clientesGanados: number;
  cobrado: number;
  pagosPendientes: number;
  pagoVencido: number;
  clientesEnRiesgo: number;
  metaMes: number;
  porcentajeMeta: number;
  valorEmbudo: number;
  faltaCobrar: number;
  diasDelMes: number;
  diasTranscurridos: number;
}

export function useDashboard() {
  const [datos, setDatos] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function cargar() {
      try {
        const res = await fetch("/api/dashboard");
        if (!res.ok) throw new Error("Error al obtener datos");
        const data = await res.json();
        setDatos(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Error desconocido");
      } finally {
        setLoading(false);
      }
    }

    cargar();
  }, []);

  return { datos, loading, error };
}
