import NextAuth from "next-auth";
import { authConfig } from "@/lib/auth.config";

export const dynamic = "force-dynamic";

const handler = NextAuth(authConfig);

export const GET = handler;
export const POST = handler;
