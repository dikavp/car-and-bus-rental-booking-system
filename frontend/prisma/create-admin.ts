import { PrismaClient } from "@prisma/client";
import { hashPassword } from "@/lib/password";

const prisma = new PrismaClient();

async function main() {
    const password = process.env.ADMIN_PASSWORD;
    if (!password || password.length < 8 ){
        throw new Error("ADMIN_PASSWORD di .env minimal 8 karakter.");
    }

    const passwordHash = hashPassword(password);
    await prisma.user.upsert({
        where: { username: "admin" },
        update: { passwordHash, role: "ADMIN" },
        create: { username: "admin", passwordHash, role: "ADMIN" },
    });
    console.log("Akun admin siap.")
}

main().finally(() => prisma.$disconnect());