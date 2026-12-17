"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Phone } from "lucide-react";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import QuoteButton from "@/components/ui/QuoteButton";
import Logo from "@/components/ui/Logo";
import { navLinks } from "@/content/navbar";
import { siteConfig, telHref } from "@/config/site";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 24);
        window.addEventListener("scroll", onScroll, { passive: true });
        const frame = requestAnimationFrame(onScroll);
        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener("scroll", onScroll);
        };
    }, []);

    useEffect(() => {
        if (!isOpen) return;
        const previous = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        const onKey = (event: KeyboardEvent) => {
            if (event.key === "Escape") setIsOpen(false);
        };
        const mql = window.matchMedia("(min-width: 64rem)");
        const onWide = () => mql.matches && setIsOpen(false);
        window.addEventListener("keydown", onKey);
        mql.addEventListener("change", onWide);
        return () => {
            document.body.style.overflow = previous;
            window.removeEventListener("keydown", onKey);
            mql.removeEventListener("change", onWide);
        };
    }, [isOpen]);

    const solid = scrolled || isOpen;

    return (
        <header className="fixed inset-x-0 top-0 z-50">
            <div
                className={`border-b transition-[background-color,border-color,backdrop-filter] duration-500 ${
                    solid ? "border-line bg-bg/80 backdrop-blur-xl" : "border-transparent bg-transparent"
                }`}
            >
                <div className="shell flex h-[4.5rem] items-center justify-between gap-4">
                    <Logo />

                    <nav aria-label="Główna nawigacja" className="hidden items-center gap-8 lg:flex">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="link-quiet text-[0.95rem] font-semibold text-ink-soft transition-colors hover:text-ink"
                            >
                                {link.name}
                            </Link>
                        ))}
                    </nav>

                    <div className="flex items-center gap-1 sm:gap-2">
                        <a
                            href={telHref}
                            className="mr-2 hidden items-center gap-2 text-[0.95rem] font-semibold text-ink-soft transition-colors hover:text-ink xl:inline-flex"
                        >
                            <Phone className="h-4 w-4 text-accent-ink" aria-hidden="true" />
                            {siteConfig.contact.phone}
                        </a>
                        <ThemeToggle />
                        <QuoteButton className="btn btn-primary hidden min-h-11 px-5 py-2 text-[0.95rem] sm:inline-flex">
                            Darmowa wycena
                        </QuoteButton>
                        <button
                            type="button"
                            onClick={() => setIsOpen((open) => !open)}
                            aria-expanded={isOpen}
                            aria-controls="mobile-menu"
                            aria-label={isOpen ? "Zamknij menu" : "Otwórz menu"}
                            className="relative grid h-11 w-11 place-items-center rounded-full text-ink transition-colors hover:bg-ink/8 lg:hidden"
                        >
                            {/* Dwie kreski, które po otwarciu krzyżują się w X */}
                            <span
                                className={`absolute h-0.5 w-6 bg-current transition-transform duration-500 ease-out-expo ${
                                    isOpen ? "rotate-45" : "-translate-y-1.5"
                                }`}
                            />
                            <span
                                className={`absolute h-0.5 w-6 bg-current transition-transform duration-500 ease-out-expo ${
                                    isOpen ? "-rotate-45" : "translate-y-1.5"
                                }`}
                            />
                        </button>
                    </div>
                </div>
            </div>

            <div
                id="mobile-menu"
                inert={!isOpen}
                className={`fixed inset-x-0 top-[4.5rem] bottom-0 overflow-y-auto bg-bg transition-[opacity,visibility] duration-300 lg:hidden ${
                    isOpen ? "visible opacity-100" : "invisible opacity-0"
                }`}
            >
                <div className="shell flex min-h-full flex-col justify-between gap-10 pt-8 pb-10">
                    <nav aria-label="Menu mobilne">
                        <ul>
                            {navLinks.map((link, index) => (
                                <li key={link.name} className="overflow-hidden border-b border-line">
                                    <Link
                                        href={link.href}
                                        onClick={() => setIsOpen(false)}
                                        style={{ transitionDelay: isOpen ? `${index * 45 + 60}ms` : "0ms" }}
                                        className={`display flex items-baseline justify-between py-4 text-[2.1rem] transition-transform duration-700 ease-out-expo ${
                                            isOpen ? "translate-y-0" : "translate-y-full"
                                        }`}
                                    >
                                        {link.name}
                                        <ArrowUpRight className="h-5 w-5 self-center text-muted" aria-hidden="true" />
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <div className="space-y-3">
                        <QuoteButton className="btn btn-primary w-full" onOpen={() => setIsOpen(false)}>
                            Darmowa wycena
                        </QuoteButton>
                        <a href={telHref} className="btn btn-ghost w-full">
                            <Phone className="h-4 w-4" aria-hidden="true" />
                            {siteConfig.contact.phone}
                        </a>
                        <p className="pt-3 text-center text-sm text-muted">
                            Wycena w 24 godziny. {siteConfig.contact.locality} i cała Polska zdalnie.
                        </p>
                    </div>
                </div>
            </div>
        </header>
    );
}
