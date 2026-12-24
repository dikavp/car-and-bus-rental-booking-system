import { BookingStatus } from "@prisma/client";

export const STATUS_LABELS: Record<BookingStatus, string> = {
    PENDING_PAYMENT: "Menunggu pembayaran",
    WAITING_CONFIRMATION: "Menunggu konfirmasi",
    CONFIRMED: "Dikonfirmasi",
    REJECTED: "Ditolak",
    CANCELLED: "Dibatalkan",
    COMPLETED: "Selesai",
};