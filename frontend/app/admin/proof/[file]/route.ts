import { readFile } from "fs/promises";
import { isAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(_request: Request, { params }: { params: Promise<{ file: string }> }) {
    if (!(await isAdmin())) return new Response("TIdak diizikan", {status: 401 });

    const { file } = await params;
    const payment = await prisma.payment.findFirst({ where: { proofUrl: file } });
    if(!payment) return new Response("Bukti tidak ditemukan.", {status: 404});

    const image = await readFile(`private-uploads/${file}`);
    const contentType = file.endsWith(".png") ? "image/png" : "image/jpeg";

    return new Response(image, { headers: { "content-Type": contentType } });
}