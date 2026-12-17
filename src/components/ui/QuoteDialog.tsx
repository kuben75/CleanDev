"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import QuoteForm from "@/components/ui/QuoteForm";
import { QUOTE_EVENT } from "@/components/ui/QuoteButton";
import { siteConfig, telHref } from "@/config/site";

/** Jedno okno wyceny na całą stronę — otwierane zdarzeniem z dowolnego przycisku. */
export default function QuoteDialog() {
    const dialogRef = useRef<HTMLDialogElement | null>(null);

    useEffect(() => {
        const open = () => {
            const dialog = dialogRef.current;
            if (dialog && !dialog.open) dialog.showModal();
        };
        window.addEventListener(QUOTE_EVENT, open);
        return () => window.removeEventListener(QUOTE_EVENT, open);
    }, []);

    return (
        <dialog
            ref={dialogRef}
            className="quote-dialog"
            aria-labelledby="quote-dialog-title"
            onClick={(event) => {
                // Klik w tło (sam element dialog) zamyka okno
                if (event.target === dialogRef.current) dialogRef.current?.close();
            }}
        >
            <div className="p-6 sm:p-9">
                <div className="mb-7 flex items-start justify-between gap-6">
                    <div>
                        <h2 id="quote-dialog-title" className="display display-md">
                            Bezpłatna wycena
                        </h2>
                        <p className="prose-body mt-3 text-[0.95rem]">
                            Zostaw kontakt. Wrócę z propozycją i wyceną w 24 godziny. Wolisz od razu porozmawiać?{" "}
                            <a href={telHref} className="link whitespace-nowrap font-semibold text-ink">
                                {siteConfig.contact.phone}
                            </a>
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={() => dialogRef.current?.close()}
                        aria-label="Zamknij okno wyceny"
                        className="-mr-2 -mt-2 grid h-11 w-11 shrink-0 place-items-center rounded-full text-muted transition-colors hover:bg-ink/8 hover:text-ink"
                    >
                        <X className="h-5 w-5" />
                    </button>
                </div>
                <QuoteForm variant="quick" idPrefix="dialog" />
            </div>
        </dialog>
    );
}
