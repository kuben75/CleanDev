"use client";

import { useEffect, useRef } from "react";
import type { IStep } from "@/types/process";

/** Oś czasu: szyna po lewej wypełnia się szmaragdem w miarę przewijania kroków. */
export default function ProcessTimeline({ steps }: { steps: IStep[] }) {
    const listRef = useRef<HTMLOListElement | null>(null);

    useEffect(() => {
        const list = listRef.current;
        if (!list) return;
        const items = Array.from(list.querySelectorAll<HTMLLIElement>("[data-step]"));

        const update = () => {
            const marker = window.innerHeight * 0.62;
            const rect = list.getBoundingClientRect();
            const progress = Math.min(1, Math.max(0, (marker - rect.top) / Math.max(rect.height, 1)));
            list.style.setProperty("--progress", progress.toFixed(4));
            for (const item of items) {
                item.dataset.passed = String(item.getBoundingClientRect().top < marker);
            }
        };

        update();
        window.addEventListener("scroll", update, { passive: true });
        window.addEventListener("resize", update);
        return () => {
            window.removeEventListener("scroll", update);
            window.removeEventListener("resize", update);
        };
    }, []);

    return (
        <ol ref={listRef} className="relative">
            <span aria-hidden="true" className="absolute bottom-0 left-[1.4rem] top-2 w-px bg-line-strong sm:left-[2.1rem]">
                <span className="absolute inset-0 origin-top scale-y-[var(--progress,0)] bg-accent" />
            </span>

            {steps.map((item) => (
                <li
                    key={item.step}
                    data-step
                    data-passed="false"
                    className="group relative grid grid-cols-[2.8rem_1fr] gap-x-5 pb-12 last:pb-0 sm:grid-cols-[4.2rem_1fr] sm:gap-x-8 sm:pb-16"
                >
                    <span
                        aria-hidden="true"
                        className="numeral relative z-10 bg-bg py-2 text-center text-[2.6rem] text-line-strong transition-colors duration-500 group-data-[passed=true]:text-accent-ink sm:text-[3.6rem]"
                    >
                        {item.step}
                    </span>
                    <div className="pt-2 sm:pt-3">
                        <h3 className="display display-md">
                            <span className="sr-only">Krok {Number(item.step)}: </span>
                            {item.title}
                        </h3>
                        <p className="prose-body mt-3 max-w-2xl">{item.description}</p>
                    </div>
                </li>
            ))}
        </ol>
    );
}
