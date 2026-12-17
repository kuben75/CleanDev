"use client";

import React, { useRef } from "react";
import Image from "next/image";

interface DeviceStageProps {
    desktopSrc: string;
    mobileSrc?: string;
    title: string;
    /** Adres pokazany w pasku okna (sama domena). */
    url?: string;
    /** Pierwszy ekran strony — obraz ładowany od razu, z wysokim priorytetem. */
    eager?: boolean;
    sizes?: string;
    flip?: boolean;
    className?: string;
}

/**
 * Zrzut ekranu w oknie przeglądarki + telefon. Na desktopie całość lekko
 * przechyla się w 3D za kursorem (CSS transform, bez re-renderów Reacta).
 */
export default function DeviceStage({
    desktopSrc,
    mobileSrc,
    title,
    url,
    eager = false,
    sizes = "(max-width: 1024px) 92vw, 52vw",
    flip = false,
    className = "",
}: DeviceStageProps) {
    const ref = useRef<HTMLDivElement | null>(null);

    function handleMove(event: React.PointerEvent<HTMLDivElement>) {
        if (event.pointerType !== "mouse") return;
        const node = ref.current;
        if (!node) return;
        const rect = node.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        node.style.setProperty("--ry", `${x * 9}deg`);
        node.style.setProperty("--rx", `${y * -7}deg`);
    }

    function handleLeave() {
        const node = ref.current;
        if (!node) return;
        node.style.setProperty("--ry", "0deg");
        node.style.setProperty("--rx", "0deg");
    }

    return (
        <div
            ref={ref}
            onPointerMove={handleMove}
            onPointerLeave={handleLeave}
            className={`relative aspect-[10/8] [perspective:1600px] sm:aspect-[16/11] ${className}`}
        >
            {/* ukośna płyta w tle — równoległobok ze znaku // */}
            <span
                aria-hidden="true"
                className={`absolute inset-y-[6%] w-[58%] -skew-x-[29deg] rounded-md bg-[linear-gradient(160deg,var(--glow),transparent_70%)] ring-1 ring-inset ring-line ${
                    flip ? "left-[10%]" : "right-[10%]"
                }`}
            />

            <div
                className="absolute inset-0 transition-transform duration-500 ease-out [transform-style:preserve-3d] [transform:rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))]"
            >
                <figure
                    className={`absolute top-[7%] w-[90%] overflow-hidden rounded-lg border border-line-strong bg-raised shadow-[var(--shadow-stage)] sm:rounded-xl ${
                        flip ? "right-0" : "left-0"
                    }`}
                >
                    <div className="flex items-center gap-1.5 border-b border-line px-3 py-2 sm:px-4 sm:py-2.5" aria-hidden="true">
                        <span className="h-2 w-2 rounded-full bg-ink/20 sm:h-2.5 sm:w-2.5" />
                        <span className="h-2 w-2 rounded-full bg-ink/20 sm:h-2.5 sm:w-2.5" />
                        <span className="h-2 w-2 rounded-full bg-ink/20 sm:h-2.5 sm:w-2.5" />
                        {url && (
                            <span className="ml-3 hidden max-w-[60%] truncate rounded-full bg-ink/6 px-3 py-0.5 text-xs font-medium text-muted sm:block">
                                {url}
                            </span>
                        )}
                    </div>
                    <div className="relative aspect-[1.94/1] bg-sunken">
                        <Image
                            src={desktopSrc}
                            alt={`${title} — widok strony na komputerze`}
                            fill
                            sizes={sizes}
                            preload={eager}
                            loading={eager ? "eager" : "lazy"}
                            className="object-cover object-top"
                        />
                    </div>
                </figure>

                {mobileSrc && (
                    <figure
                        className={`absolute bottom-0 w-[21%] overflow-hidden rounded-[1.1rem] border-[4px] border-[#0b101c] bg-[#0b101c] shadow-[var(--shadow-stage)] [transform:translateZ(60px)] sm:rounded-[1.6rem] sm:border-[6px] ${
                            flip ? "left-[2%]" : "right-[2%]"
                        }`}
                    >
                        <div className="relative aspect-[9/19.4]">
                            <Image
                                src={mobileSrc}
                                alt={`${title} — widok na telefonie`}
                                fill
                                sizes="(max-width: 1024px) 22vw, 12vw"
                                loading={eager ? "eager" : "lazy"}
                                className="rounded-[0.8rem] object-cover object-top sm:rounded-[1.15rem]"
                            />
                        </div>
                    </figure>
                )}
            </div>
        </div>
    );
}
