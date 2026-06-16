// Colores
export const COLORS = {
  brand: "#7cc2e8",
  brandDark: "#5ba8d1",
  brandLight: "#9fd6f0",

  // Estados
  success: "#22c55e",
  warning: "#f59e0b",
  error: "#ef4444",
  info: "#3b82f6",

  // Temperaturas
  caliente: "#ef4444",
  tibio: "#f59e0b",
  frio: "#3b82f6",
};

// Espaciados
export const SPACING = {
  xs: "0.25rem",
  sm: "0.5rem",
  md: "1rem",
  lg: "1.5rem",
  xl: "2rem",
  "2xl": "2.5rem",
  "3xl": "3rem",
};

// Radios
export const RADIUS = {
  sm: "0.375rem",
  md: "0.5rem",
  lg: "0.75rem",
  xl: "1rem",
  full: "9999px",
};

// Sombras
export const SHADOWS = {
  sm: "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
  md: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
  lg: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
  xl: "0 20px 25px -5px rgba(0, 0, 0, 0.1)",
};

// Etapas del embudo
export const ETAPAS = [
  { id: "NUEVO", label: "Nuevo", color: "bg-blue-100 text-blue-800" },
  { id: "INFO_ENVIADA", label: "Info. enviada", color: "bg-cyan-100 text-cyan-800" },
  { id: "CONTACTADO", label: "Contactado", color: "bg-purple-100 text-purple-800" },
  { id: "CITA_AGENDADA", label: "Cita agendada", color: "bg-indigo-100 text-indigo-800" },
  { id: "PROPUESTA_ENVIADA", label: "Propuesta enviada", color: "bg-orange-100 text-orange-800" },
  { id: "CLIENTE_GANADO", label: "Ganado", color: "bg-green-100 text-green-800" },
  { id: "PERDIDO", label: "Perdido", color: "bg-gray-100 text-gray-800" },
];

// Temperaturas
export const TEMPERATURAS = {
  CALIENTE: { label: "🔥 Caliente", color: "text-red-600" },
  TIBIO: { label: "🟡 Tibio", color: "text-yellow-600" },
  FRIO: { label: "🔵 Frío", color: "text-blue-600" },
};

// Estados de cartera
export const ESTADOS_CARTERA = {
  ACTIVO: { label: "Activo", color: "bg-green-100 text-green-800" },
  GANADO: { label: "Ganado", color: "bg-emerald-100 text-emerald-800" },
  PERDIDO: { label: "Perdido", color: "bg-gray-100 text-gray-800" },
  ARCHIVADO: { label: "Archivado", color: "bg-slate-100 text-slate-800" },
};

// Métodos de pago
export const METODOS_PAGO = [
  "TRANSFERENCIA",
  "TARJETA",
  "LIGA_PAGO",
  "DEPOSITO",
];

// Duración de animaciones
export const ANIMATION_DURATION = {
  fast: 150,
  normal: 200,
  slow: 300,
};
