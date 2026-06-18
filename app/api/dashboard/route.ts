import { getToken } from "next-auth/jwt";
import { getDashboardData } from "@/lib/db-queries";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  try {
    const token = await getToken({ req, secret: process.env.AUTH_SECRET });

    if (!token) {
      return NextResponse.json(
        { error: "No autorizado" },
        { status: 401 }
      );
    }

    // Los vendedores solo ven sus datos; admin ve todos
    const usuarioId = token.role === "ADMIN" ? undefined : (token.sub as string);

    const datos = await getDashboardData(usuarioId);

    return NextResponse.json(datos);
  } catch (error) {
    console.error("Error en dashboard:", error);
    return NextResponse.json(
      { error: "Error al obtener datos del dashboard" },
      { status: 500 }
    );
  }
}
