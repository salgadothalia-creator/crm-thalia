import { NextRequest, NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";
import db from "@/lib/db";

export async function PUT(req: NextRequest) {
  try {
    const token = await getToken({ req, secret: process.env.AUTH_SECRET });

    if (!token) {
      return NextResponse.json({ error: "No autorizado" }, { status: 401 });
    }

    const { completado } = await req.json();

    const usuario = await db.usuario.update({
      where: { id: token.sub as string },
      data: { onboardingCompletado: completado === true },
      select: { onboardingCompletado: true },
    });

    return NextResponse.json({
      onboardingCompletado: usuario.onboardingCompletado,
    });
  } catch (error) {
    console.error("Error updating onboarding:", error);
    return NextResponse.json(
      { error: "Error al actualizar onboarding" },
      { status: 500 }
    );
  }
}
