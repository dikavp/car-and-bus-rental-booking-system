export type Vehicle = {
    id: number;
    name: string;
    category: "mobil" | "bus";
    capacity: number;
    price: number;
    description: string;
}

export const vehicles: Vehicle [] = [
    {
        id: 1,
        name: "Toyota Avanza",
        category: "mobil",
        capacity: 7,
        price: 350000,
        description: "Mobil keluarga untuk perjalanan nyaman.",
    },
    {
        id: 2,
        name: "Toyota Innova",
        category: "mobil",
        capacity: 7,
        price: 500000,
        description: "Kendaraan nyaman untuk perjalanan jauh.",
    },
    {
        id: 3,
        name: "Medium Bus",
        category: "bus",
        capacity: 31,
        price: 1500000,
        description: "Bus untuk perjalanan rombongan.",
    },
];