import { getToken } from "next-auth/jwt";
import { getClienteDetalle } from "@/lib/db-queries";
import db from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const token = await getToken({ req, secret: process.env.AUTH_SECRET });
    if (!token) return NextResponse.json({ error: "No autorizado" }, { status: 401 });

    const { id } = await params;
    const cliente = await getClienteDetalle(id);

    if (!cliente) {
      return NextResponse.json({ error: "Cliente no encontrado" }, { status: 404 });
    }

    // Vendedor solo ve sus clientes
    if (token.role !== "ADMIN" && cliente.vendedorId !== token.sub) {
      return NextResponse.json({ error: "Permiso denegado" }, { status: 403 });
    }

    return NextResponse.json(cliente);
  } catch (error) {
    console.error("Error:", error);
    return NextResponse.json({ error: "Error al obtener cliente" }, { status: 500 });
  }
}

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const token = await getToken({ req, secret: process.env.AUTH_SECRET });
    if (!token) return NextResponse.json({ error: "No autorizado" }, { status: 401 });

    const { id } = await params;
    const body = await req.json();
    const cliente = await db.cliente.findUnique({ where: { id } });

    if (!cliente) {
      return NextResponse.json({ error: "Cliente no encontrado" }, { status: 404 });
    }

    if (token.role !== "ADMIN" && cliente.vendedorId !== token.sub) {
      return NextResponse.json({ error: "Permiso denegado" }, { status: 403 });
    }

    const actualizado = await db.cliente.update({
      where: { id },
      data: {
        nombre: body.nombre || cliente.nombre,
        apellido: body.apellido,
        telefono: body.telefono || cliente.telefono,
        correo: body.correo,
        etapa: body.etapa || cliente.etapa,
        valor: body.valor !== undefined ? body.valor : cliente.valor,
        temperatura: body.temperatura || cliente.temperatura,
        objecion: body.objecion,
        proximaAccion: body.proximaAccion,
        proximaAccionFecha: body.proximaAccionFecha ? new Date(body.proximaAccionFecha) : null,
      },
    });

    // Registrar en auditoría
    await db.registroAuditoria.create({
      data: {
        usuarioId: token.sub as string,
        accion: "EDITAR_CLIENTE",
        recursoTipo: "Cliente",
        recursoId: id,
        detalles: `Actualizado cliente ${cliente.nombre}`,
      },
    });

    return NextResponse.json(actualizado);
  } catch (error) {
    console.error("Error:", error);
    return NextResponse.json({ error: "Error al actualizar cliente" }, { status: 500 });
  }
}
