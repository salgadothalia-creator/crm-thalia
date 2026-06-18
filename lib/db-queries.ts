import db from "@/lib/db";

// DASHBOARD - Datos del mes
export async function getDashboardData(usuarioId?: string) {
  const hoy = new Date();
  const inicioMes = new Date(hoy.getFullYear(), hoy.getMonth(), 1);
  const finMes = new Date(hoy.getFullYear(), hoy.getMonth() + 1, 0);

  // Filtro por vendedor si se proporciona (vendedores no ven otros)
  const filtroVendedor = usuarioId ? { vendedorId: usuarioId } : {};

  // Nuevos clientes del mes
  const nuevosDelMes = await db.cliente.count({
    where: {
      ...filtroVendedor,
      createdAt: { gte: inicioMes, lte: finMes },
      estado: "ACTIVO",
    },
  });

  // Citas agendadas del mes
  const citasAgendadas = await db.cita.count({
    where: {
      ...filtroVendedor,
      fecha: { gte: inicioMes, lte: finMes },
      estado: "AGENDADA",
    },
  });

  // Clientes ganados del mes
  const clientesGanados = await db.cliente.count({
    where: {
      ...filtroVendedor,
      estado: "GANADO",
      createdAt: { gte: inicioMes, lte: finMes },
    },
  });

  // Dinero cobrado del mes
  const dineroCobraro = await db.pago.aggregate({
    where: {
      ...filtroVendedor,
      estatus: "PAGADO",
      fechaPago: { gte: inicioMes, lte: finMes },
    },
    _sum: { monto: true },
  });

  // Pagos pendientes/vencidos
  const pagosPendientes = await db.pago.findMany({
    where: {
      ...filtroVendedor,
      estatus: "PENDIENTE",
    },
  });

  // Clientes en riesgo (sin próxima acción o acción vencida)
  const haceXDias = new Date(hoy.getTime() - 7 * 24 * 60 * 60 * 1000);
  const clientesEnRiesgo = await db.cliente.count({
    where: {
      ...filtroVendedor,
      estado: "ACTIVO",
      OR: [
        { proximaAccion: null },
        { proximaAccionFecha: { lte: haceXDias } },
      ],
    },
  });

  // Valor del embudo (dinero en negociación)
  const clientesActivos = await db.cliente.findMany({
    where: {
      ...filtroVendedor,
      estado: "ACTIVO",
    },
  });

  const valorEmbudo = clientesActivos.reduce(
    (sum, c) => sum + (c.valor || 0),
    0
  );

  // Meta del mes
  const config = await db.configuracion.findFirst({
    where: { id: "global" },
  });

  const metaMes = config?.metaMes || 300000;
  const cobrado = dineroCobraro._sum.monto || 0;
  const faltaCobrar = metaMes - cobrado;

  return {
    nuevosDelMes,
    citasAgendadas,
    clientesGanados,
    cobrado,
    pagosPendientes: pagosPendientes.length,
    pagoVencido: pagosPendientes.filter(
      (p) => p.fechaVencimiento && p.fechaVencimiento < hoy
    ).length,
    clientesEnRiesgo,
    metaMes,
    porcentajeMeta: Math.round((cobrado / metaMes) * 100),
    valorEmbudo,
    faltaCobrar: Math.max(0, faltaCobrar),
    diasDelMes: finMes.getDate(),
    diasTranscurridos: hoy.getDate(),
  };
}

// CLIENTES - Lista
export async function getClientes(
  usuarioId?: string,
  {
    etapa,
    estado,
    temperatura,
    skip = 0,
    take = 25,
  }: { etapa?: string; estado?: string; temperatura?: string; skip?: number; take?: number } = {}
) {
  const filtroVendedor = usuarioId ? { vendedorId: usuarioId } : {};
  const filtroEtapa = etapa ? { etapa } : {};
  const filtroEstado = estado ? { estado } : { estado: "ACTIVO" };
  const filtroTemp = temperatura ? { temperatura } : {};

  const clientes = await db.cliente.findMany({
    where: {
      ...filtroVendedor,
      ...filtroEtapa,
      ...filtroEstado,
      ...filtroTemp,
      eliminadoEn: null,
    },
    include: {
      vendedor: true,
      pagos: true,
      historial: true,
    },
    skip,
    take,
    orderBy: { createdAt: "desc" },
  });

  const total = await db.cliente.count({
    where: {
      ...filtroVendedor,
      ...filtroEtapa,
      ...filtroEstado,
      ...filtroTemp,
      eliminadoEn: null,
    },
  });

  return { clientes, total };
}

// CLIENTES - Detalle
export async function getClienteDetalle(clienteId: string) {
  return await db.cliente.findUnique({
    where: { id: clienteId },
    include: {
      vendedor: true,
      empresa: true,
      pagos: true,
      citas: true,
      historial: {
        orderBy: { createdAt: "desc" },
      },
      archivos: true,
      etiquetas: true,
      recordatorios: true,
    },
  });
}

// EMBUDO - Clientes por etapa (solo ACTIVOS)
export async function getEmbudoPorEtapa(usuarioId?: string) {
  const filtroVendedor = usuarioId ? { vendedorId: usuarioId } : {};

  const etapas = [
    "NUEVO",
    "INFORMACION_ENVIADA",
    "CONTACTADO",
    "CITA_AGENDADA",
    "PROPUESTA_ENVIADA",
  ];

  const embudo = await Promise.all(
    etapas.map(async (etapa) => {
      const clientes = await db.cliente.findMany({
        where: {
          ...filtroVendedor,
          etapa,
          estado: "ACTIVO",
          eliminadoEn: null,
        },
        include: { vendedor: true },
      });

      const dineroTotal = clientes.reduce((sum, c) => sum + (c.valor || 0), 0);

      return {
        etapa,
        cantidad: clientes.length,
        dineroTotal,
        clientes,
      };
    })
  );

  return embudo;
}

// SEGUIMIENTO - Clientes con próxima acción vencida
export async function getClientesPorContactar(usuarioId: string) {
  const hoy = new Date();

  const clientes = await db.cliente.findMany({
    where: {
      vendedorId: usuarioId,
      estado: "ACTIVO",
      proximaAccionFecha: { lte: hoy },
      eliminadoEn: null,
    },
    include: { vendedor: true },
    orderBy: [{ temperatura: "asc" }, { valor: "desc" }],
  });

  return clientes;
}

// PAGOS - Lista del mes
export async function getPagosMes(usuarioId?: string) {
  const hoy = new Date();
  const inicioMes = new Date(hoy.getFullYear(), hoy.getMonth(), 1);
  const finMes = new Date(hoy.getFullYear(), hoy.getMonth() + 1, 0);

  const filtroVendedor = usuarioId ? { vendedorId: usuarioId } : {};

  const pagos = await db.pago.findMany({
    where: {
      ...filtroVendedor,
      createdAt: { gte: inicioMes, lte: finMes },
    },
    include: {
      cliente: true,
      vendedor: true,
    },
    orderBy: { createdAt: "desc" },
  });

  return pagos;
}

// CITAS - Próximas
export async function getCitasProximas(usuarioId?: string, dias = 7) {
  const hoy = new Date();
  const proximosDias = new Date(hoy.getTime() + dias * 24 * 60 * 60 * 1000);

  const filtroVendedor = usuarioId ? { vendedorId: usuarioId } : {};

  const citas = await db.cita.findMany({
    where: {
      ...filtroVendedor,
      fecha: { gte: hoy, lte: proximosDias },
      estado: "AGENDADA",
    },
    include: {
      cliente: true,
      vendedor: true,
    },
    orderBy: { fecha: "asc" },
  });

  return citas;
}
