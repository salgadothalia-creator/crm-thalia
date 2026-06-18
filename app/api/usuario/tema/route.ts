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
      select: { tema: true },
    });

    if (!usuario) {
      return NextResponse.json(
        { error: "Usuario no encontrado" },
        { status: 404 }
      );
    }

    return NextResponse.json({ tema: usuario.tema });
  } catch (error) {
    console.error("Error fetching tema:", error);
    return NextResponse.json(
      { error: "Error al cargar tema" },
      { status: 500 }
    );
  }
}

export async function PUT(req: NextRequest) {
  try {
    const token = await getToken({ req, secret: process.env.AUTH_SECRET });

    if (!token) {
      return NextResponse.json({ error: "No autorizado" }, { status: 401 });
    }

    const { tema } = await req.json();

    if (!["CLARO", "OSCURO", "AUTOMATICO"].includes(tema)) {
      return NextResponse.json(
        { error: "Tema inválido" },
        { status: 400 }
      );
    }

    const usuario = await db.usuario.update({
      where: { id: token.sub as string },
      data: { tema },
      select: { tema: true },
    });

    return NextResponse.json({ tema: usuario.tema });
  } catch (error) {
    console.error("Error updating tema:", error);
    return NextResponse.json(
      { error: "Error al actualizar tema" },
      { status: 500 }
    );
  }
}
