import {PrismaClient, VehicleCategory } from "@prisma/client";
import { vehicles } from "@/lib/data";

const prisma = new PrismaClient();

const CATEGORY_MAP = {
    mobil: VehicleCategory.CAR,
    bus: VehicleCategory.BUS,
};

async function main() {
    for (const { id, category, ...vehicle} of vehicles){
        const data =  { ...vehicle, category:CATEGORY_MAP[category]}

        await prisma.vehicle.upsert({
            where:{ id: String(id) },
            update: data,
            create: { id: String(id), ...data}
        })
    }
}

main().finally(() => prisma.$disconnect)