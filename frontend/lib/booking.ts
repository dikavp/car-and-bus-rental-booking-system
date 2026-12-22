const MS_PER_DAY = 24*60*60*1000;

export function validationRentalDates(startDate: string, endDate: string, today:string){
    if (startDate < today) return "Tanggal mulai sudah lewat.";
    if (startDate > endDate) return "Tanggal selesai tidak boleh sebelum tanggal mulai.";
    return null;
}

export function calculateTotalPrice(startDate: string, endDate: string, pricePerDay: number) {
    const rentalDays = (Date.parse(endDate) - Date.parse(startDate)) / MS_PER_DAY + 1
    return rentalDays * pricePerDay
}