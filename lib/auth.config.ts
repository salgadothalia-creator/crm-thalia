import Credentials from "next-auth/providers/credentials";
import bcryptjs from "bcryptjs";
import { z } from "zod";
import db from "@/lib/db";

const LoginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

export const authConfig = {
  session: {
    strategy: "jwt" as const,
    maxAge: 7 * 24 * 60 * 60,
  },
  pages: {
    signIn: "/login",
  },
  providers: [
    Credentials({
      name: "Credentials",
      credentials: {
        email: { label: "Correo", type: "email" },
        password: { label: "Contraseña", type: "password" },
      },
      async authorize(credentials) {
        try {
          const parsed = LoginSchema.safeParse(credentials);
          if (!parsed.success) return null;

          const { email, password } = parsed.data;
          const user = await db.usuario.findUnique({
            where: { email },
            select: {
              id: true,
              email: true,
              nombre: true,
              password: true,
              estado: true,
            },
          });

          if (!user || user.estado !== "ACTIVO") return null;

          const match = await bcryptjs.compare(password, user.password);
          if (!match) return null;

          return {
            id: user.id,
            email: user.email,
            name: user.nombre,
          };
        } catch (error) {
          console.error("Auth error:", error);
          return null;
        }
      },
    }),
  ],
};
