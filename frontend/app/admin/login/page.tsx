"use client";

import { useActionState } from "react";
import { login } from "./actions";

export default function LoginPage() {
    const [error, formAction, isPending] = useActionState(login, null);
    return (
        <main className="page-container">
            <h1>Login Admin</h1>

            <form className="booking-form" action={formAction}>
                <input name="username" placeholder="Username" required />
                <input name="password" type="password" placeholder="Password admin" required />
                <button type="submit" className="button-primary" disabled={isPending}>
                    masuk
                </button>
            </form>

            {error && <p role="alert">{error}</p>}
        </main>
    )
}