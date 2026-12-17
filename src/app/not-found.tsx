import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SlashMark } from "@/components/ui/Logo";

export const metadata: Metadata = {
    title: "Nie ma takiej strony (404)",
    robots: { index: false, follow: true },
};

export default function NotFound() {
    return (
        <main className="relative isolate flex min-h-svh items-center overflow-hidden pt-28 pb-20">
            <div className="grid-floor absolute inset-0 -z-10" aria-hidden="true" />
            <SlashMark
                mono
                className="pointer-events-none absolute -right-[10%] top-1/2 -z-10 h-[120%] w-auto -translate-y-1/2 text-accent/[0.08]"
            />
            <div className="shell">
                <p className="numeral text-[clamp(7rem,22vw,16rem)] text-accent-ink">404</p>
                <h1 className="display display-lg mt-4 max-w-3xl">Tej strony tu nie ma.</h1>
                <p className="lead mt-6 max-w-xl">
                    Adres mógł się zmienić albo w linku jest literówka. Wszystko, czego szukasz, znajdziesz od
                    strony głównej.
                </p>
                <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                    <Link href="/" className="btn btn-primary">
                        Wróć na stronę główną
                        <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                    </Link>
                    <Link href="/realizacje" className="btn btn-ghost">
                        Zobacz realizacje
                    </Link>
                </div>
            </div>
        </main>
    );
}
