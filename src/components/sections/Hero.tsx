import React from "react";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import HeroVisual from "@/components/three/HeroVisual";
import QuoteButton from "@/components/ui/QuoteButton";
import { proof } from "@/content/proof";
import { siteConfig, telHref } from "@/config/site";

// Wiersze nagłówka i ich "stopień" na skosie (górny wiersz najbardziej w prawo, jak w znaku //)
const titleLines = [
    { text: "Szybkie strony", step: 3 },
    { text: "i systemy, które", step: 2 },
    { text: "automatyzują", step: 1 },
    { text: "biznes.", step: 0 },
];

export default function Hero() {
    return (
        <section className="relative isolate overflow-hidden border-b border-line">
            <div className="grid-floor absolute inset-0 -z-20" aria-hidden="true" />

            {/* Scena 3D: telefon — górna część kadru; desktop — prawa połowa na pełną wysokość */}
            <HeroVisual className="absolute inset-x-0 top-14 -z-10 h-[36svh] min-h-[15rem] md:left-auto md:top-8 md:h-[62%] md:w-[58%] lg:top-0 lg:h-full lg:w-[56%]" />

            <div className="shell flex min-h-svh flex-col justify-end pt-[calc(max(36svh,15rem)+4.25rem)] pb-8 md:pt-40 lg:pb-10">
                <h1 className="display hero-title">
                    {titleLines.map((line, index) => (
                        <span
                            key={line.text}
                            className="line-mask"
                            style={{ "--step": line.step, "--i": index } as React.CSSProperties}
                        >
                            <span>{line.text} </span>
                        </span>
                    ))}
                </h1>

                <div className="enter mt-7 max-w-xl md:mt-9" style={{ "--i": 3 } as React.CSSProperties}>
                    <p className="lead">
                        Projektuję autorskie rozwiązania webowe – od błyskawicznych wizytówek po dedykowane panele
                        B2B, systemy rezerwacji i e-commerce. Bez gotowych szablonów i ukrytych abonamentów. Ty
                        skupiasz się na firmie, ja dostarczam technologię.
                    </p>

                    <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                        <QuoteButton>
                            Poproś o wycenę
                            <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                        </QuoteButton>
                        <Link href="/#realizacje" className="btn btn-ghost">
                            Zobacz, co już zbudowałem
                            <ArrowDown className="h-5 w-5" aria-hidden="true" />
                        </Link>
                    </div>

                    <p className="mt-5 text-[0.95rem] text-muted">
                        Wolisz zadzwonić?{" "}
                        <a href={telHref} className="link font-semibold text-ink">
                            {siteConfig.contact.phone}
                        </a>
                    </p>
                </div>

                <ul
                    className="enter slash-list mt-10 grid gap-x-10 gap-y-3 border-t border-line pt-6 text-[0.95rem] font-medium text-ink-soft md:mt-14 md:grid-cols-3"
                    style={{ "--i": 5 } as React.CSSProperties}
                >
                    {proof.map((item) => (
                        <li key={item}>{item}</li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
