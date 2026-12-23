import { createHmac } from "crypto";
import { cookies } from "next/headers";

export const SESSION_COOKIE = "admin_session";

export function createSessionToken(){
    const password = process.env.ADMIN_PASSWORD;
    if (!password) throw new Error("ADMIN_PASSWORD belum diisi.")
    return createHmac ("sha256", password).update("admin").digest("hex");
}

export async function isAdmin() {
    const cookieStore = await cookies();
    return cookieStore.get(SESSION_COOKIE)?.value === createSessionToken();
}