"use client";

import Link from "next/link";
import { acceptCookies, useCookieConsent } from "@/lib/hooks";

export default function CookieBanner() {
    const accepted = useCookieConsent();

    if (accepted) return null;

    return (
        <div
            role="region"
            aria-label="Informacja o plikach cookies"
            className="fixed inset-x-3 bottom-3 z-[90] flex flex-col gap-4 rounded-lg border border-line-strong bg-raised p-5 shadow-[0_30px_80px_-30px_rgb(0_0_0/0.6)] sm:inset-x-auto sm:right-5 sm:bottom-5 sm:max-w-sm"
        >
            <p className="text-sm leading-relaxed text-ink-soft">
                Ta strona używa plików cookies do prawidłowego działania, m.in. kalendarza rezerwacji rozmów. Szczegóły
                w{" "}
                <Link href="/polityka-prywatnosci" className="link font-semibold text-ink">
                    Polityce Prywatności
                </Link>
                .
            </p>
            <button type="button" onClick={acceptCookies} className="btn btn-ink min-h-11 self-start px-5 py-2 text-sm">
                Akceptuję
            </button>
        </div>
    );
}
