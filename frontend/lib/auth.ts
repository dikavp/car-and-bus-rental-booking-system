import { createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";
import { prisma } from "@/lib/prisma";
import { connection } from "next/server";

export const SESSION_COOKIE = "admin_session";

function sign(data: string) {
  const secret = process.env.SESSION_SECRET;
  if (!secret) throw new Error("SESSION_SECRET belum diisi.");
  return createHmac("sha256", secret).update(data).digest("hex");
}

export function createSessionToken(userId: string) {
  const data = `${userId}.${Date.now() + 8 * 60 * 60 * 1000}`;
  return `${data}.${sign(data)}`;
}

export async function isAdmin() {
  await connection();
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token) return false;
  const [userId, expires, signature = ""] = token.split(".");
  const expected = Buffer.from(sign(`${userId}.${expires}`));
  const given = Buffer.from(signature);
  if (given.length !== expected.length || !timingSafeEqual(given, expected))
    return false;
  if (Date.now() > Number(expires)) return false;
  const user = await prisma.user.findUnique({ where: { id: userId } });
  return user?.role === "ADMIN";
}
