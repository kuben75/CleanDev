"use client";

import { useEffect, useState } from "react";
import { ArrowUp, Phone } from "lucide-react";
import QuoteButton from "@/components/ui/QuoteButton";
import { telHref } from "@/config/site";
import { useCookieConsent } from "@/lib/hooks";

/**
 * Pływające akcje po przewinięciu:
 * – telefon: pasek "Zadzwoń / Wycena" przy dolnej krawędzi (kciuk ma blisko),
 * – desktop: przycisk powrotu na górę.
 */
export default function ScrollToTop() {
    const [isVisible, setIsVisible] = useState(false);
    const consent = useCookieConsent();

    useEffect(() => {
        const onScroll = () => setIsVisible(window.scrollY > 640);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    const shown = isVisible && consent;

    return (
        <>
            <div
                className={`fixed inset-x-0 bottom-0 z-40 border-t border-line bg-bg/85 px-3 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-xl transition-transform duration-500 ease-out-expo lg:hidden ${
                    shown ? "translate-y-0" : "translate-y-full"
                }`}
                inert={!shown}
            >
                <div className="mx-auto flex max-w-md gap-2">
                    <a href={telHref} className="btn btn-ghost min-h-12 flex-1 px-3 py-2 text-[0.95rem]">
                        <Phone className="h-4 w-4" aria-hidden="true" />
                        Zadzwoń
                    </a>
                    <QuoteButton className="btn btn-primary min-h-12 flex-[1.4] px-3 py-2 text-[0.95rem]">
                        Darmowa wycena
                    </QuoteButton>
                </div>
            </div>

            <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                aria-label="Wróć na górę strony"
                className={`fixed bottom-8 right-8 z-40 hidden h-12 w-12 place-items-center rounded-full border border-line-strong bg-raised text-ink shadow-lg transition-all duration-500 ease-out-expo hover:-translate-y-1 hover:border-accent lg:grid ${
                    isVisible ? "opacity-100" : "pointer-events-none translate-y-4 opacity-0"
                }`}
            >
                <ArrowUp className="h-5 w-5" />
            </button>
        </>
    );
}
