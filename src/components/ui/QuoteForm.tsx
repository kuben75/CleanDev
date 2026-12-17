"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Loader2 } from "lucide-react";
import { sendEmailAction } from "@/actions/sendEmail";
import { projectOptions } from "@/content/project.options";
import { siteConfig, telHref } from "@/config/site";

type Variant = "quick" | "full";

const copy: Record<Variant, { subject: string; submit: string; successTitle: string }> = {
    quick: {
        subject: "Szybkie zapytanie o wycenę",
        submit: "Poproś o wycenę",
        successTitle: "Zapytanie dotarło",
    },
    full: {
        subject: "Pełne zapytanie z sekcji Kontakt",
        submit: "Wyślij wiadomość",
        successTitle: "Wiadomość wysłana",
    },
};

export default function QuoteForm({ variant, idPrefix }: { variant: Variant; idPrefix: string }) {
    const [isPending, setIsPending] = useState(false);
    const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
    const [errorMessage, setErrorMessage] = useState("");
    const text = copy[variant];

    async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const form = event.currentTarget;
        setIsPending(true);
        setStatus("idle");

        try {
            const result = await sendEmailAction(new FormData(form));
            if (result?.error) {
                setErrorMessage(result.error);
                setStatus("error");
            } else {
                setErrorMessage("");
                setStatus("success");
                form.reset();
            }
        } catch {
            setErrorMessage("Nie udało się połączyć z serwerem. Sprawdź internet i spróbuj ponownie albo zadzwoń.");
            setStatus("error");
        }
        setIsPending(false);
    }

    if (status === "success") {
        return (
            <div className="flex flex-col items-start gap-4 py-6" role="status">
                <CheckCircle2 className="h-11 w-11 text-accent-ink" aria-hidden="true" />
                <h3 className="display display-md">{text.successTitle}</h3>
                <p className="prose-body max-w-sm">
                    Odpiszę w ciągu 24 godzin na podany adres e-mail — z propozycją i wstępną wyceną.
                </p>
                <button type="button" onClick={() => setStatus("idle")} className="link mt-2 font-semibold text-ink">
                    Wyślij kolejne zapytanie
                </button>
            </div>
        );
    }

    return (
        <form
            className={`space-y-5 transition-opacity duration-300 ${isPending ? "pointer-events-none opacity-60" : ""}`}
            onSubmit={handleSubmit}
            aria-busy={isPending}
        >
            <input type="hidden" name="subject" value={text.subject} />
            {variant === "quick" && (
                <input
                    type="hidden"
                    name="message"
                    value="Klient prosi o kontakt w celu wyceny projektu (szybki formularz, bez dodatkowej wiadomości)."
                />
            )}
            {/* Pułapka na boty — pole niewidoczne dla ludzi */}
            <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="absolute -left-[9999px] h-0 w-0 opacity-0"
            />

            <div className={variant === "full" ? "grid grid-cols-1 gap-5 sm:grid-cols-2" : "space-y-5"}>
                <div>
                    <label htmlFor={`${idPrefix}-name`} className="field-label">
                        {variant === "full" ? "Imię i nazwisko" : "Imię"}
                    </label>
                    <input
                        id={`${idPrefix}-name`}
                        type="text"
                        name="name"
                        required
                        minLength={2}
                        autoComplete={variant === "full" ? "name" : "given-name"}
                        className="field"
                    />
                </div>
                <div>
                    <label htmlFor={`${idPrefix}-email`} className="field-label">
                        E-mail
                    </label>
                    <input
                        id={`${idPrefix}-email`}
                        type="email"
                        name="email"
                        required
                        autoComplete="email"
                        inputMode="email"
                        className="field"
                    />
                </div>
            </div>

            <div className={variant === "full" ? "grid grid-cols-1 gap-5 sm:grid-cols-2" : ""}>
                <div>
                    <label htmlFor={`${idPrefix}-type`} className="field-label">
                        Rodzaj projektu
                    </label>
                    <select id={`${idPrefix}-type`} name="projectType" required className="field" defaultValue="">
                        <option value="" disabled>
                            Wybierz…
                        </option>
                        {projectOptions.map((option) => (
                            <option key={option.value} value={option.value}>
                                {option.label}
                            </option>
                        ))}
                    </select>
                </div>
                {variant === "full" && (
                    <div>
                        <label htmlFor={`${idPrefix}-phone`} className="field-label">
                            Telefon <span className="font-normal text-muted">(opcjonalnie)</span>
                        </label>
                        <input
                            id={`${idPrefix}-phone`}
                            type="tel"
                            name="phone"
                            autoComplete="tel"
                            inputMode="tel"
                            maxLength={30}
                            className="field"
                        />
                    </div>
                )}
            </div>

            {variant === "full" && (
                <div>
                    <label htmlFor={`${idPrefix}-message`} className="field-label">
                        Wiadomość <span className="font-normal text-muted">(opcjonalnie)</span>
                    </label>
                    <textarea
                        id={`${idPrefix}-message`}
                        name="message"
                        rows={5}
                        className="field resize-y"
                        placeholder="Czym zajmuje się firma i co strona lub system ma dla niej robić?"
                    />
                </div>
            )}

            <div className="flex items-start gap-3">
                <input
                    type="checkbox"
                    id={`${idPrefix}-rodo`}
                    name="rodo"
                    required
                    className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer accent-[var(--accent)]"
                />
                <label htmlFor={`${idPrefix}-rodo`} className="cursor-pointer text-sm leading-relaxed text-muted">
                    Akceptuję{" "}
                    <Link href="/polityka-prywatnosci" className="link text-ink-soft">
                        Politykę Prywatności
                    </Link>{" "}
                    i zgadzam się na kontakt w sprawie zapytania.
                </label>
            </div>

            {status === "error" && (
                <p role="alert" className="rounded border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm font-semibold text-red-700 dark:text-red-300">
                    {errorMessage}{" "}
                    <a href={telHref} className="underline">
                        {siteConfig.contact.phone}
                    </a>
                </p>
            )}

            <button type="submit" disabled={isPending} className="btn btn-primary w-full">
                {isPending ? (
                    <>
                        Wysyłanie… <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                    </>
                ) : (
                    <>
                        {text.submit} <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                    </>
                )}
            </button>
        </form>
    );
}
