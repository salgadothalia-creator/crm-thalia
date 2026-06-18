import { NextRequest, NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";
import db from "@/lib/db";
import { z } from "zod";

const CrearPagoSchema = z.object({
  clienteId: z.string(),
  monto: z.number().min(0),
  metodo: z.string(),
  estatus: z.string().default("PENDIENTE"),
  fechaPago: z.string().optional(),
  fechaVencimiento: z.string().optional(),
  concepto: z.string().optional(),
});

export async function POST(req: NextRequest) {
  try {
    const token = await getToken({ req, secret: process.env.AUTH_SECRET });

    if (!token) {
      return NextResponse.json({ error: "No autorizado" }, { status: 401 });
    }

    const body = await req.json();
    const datos = CrearPagoSchema.parse(body);

    // Verificar que el cliente existe y pertenece al vendedor (o ser admin)
    const cliente = await db.cliente.findUnique({
      where: { id: datos.clienteId },
    });

    if (!cliente) {
      return NextResponse.json(
        { error: "Cliente no encontrado" },
        { status: 404 }
      );
    }

    if (
      token.role !== "ADMIN" &&
      cliente.vendedorId !== (token.sub as string)
    ) {
      return NextResponse.json(
        { error: "No tienes permiso para este cliente" },
        { status: 403 }
      );
    }

    const pago = await db.pago.create({
      data: {
        clienteId: datos.clienteId,
        vendedorId: token.sub as string,
        monto: datos.monto,
        metodo: datos.metodo,
        estatus: datos.estatus,
        fechaPago: datos.fechaPago ? new Date(datos.fechaPago) : null,
        fechaVencimiento: datos.fechaVencimiento
          ? new Date(datos.fechaVencimiento)
          : null,
        concepto: datos.concepto,
      },
      include: { cliente: true, vendedor: true },
    });

    // Registrar en historial
    await db.historial.create({
      data: {
        clienteId: cliente.id,
        tipo: "PAGO_REGISTRADO",
        descripcion: `Pago registrado: $${datos.monto} - ${datos.metodo}`,
        createdBy: token.sub as string,
      },
    });

    return NextResponse.json(pago, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Datos inválidos" },
        { status: 400 }
      );
    }

    console.error("Error crear pago:", error);
    return NextResponse.json(
      { error: "Error al crear pago" },
      { status: 500 }
    );
  }
}
