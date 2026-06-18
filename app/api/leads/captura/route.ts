import { NextRequest, NextResponse } from "next/server";
import db from "@/lib/db";
import { z } from "zod";

const CapturaSchema = z.object({
  nombre: z.string().min(2),
  email: z.string().email().optional(),
  telefono: z.string().min(10),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const datos = CapturaSchema.parse(body);

    // Extraer nombre y apellido
    const [nombre, ...apellidoParts] = datos.nombre.split(" ");
    const apellido = apellidoParts.join(" ") || "";

    // Crear cliente como "Nuevo" desde landing
    const cliente = await db.cliente.create({
      data: {
        nombre,
        apellido,
        telefono: datos.telefono,
        telefonoWhatsApp: datos.telefono,
        correo: datos.email,
        etapa: "NUEVO",
        estado: "ACTIVO",
        origen: "Landing",
        canal: "Landing",
        valor: 0,
        temperatura: "🔵",
        vendedorId: await obtenerVendedorDisponible(),
        proximaAccion: "Contactar dentro de 24h",
        proximaAccionFecha: new Date(new Date().getTime() + 24 * 60 * 60 * 1000),
      },
    });

    // Registrar en historial
    await db.historial.create({
      data: {
        clienteId: cliente.id,
        tipo: "CAPTURA_LANDING",
        descripcion: "Lead capturado desde landing pública",
        createdBy: "sistema",
      },
    });

    return NextResponse.json(
      {
        success: true,
        clienteId: cliente.id,
        message: "Lead capturado correctamente",
      },
      { status: 201 }
    );
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Datos inválidos" },
        { status: 400 }
      );
    }

    console.error("Error captura:", error);
    return NextResponse.json(
      { error: "Error al capturar lead" },
      { status: 500 }
    );
  }
}

// Asignar a vendedor con menos clientes
async function obtenerVendedorDisponible() {
  const vendedores = await db.usuario.findMany({
    where: { role: "VENDEDOR", estado: "ACTIVO" },
    include: { clientesAsignados: true },
  });

  if (vendedores.length === 0) {
    // Si no hay vendedores, crear uno por defecto
    const vendedor = await db.usuario.findFirst({
      where: { email: "maria@thalia.mx" },
    });
    return vendedor?.id || "default";
  }

  // Retornar vendedor con menos clientes
  const vendedorMenos = vendedores.reduce((prev, current) =>
    prev.clientesAsignados.length < current.clientesAsignados.length
      ? prev
      : current
  );

  return vendedorMenos.id;
}
