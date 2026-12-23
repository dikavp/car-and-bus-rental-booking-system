"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { createSessionToken, SESSION_COOKIE } from "@/lib/auth";

export async function login(_previousError: string | null, formData: FormData) {
 if(formData.get("password") !== process.env.ADMIN_PASSWORD){
    return "Password salah.";
 }   
 const cookieStore = await cookies();
 cookieStore.set(SESSION_COOKIE, createSessionToken(),{
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60*60*8, // 28800 detik = 8 jam (masa berlaku token)
 });
 redirect("/admin");
}