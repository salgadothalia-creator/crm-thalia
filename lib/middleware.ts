import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";

// Roles permitidos por ruta
const rutasProtegidas: Record<string, string[]> = {
  "/api/admin/": ["ADMIN"],
  "/api/clientes": ["ADMIN", "VENDEDOR"],
  "/api/pagos": ["ADMIN", "VENDEDOR"],
  "/api/citas": ["ADMIN", "VENDEDOR"],
  "/dashboard": ["ADMIN", "VENDEDOR"],
  "/clientes": ["ADMIN", "VENDEDOR"],
  "/embudo": ["ADMIN", "VENDEDOR"],
  "/pagos": ["ADMIN", "VENDEDOR"],
  "/agenda": ["ADMIN", "VENDEDOR"],
  "/seguimiento": ["ADMIN", "VENDEDOR"],
};

export async function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  // Rutas públicas
  if (pathname === "/" || pathname === "/login" || pathname.startsWith("/landing")) {
    return NextResponse.next();
  }

  // Obtener token
  const token = await getToken({ req: request, secret: process.env.AUTH_SECRET });

  // Si no hay token y trata de acceder a ruta protegida, redirect a login
  if (!token) {
    if (pathname.startsWith("/api/")) {
      return NextResponse.json({ error: "No autorizado" }, { status: 401 });
    }
    return NextResponse.redirect(new URL("/login", request.url));
  }

  // Verificar roles
  const roleRequerido = Object.entries(rutasProtegidas).find(([ruta]) =>
    pathname.startsWith(ruta)
  );

  if (roleRequerido) {
    const [_, rolesPermitidos] = roleRequerido;
    if (!rolesPermitidos.includes((token.role as string) || "VENDEDOR")) {
      if (pathname.startsWith("/api/")) {
        return NextResponse.json(
          { error: "Permiso denegado" },
          { status: 403 }
        );
      }
      return NextResponse.redirect(new URL("/dashboard", request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico).*)",
  ],
};
