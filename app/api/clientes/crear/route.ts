import { NextRequest, NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";
import db from "@/lib/db";
import { z } from "zod";

const CrearClienteSchema = z.object({
  nombre: z.string().min(2),
  apellido: z.string().optional().default(""),
  telefono: z.string().min(10),
  correo: z.string().email().optional(),
  etapa: z.string().default("NUEVO"),
  valor: z.number().default(0),
  temperatura: z.string().default("🔵"),
  origen: z.string().default("Manual"),
  objecion: z.string().optional(),
});

export async function POST(req: NextRequest) {
  try {
    const token = await getToken({ req, secret: process.env.AUTH_SECRET });

    if (!token) {
      return NextResponse.json({ error: "No autorizado" }, { status: 401 });
    }

    const body = await req.json();
    const datos = CrearClienteSchema.parse(body);

    // Admin puede crear sin asignarse; vendedor se asigna a sí mismo
    const vendedorId =
      token.role === "ADMIN" && body.vendedorId
        ? body.vendedorId
        : (token.sub as string);

    const cliente = await db.cliente.create({
      data: {
        nombre: datos.nombre,
        apellido: datos.apellido,
        telefono: datos.telefono,
        telefonoWhatsApp: datos.telefono,
        correo: datos.correo,
        etapa: datos.etapa,
        valor: datos.valor,
        temperatura: datos.temperatura,
        origen: datos.origen,
        objecion: datos.objecion,
        estado: "ACTIVO",
        vendedorId,
        proximaAccion: "Contactar",
        proximaAccionFecha: new Date(
          new Date().getTime() + 24 * 60 * 60 * 1000
        ),
      },
      include: { vendedor: true },
    });

    // Registrar en historial
    await db.historial.create({
      data: {
        clienteId: cliente.id,
        tipo: "CREACION",
        descripcion: "Cliente creado manualmente",
        createdBy: token.sub as string,
      },
    });

    return NextResponse.json(cliente, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Datos inválidos" },
        { status: 400 }
      );
    }

    console.error("Error crear cliente:", error);
    return NextResponse.json(
      { error: "Error al crear cliente" },
      { status: 500 }
    );
  }
}
