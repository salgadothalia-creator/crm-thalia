import { PrismaClient } from "@prisma/client";
import bcryptjs from "bcryptjs";

const prisma = new PrismaClient();

// Datos de ejemplo realistas para la industria de educación/cursos
const NOMBRES_CLIENTES = [
  { nombre: "Juan", apellido: "Pérez" },
  { nombre: "María", apellido: "López" },
  { nombre: "Carlos", apellido: "Rodríguez" },
  { nombre: "Laura", apellido: "García" },
  { nombre: "Roberto", apellido: "Martínez" },
  { nombre: "Ana", apellido: "Sánchez" },
  { nombre: "Fernando", apellido: "Gómez" },
  { nombre: "Sandra", apellido: "Díaz" },
  { nombre: "Miguel", apellido: "Flores" },
  { nombre: "Claudia", apellido: "Herrera" },
];

const ORIGENES = ["Landing", "Instagram", "Facebook", "Referido", "LinkedIn"];
const TEMPERATURAS = ["🔥", "🟡", "🔵"];
const ETAPAS = [
  "NUEVO",
  "INFORMACION_ENVIADA",
  "CONTACTADO",
  "CITA_AGENDADA",
  "PROPUESTA_ENVIADA",
];
const OBJECIONES = [
  "Está caro",
  "Lo voy a pensar",
  "No es buen momento",
  "Necesito presupuesto",
];

async function main() {
  console.log("🌱 Iniciando seed de datos...");

  // Limpiar datos existentes (primero los que tienen FK para no romper restricciones)
  try {
    await prisma.registroAuditoria.deleteMany({});
    await prisma.recordatorio.deleteMany({});
    await prisma.tareaProxima.deleteMany({});
    await prisma.plantilla.deleteMany({});
    await prisma.comisionVendedor.deleteMany({});
    await prisma.metaVendedor.deleteMany({});
    await prisma.archivo.deleteMany({});
    await prisma.pago.deleteMany({});
    await prisma.cita.deleteMany({});
    await prisma.historial.deleteMany({});
    await prisma.cliente.deleteMany({});
    await prisma.etiqueta.deleteMany({});
    await prisma.usuario.deleteMany({});
    await prisma.empresa.deleteMany({});
    console.log("✓ Base de datos limpiada");
  } catch (e) {
    console.log("ℹ️  No hay datos previos que limpiar");
  }

  // Crear usuarios (ADMIN y 2 vendedores)
  const adminPassword = await bcryptjs.hash("Admin123!", 12);
  const vendPassword = await bcryptjs.hash("Vendor123!", 12);

  const admin = await prisma.usuario.create({
    data: {
      email: "admin@thalia.mx",
      nombre: "Thalía",
      apellido: "Salgado",
      password: adminPassword,
      role: "ADMIN",
      estado: "ACTIVO",
      tema: "AUTOMATICO",
      onboardingCompletado: false,
    },
  });

  const vendedor1 = await prisma.usuario.create({
    data: {
      email: "maria@thalia.mx",
      nombre: "María",
      apellido: "Vendedora",
      password: vendPassword,
      role: "VENDEDOR",
      estado: "ACTIVO",
      tema: "AUTOMATICO",
      onboardingCompletado: false,
    },
  });

  const vendedor2 = await prisma.usuario.create({
    data: {
      email: "carlos@thalia.mx",
      nombre: "Carlos",
      apellido: "Vendedor",
      password: vendPassword,
      role: "VENDEDOR",
      estado: "ACTIVO",
      tema: "AUTOMATICO",
      onboardingCompletado: false,
    },
  });

  // Crear configuración global
  await prisma.configuracion.upsert({
    where: { id: "global" },
    update: {},
    create: {
      id: "global",
      nombreNegocio: "THALIA SALGADO / Empowering Sellers",
      color: "#7b86e0",
      moneda: "MXN",
      husoHorario: "America/Mexico_City",
      horaInicio: "10:00",
      horaFin: "18:00",
      duracionCita: 30,
      metaMes: 300000,
    },
  });

  // Crear metas por vendedor
  await prisma.metaVendedor.create({
    data: {
      usuarioId: admin.id,
      metaMes: 300000,
      metaUnidad: "pesos",
    },
  });

  await prisma.metaVendedor.create({
    data: {
      usuarioId: vendedor1.id,
      metaMes: 150000,
      metaUnidad: "pesos",
    },
  });

  await prisma.metaVendedor.create({
    data: {
      usuarioId: vendedor2.id,
      metaMes: 150000,
      metaUnidad: "pesos",
    },
  });

  // Crear etiquetas base
  const etiquetas = await Promise.all([
    prisma.etiqueta.create({
      data: {
        nombre: "VIP",
        color: "#FFD700",
      },
    }),
    prisma.etiqueta.create({
      data: {
        nombre: "Referido",
        color: "#90EE90",
      },
    }),
    prisma.etiqueta.create({
      data: {
        nombre: "Pagó Anticipo",
        color: "#87CEEB",
      },
    }),
  ]);

  // Crear clientes con datos distribuidos en los últimos 6 meses
  const ahora = new Date();
  const clientes = [];

  for (let i = 0; i < NOMBRES_CLIENTES.length; i++) {
    const c = NOMBRES_CLIENTES[i];
    const etapaIdx = i % ETAPAS.length;
    const etapa = ETAPAS[etapaIdx];

    // Distribuir clientes en los últimos 6 meses
    const mesesAtras = Math.floor((i / NOMBRES_CLIENTES.length) * 6);
    const fechaCreacion = new Date(
      ahora.getFullYear(),
      ahora.getMonth() - mesesAtras,
      Math.floor(Math.random() * 28) + 1
    );

    const cliente = await prisma.cliente.create({
      data: {
        nombre: c.nombre,
        apellido: c.apellido,
        telefono: `33${Math.floor(Math.random() * 100000000)
          .toString()
          .padStart(8, "0")}`,
        telefonoWhatsApp: `525${Math.floor(Math.random() * 100000000)
          .toString()
          .padStart(8, "0")}`,
        correo: `${c.nombre.toLowerCase()}.${c.apellido.toLowerCase()}@email.com`,
        etapa: etapa,
        valor: (Math.floor(Math.random() * 10) + 1) * 5000,
        temperatura: TEMPERATURAS[Math.floor(Math.random() * 3)],
        objecion: OBJECIONES[Math.floor(Math.random() * 4)],
        origen: ORIGENES[Math.floor(Math.random() * ORIGENES.length)],
        canal: ORIGENES[Math.floor(Math.random() * ORIGENES.length)],
        estado: "ACTIVO",
        vendedorId: i % 2 === 0 ? vendedor1.id : vendedor2.id,
        proximaAccion: "Contactar para seguimiento",
        proximaAccionFecha: new Date(
          ahora.getTime() + (Math.random() * 3 - 1) * 24 * 60 * 60 * 1000
        ),
        createdAt: fechaCreacion,
      },
    });

    clientes.push(cliente);

    // Agregar al historial
    await prisma.historial.create({
      data: {
        clienteId: cliente.id,
        tipo: "CREACION",
        descripcion: "Cliente creado",
        detalles: "Seed inicial de datos",
        createdBy: admin.id,
        createdAt: fechaCreacion,
      },
    });

    // Agregar pagos según etapa
    if (
      etapa === "PROPUESTA_ENVIADA" ||
      (etapa === "CITA_AGENDADA" && Math.random() > 0.5)
    ) {
      const estaPagado = Math.random() > 0.4;
      await prisma.pago.create({
        data: {
          clienteId: cliente.id,
          vendedorId: cliente.vendedorId,
          monto: cliente.valor,
          metodo: ["Transferencia", "Tarjeta", "Stripe"][
            Math.floor(Math.random() * 3)
          ],
          estatus: estaPagado ? "PAGADO" : "PENDIENTE",
          fechaPago: estaPagado ? fechaCreacion : null,
          fechaVencimiento: new Date(
            fechaCreacion.getTime() + 30 * 24 * 60 * 60 * 1000
          ),
          concepto: "Conferencia / Curso",
          folio: `F${Math.floor(Math.random() * 10000)}`,
          createdAt: fechaCreacion,
        },
      });
    }
  }

  // Agregar 2 clientes GANADOS
  for (let i = 0; i < 2; i++) {
    const c = NOMBRES_CLIENTES[i];
    const fechaGanado = new Date(
      ahora.getFullYear(),
      ahora.getMonth() - Math.floor(Math.random() * 3),
      Math.floor(Math.random() * 28) + 1
    );

    const clienteGanado = await prisma.cliente.create({
      data: {
        nombre: `${c.nombre}-Ganado`,
        apellido: c.apellido,
        telefono: `55${Math.floor(Math.random() * 100000000)
          .toString()
          .padStart(8, "0")}`,
        correo: `ganado${i}@email.com`,
        etapa: "PROPUESTA_ENVIADA",
        valor: 25000,
        temperatura: "🔥",
        origen: "Landing",
        estado: "GANADO",
        vendedorId: vendedor1.id,
        createdAt: fechaGanado,
      },
    });

    // Registrar pago
    await prisma.pago.create({
      data: {
        clienteId: clienteGanado.id,
        vendedorId: vendedor1.id,
        monto: 25000,
        metodo: "Transferencia",
        estatus: "PAGADO",
        fechaPago: fechaGanado,
        concepto: "Conferencia",
        folio: `F${1000 + i}`,
        createdAt: fechaGanado,
      },
    });
  }

  // Agregar 1 cliente PERDIDO
  const clientePerdido = await prisma.cliente.create({
    data: {
      nombre: "ClientePerdido",
      apellido: "Ejemplo",
      telefono: "5555555555",
      correo: "perdido@email.com",
      etapa: "PROPUESTA_ENVIADA",
      valor: 15000,
      temperatura: "🔵",
      origen: "Facebook",
      estado: "PERDIDO",
      vendedorId: vendedor2.id,
      createdAt: new Date(ahora.getFullYear(), ahora.getMonth() - 2),
    },
  });

  // Crear plantillas de ejemplo para vendedor1
  await prisma.plantilla.create({
    data: {
      usuarioId: vendedor1.id,
      nombre: "Presentación Inicial",
      tipo: "PRESENTACION",
      contenido:
        "Hola {nombre}, ¿cómo estás? Te escribo porque vimos tu interés. Me gustaría platicarte cómo podemos ayudarte. ¿Te late si agendamos una llamada?",
      esEstrella: true,
    },
  });

  await prisma.plantilla.create({
    data: {
      usuarioId: vendedor1.id,
      nombre: "Cierre de Venta",
      tipo: "CIERRE",
      contenido:
        "¡{nombre}! Listo para cerrar. Te paso el monto: ${valor}. Meses sin intereses disponibles. ¿Lo dejamos cerrado hoy?",
      esEstrella: true,
    },
  });

  await prisma.plantilla.create({
    data: {
      usuarioId: vendedor2.id,
      nombre: "Reactivación",
      tipo: "REACTIVACION",
      contenido:
        "{nombre}, hace tiempo no nos vemos. Tenemos una promoción especial para ti. ¿Te interesa? Cuéntame",
    },
  });

  console.log("✅ Seed completado exitosamente!");
  console.log(`\n📊 Datos creados:`);
  console.log(`   • Admin: admin@thalia.mx / Admin123!`);
  console.log(`   • Vendedor 1: maria@thalia.mx / Vendor123!`);
  console.log(`   • Vendedor 2: carlos@thalia.mx / Vendor123!`);
  console.log(`   • ${clientes.length + 3} Clientes (activos, ganados, perdidos)`);
  console.log(`   • 3 Etiquetas y 3 Plantillas de ejemplo`);
}

main()
  .catch((e) => {
    console.error("❌ Error en seed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
