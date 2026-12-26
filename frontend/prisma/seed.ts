import {PrismaClient, VehicleCategory } from "@prisma/client";
import { vehicles } from "@/lib/data";

const prisma = new PrismaClient();

const CATEGORY_MAP = {
    mobil: VehicleCategory.CAR,
    bus: VehicleCategory.BUS,
};

const BUS_ID = "3";
const SCHEDULE_DAYS = 7;
const MS_PER_DAY = 24 * 60 * 60 * 1000;
const ROUTES = [
    { code: "PNG-SBY", origin: "Ponorogo", destination: "Surabaya", departure: "08:00", arrival: "13:00", price: 100000 },
    { code: "SBY-PNG", origin: "Surabaya", destination: "Ponorogo", departure: "15:00", arrival: "20:00", price: 100000 },
    { code: "PNG-MLG", origin: "Ponorogo", destination: "Malang", departure: "09:00", arrival: "14:00", price: 110000 },
];


function createSeatNumber(capacity: number){
    return Array.from({ length: capacity }, (_,  i) => `${Math.floor(i/4) + 1}${"ABCD" [i%4]}`);
}

async function seedSchedules() {
    const bus = await prisma.vehicle.findUniqueOrThrow({ where: { id: BUS_ID } });
    const seats = createSeatNumber(bus.capacity).map((seatNumber) => ({ seatNumber }));
    
    for(const route of ROUTES){
        for (let day = 1; day <= SCHEDULE_DAYS; day++) {
            const date = new Date(Date.now() + day * MS_PER_DAY).toLocaleDateString("en-CA", {
                timeZone: "Asia/Jakarta",
            });
            const id = `${route.code}-${date}`;

            await prisma.busSchedule.upsert({
            where: { id },
            update: {},
            create: {
                id,
                vehicleId: bus.id,
                origin: route.origin,
                destination: route.destination,
                departureAt: new Date(`${date}T${route.departure}:00+07:00`),
                arrivalAt: new Date(`${date}T${route.arrival}:00+07:00`),
                ticketPrice: route.price,
                seats: { create: seats },
                },
            });
    }    }
}

async function main() {
    for (const { id, category, ...vehicle} of vehicles){
        const data =  { ...vehicle, category:CATEGORY_MAP[category]}

        await prisma.vehicle.upsert({
            where:{ id: String(id) },
            update: data,
            create: { id: String(id), ...data}
        })
    }
    await seedSchedules();
}

main().finally(() => prisma.$disconnect)