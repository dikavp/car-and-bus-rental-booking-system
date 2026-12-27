export async function createPaymentLink(orderId: string, amount: number, minutes: number): Promise<string> {
    const auth = Buffer.from(`${process.env.MIDTRANS_SERVER_KEY}:`).toString("base64");

    const response = await fetch("https://api.sandbox.midtrans.com/v1/payment-links", {
        method: "POST",
        headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
            Authorization: `Basic ${auth}`,
        },
        body: JSON.stringify({
            transaction_details: { order_id: orderId, gross_amount: amount },
            usage_limit: 1,
            expiry: { duration: minutes, unit: "minutes" },
            callbacks: {finish: "http://localhost:3000/cek-booking"}
        }),
    });

    if (!response.ok) throw new Error(`Midtrans gagal: ${response.status} ${await response.text()}`);

    return (await response.json()).payment_url;
}

export async function createSnapToken(
    orderId: string,
    amount: number,
    customer: { first_name: string; phone: string; email?: string },
    minutes: number,
): Promise<string> {
    const auth = Buffer.from(`${process.env.MIDTRANS_SERVER_KEY}:`).toString("base64");
    const response = await fetch("https://app.sandbox.midtrans.com/snap/v1/transactions", {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json", Authorization: `Basic ${auth}` },
        body: JSON.stringify({
            transaction_details: { order_id: orderId, gross_amount: amount },
            customer_details: customer,
            expiry: { duration: minutes, unit: "minutes" },
            callbacks: { finish: "http://localhost:3000/cek-booking" },
        }),
    });
    if (!response.ok) throw new Error(`Snap gagal: ${response.status} ${await response.text()}`);
    return (await response.json()).redirect_url;
}

export async function isSnapPaid(orderId: string, amount: number) {
    const auth = Buffer.from(`${process.env.MIDTRANS_SERVER_KEY}:`).toString("base64");
    const response = await fetch(`https://api.sandbox.midtrans.com/v2/${orderId}/status`, {
        headers: { Accept: "application/json", Authorization: `Basic ${auth}` },
        cache: "no-store",
    });
    if (!response.ok) throw new Error(`Cek status gagal: ${response.status}`);
    const data = await response.json();
    return ["settlement", "capture"].includes(data.transaction_status) && Number(data.gross_amount) === amount;
}