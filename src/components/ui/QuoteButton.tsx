"use client";

import React from "react";
import Link from "next/link";

export const QUOTE_EVENT = "quote:open";

/**
 * Otwiera okno szybkiej wyceny. Bez JavaScriptu działa jak zwykły link do sekcji kontaktu.
 */
export default function QuoteButton({
    children,
    className = "btn btn-primary",
    onOpen,
}: {
    children: React.ReactNode;
    className?: string;
    onOpen?: () => void;
}) {
    return (
        <Link
            href="/#kontakt"
            prefetch={false}
            className={className}
            aria-haspopup="dialog"
            onClick={(event) => {
                event.preventDefault();
                onOpen?.();
                window.dispatchEvent(new CustomEvent(QUOTE_EVENT));
            }}
        >
            {children}
        </Link>
    );
}
