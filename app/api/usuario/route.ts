import { NextRequest, NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";
import db from "@/lib/db";

export async function GET(req: NextRequest) {
  try {
    const token = await getToken({ req, secret: process.env.AUTH_SECRET });

    if (!token) {
      return NextResponse.json({ error: "No autorizado" }, { status: 401 });
    }

    const usuario = await db.usuario.findUnique({
      where: { id: token.sub as string },
      select: {
        id: true,
        email: true,
        nombre: true,
        apellido: true,
        role: true,
        tema: true,
        onboardingCompletado: true,
      },
    });

    if (!usuario) {
      return NextResponse.json(
        { error: "Usuario no encontrado" },
        { status: 404 }
      );
    }

    return NextResponse.json(usuario);
  } catch (error) {
    console.error("Error fetching usuario:", error);
    return NextResponse.json(
      { error: "Error al cargar usuario" },
      { status: 500 }
    );
  }
}
