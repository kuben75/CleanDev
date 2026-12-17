"use client";

import React from "react";
import Link from "next/link";
import { CalendarCheck, CreditCard, FileCheck2, LayoutDashboard, MailCheck, RotateCcw } from "lucide-react";
import { useInView } from "@/lib/hooks";

// Kroki pochodzą z wdrożonego systemu rezerwacji (case study "Psychologia Odbicia")
const flow = [
    { icon: CalendarCheck, title: "Klient wybiera termin", note: "Bez zakładania konta i haseł" },
    { icon: CreditCard, title: "Płaci z góry", note: "BLIK, karta lub Apple Pay" },
    { icon: MailCheck, title: "Dostaje potwierdzenie", note: "E-mail z linkiem do zarządzania wizytą" },
    { icon: LayoutDashboard, title: "Termin trafia do grafiku", note: "Widzisz go od razu w swoim panelu" },
    { icon: FileCheck2, title: "Faktura wystawia się sama", note: "Dane gotowe dla księgowości" },
];

const CYCLE = 8; // sekundy na jedno przejście impulsu
const STEP = (CYCLE * 0.8) / (flow.length - 1);

export default function AutomationFlow() {
    const [ref, inView] = useInView<HTMLDivElement>({ once: false, threshold: 0.2 });
    const state = inView ? "running" : "paused";

    return (
        <section className="section border-y border-line bg-sunken" aria-labelledby="automatyzacja-title">
            <div className="shell">
                <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-12">
                    <h2 id="automatyzacja-title" className="display display-lg lg:col-span-7">
                        Automatyzacja, czyli co system robi za Ciebie.
                    </h2>
                    <p className="lead lg:col-span-5">
                        Jedna rezerwacja to pięć czynności, które ktoś musiałby wykonać ręcznie. Tutaj dzieją się
                        same — o każdej porze, bez Twojego udziału.
                    </p>
                </div>

                <div ref={ref} className="relative mt-14 lg:mt-20">
                    {/* tor: poziomy na desktopie, pionowy na telefonie */}
                    <div
                        aria-hidden="true"
                        className="absolute bottom-10 left-6 top-10 w-px bg-line-strong lg:bottom-auto lg:left-[10%] lg:right-[10%] lg:top-7 lg:h-px lg:w-auto"
                    >
                        <span
                            className="absolute left-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_0_6px_var(--glow),0_0_24px_4px_var(--accent)] lg:hidden"
                            style={{ animation: `flow-y ${CYCLE}s linear infinite`, animationPlayState: state }}
                        />
                        <span
                            className="absolute top-1/2 hidden h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_0_6px_var(--glow),0_0_24px_4px_var(--accent)] lg:block"
                            style={{ animation: `flow-x ${CYCLE}s linear infinite`, animationPlayState: state }}
                        />
                    </div>

                    <ol className="relative grid gap-4 lg:grid-cols-5 lg:gap-5">
                        {flow.map((step, index) => {
                            const delay = `${index * STEP}s`;
                            return (
                                <li key={step.title} className="flex items-start gap-5 lg:flex-col lg:items-center lg:gap-6 lg:text-center">
                                    <span
                                        className="relative z-10 grid h-12 w-12 shrink-0 place-items-center rounded-full border border-line-strong bg-sunken text-muted ring-8 ring-[var(--bg-sunken)] lg:h-14 lg:w-14"
                                        style={{
                                            animation: `icon-on ${CYCLE}s linear infinite`,
                                            animationDelay: delay,
                                            animationPlayState: state,
                                        }}
                                    >
                                        <step.icon className="h-5 w-5 lg:h-6 lg:w-6" aria-hidden="true" />
                                    </span>
                                    <div
                                        className="flex-1 rounded-lg border border-line bg-raised p-5 lg:w-full"
                                        style={{
                                            animation: `node-on ${CYCLE}s linear infinite`,
                                            animationDelay: delay,
                                            animationPlayState: state,
                                        }}
                                    >
                                        <h3 className="display-sm">{step.title}</h3>
                                        <p className="mt-2 text-[0.92rem] leading-snug text-muted">{step.note}</p>
                                    </div>
                                </li>
                            );
                        })}
                    </ol>
                </div>

                <div className="mt-10 grid gap-6 lg:mt-14 lg:grid-cols-12 lg:gap-12">
                    <p className="flex items-start gap-4 text-[0.98rem] text-ink-soft lg:col-span-7">
                        <RotateCcw className="mt-0.5 h-5 w-5 shrink-0 text-accent-ink" aria-hidden="true" />
                        <span>
                            <strong className="font-bold text-ink">A jeśli klient nie zapłaci?</strong> Po 15
                            minutach termin sam wraca do puli, a lukę w kalendarzu wypełnia osoba z listy rezerwowej.
                        </span>
                    </p>
                    <p className="text-[0.95rem] text-muted lg:col-span-5">
                        Tak działa system, który zbudowałem dla gabinetu psychologicznego.{" "}
                        <Link href="/realizacje/mindcare" className="link font-semibold text-ink">
                            Zobacz całe wdrożenie
                        </Link>
                    </p>
                </div>
            </div>
        </section>
    );
}
