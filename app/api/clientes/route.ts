import { getToken } from "next-auth/jwt";
import { getClientes } from "@/lib/db-queries";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  try {
    const token = await getToken({ req, secret: process.env.AUTH_SECRET });

    if (!token) {
      return NextResponse.json({ error: "No autorizado" }, { status: 401 });
    }

    const url = new URL(req.url);
    const etapa = url.searchParams.get("etapa") || undefined;
    const estado = url.searchParams.get("estado") || undefined;
    const temperatura = url.searchParams.get("temperatura") || undefined;
    const skip = parseInt(url.searchParams.get("skip") || "0");
    const take = parseInt(url.searchParams.get("take") || "25");

    const usuarioId = token.role === "ADMIN" ? undefined : (token.sub as string);

    const { clientes, total } = await getClientes(usuarioId, {
      etapa,
      estado,
      temperatura,
      skip,
      take,
    });

    return NextResponse.json({ clientes, total });
  } catch (error) {
    console.error("Error en clientes:", error);
    return NextResponse.json(
      { error: "Error al obtener clientes" },
      { status: 500 }
    );
  }
}
