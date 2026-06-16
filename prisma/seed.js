const { PrismaClient } = require("../node_modules/@prisma/client");
const bcryptjs = require("../node_modules/bcryptjs");

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Iniciando seed...");

  // Verificar si ya hay datos
  const countUsers = await prisma.usuario.count();
  if (countUsers > 0) {
    console.log(
      "⚠️  Base de datos no vacía. Abortando seed para no pisar datos reales."
    );
    process.exit(0);
  }

  // Crear usuarios
  const adminPassword = await bcryptjs.hash("Admin123!", 12);
  const vendedorPassword = await bcryptjs.hash("Vendedor123!", 12);

  const admin = await prisma.usuario.create({
    data: {
      email: "admin@thalia.mx",
      nombre: "Thalía",
      apellido: "Salgado",
      password: adminPassword,
      role:"ADMIN",
      estado: "ACTIVO",
      tema: "AUTOMATICO",
      onboardingCompletado: false,
    },
  });

  const vendedor = await prisma.usuario.create({
    data: {
      email: "vendedor@thalia.mx",
      nombre: "Pedro",
      apellido: "González",
      password: vendedorPassword,
      role:"VENDEDOR",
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
      nombreNegocio: "THALÍA SALGADO / Empowering Sellers",
      color: "#7cc2e8",
      moneda: "MXN",
      husoHorario: "America/Mexico_City",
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
      usuarioId: vendedor.id,
      metaMes: 150000,
      metaUnidad: "pesos",
    },
  });

  // Crear etiquetas base
  await Promise.all([
    prisma.etiqueta.create({
      data: { nombre: "VIP", color: "#FFD700" },
    }),
    prisma.etiqueta.create({
      data: { nombre: "Referido", color: "#90EE90" },
    }),
    prisma.etiqueta.create({
      data: { nombre: "Pagó Anticipo", color: "#87CEEB" },
    }),
  ]);

  console.log("✅ Seed completado!");
  console.log(`✅ Admin: admin@thalia.mx / Admin123!`);
  console.log(`✅ Vendedor: vendedor@thalia.mx / Vendedor123!`);
}

main()
  .catch((e) => {
    console.error("❌ Error:", e.message);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
