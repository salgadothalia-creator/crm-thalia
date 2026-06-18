import { NextRequest, NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";
import db from "@/lib/db";

export async function GET(req: NextRequest) {
  try {
    const token = await getToken({ req, secret: process.env.AUTH_SECRET });

    if (!token) {
      return NextResponse.json({ error: "No autorizado" }, { status: 401 });
    }

    const estatus = req.nextUrl.searchParams.get("estatus");

    let whereClause: any = {
      eliminadoEn: null,
    };

    if (token.role === "VENDEDOR") {
      whereClause.vendedorId = token.sub as string;
    }

    if (estatus && estatus !== "TODOS") {
      whereClause.estatus = estatus;
    }

    const pagos = await db.pago.findMany({
      where: whereClause,
      include: {
        cliente: true,
        vendedor: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json(pagos);
  } catch (error) {
    console.error("Error fetching pagos:", error);
    return NextResponse.json(
      { error: "Error al cargar pagos" },
      { status: 500 }
    );
  }
}
