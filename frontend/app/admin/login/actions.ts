"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { createSessionToken, SESSION_COOKIE } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { verifyPassword } from "@/lib/password";
import { isRateLimited } from "@/lib/rate-limit";

export async function login(_previousError: string | null, formData: FormData) {
  const username = String(formData.get("username") ?? "");
  const password = String(formData.get("password") ?? "");
  const user = await prisma.user.findUnique({ where: { username } });
  if (await isRateLimited("Login", 5, 15 * 60 * 1000)) {
    return "Terlalu banyak percobaan. Coba lagi 15 menit lagi.";
  }
  if (!user || !verifyPassword(password, user.passwordHash)) {
    return "Username atau password salah.";
  }
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, createSessionToken(user.id), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 8, // 28800 detik = 8 jam (masa berlaku token)
  });
  redirect("/admin");
}
