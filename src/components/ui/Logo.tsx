import Link from "next/link";
import { ILogoProps } from "@/types/logo";

/** Znak "//" — dwa równoległoboki z logo. Pierwszy bierze kolor tekstu, drugi szmaragd. */
export function SlashMark({ className = "", mono = false }: { className?: string; mono?: boolean }) {
    return (
        <svg viewBox="0 0 65 45" className={className} aria-hidden="true" focusable="false">
            <path d="M0 45 25 0h15L15 45Z" fill="currentColor" />
            <path d="M25 45 50 0h15L40 45Z" fill={mono ? "currentColor" : "var(--accent)"} />
        </svg>
    );
}

export default function Logo({ className = "" }: ILogoProps) {
    return (
        <Link
            href="/"
            aria-label="Automatyzuj.it — strona główna"
            className={`group inline-flex items-center gap-2.5 text-ink ${className}`}
        >
            <SlashMark className="h-6 w-auto transition-transform duration-500 ease-out-expo group-hover:-skew-x-6" />
            <span className="text-[1.3rem] font-extrabold leading-none tracking-[-0.045em] [font-stretch:108%]">
                Automatyzuj<span className="text-accent-ink">.it</span>
            </span>
        </Link>
    );
}
