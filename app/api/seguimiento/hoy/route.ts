import { getToken } from "next-auth/jwt";
import { getClientesPorContactar } from "@/lib/db-queries";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  try {
    const token = await getToken({ req, secret: process.env.AUTH_SECRET });

    if (!token) {
      return NextResponse.json({ error: "No autorizado" }, { status: 401 });
    }

    const usuarioId = token.sub as string;
    const clientes = await getClientesPorContactar(usuarioId);

    return NextResponse.json(clientes);
  } catch (error) {
    console.error("Error en seguimiento:", error);
    return NextResponse.json(
      { error: "Error al obtener clientes para contactar" },
      { status: 500 }
    );
  }
}
