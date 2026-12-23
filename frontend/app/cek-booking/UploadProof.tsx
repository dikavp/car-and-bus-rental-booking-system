"use client";

import { useActionState } from "react";
import { uploadProof } from "./actions";

type uploadProofProps = {
    bookingCode: string;
    phone: string;
};

export default function UploadProof({ bookingCode, phone }: uploadProofProps){
    const [ result, formAction, isPending] = useActionState(
        async (_previous: string | null, formData: FormData) =>
            (await uploadProof(bookingCode, phone, formData)) ??
            "Bukti terkirim, menunggu konfirmasi admin.",
        null,
    );
    
    return (
        <form className="booking-form" action={formAction}>
            <label htmlFor="proof">Bukti transfer (JPG/PNG, maks. 90 KB)</label>
            <input id="proof" name="proof" type="file" accept="image/jpeg,image/png" required />
            <button type="submit"  className="button-primary" disabled={isPending}>
                Kirim Bukti
            </button>
            {result && <p role="status">{result}</p>}
        </form>
    );
}