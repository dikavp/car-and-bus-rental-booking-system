"use client";

import Script from "next/script";
import { useRef } from "react";

export default function Turnstile({ onReady }: { onReady: (ready: boolean) => void }) {
    const box = useRef<HTMLDivElement>(null);

    return (
        <>
            <div ref={box} />
            <Script
                src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
                onReady={() => {
                    const turnstile = (window as any).turnstile;
                    if (box.current && !box.current.hasChildNodes()) {
                        turnstile.render(box.current, {
                            sitekey: process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY,
                            callback: () => onReady(true),
                            "expired-callback": () => onReady(false),
                        });
                    }
                }}
            />
        </>
    );
}