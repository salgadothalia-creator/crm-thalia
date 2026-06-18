import { getToken } from "next-auth/jwt";
import { getEmbudoPorEtapa } from "@/lib/db-queries";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  try {
    const token = await getToken({ req, secret: process.env.AUTH_SECRET });

    if (!token) {
      return NextResponse.json({ error: "No autorizado" }, { status: 401 });
    }

    const usuarioId = token.role === "ADMIN" ? undefined : (token.sub as string);

    const embudo = await getEmbudoPorEtapa(usuarioId);

    return NextResponse.json(embudo);
  } catch (error) {
    console.error("Error en embudo:", error);
    return NextResponse.json(
      { error: "Error al obtener embudo" },
      { status: 500 }
    );
  }
}
