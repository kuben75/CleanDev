import React from "react";
import { Bold, Check, Italic, Link2, MapPin, ShoppingBag } from "lucide-react";
import type { ServiceId } from "@/types/services";

/**
 * Cztery miniaturowe interfejsy — po jednym na usługę. Czysta dekoracja (aria-hidden),
 * zbudowana z HTML/CSS, więc jest ostra na każdym ekranie i nie waży nic.
 * Animacje startują, gdy rodzic ustawi data-play="true".
 */

const play = "[animation-play-state:paused] group-data-[play=true]/art:[animation-play-state:running]";

function Bar({ w, className = "" }: { w: string; className?: string }) {
    return <span className={`block h-2 rounded-full bg-ink/12 ${className}`} style={{ width: w }} />;
}

function WebsiteArt() {
    const length = 2 * Math.PI * 34;
    return (
        <div className="absolute inset-0 flex items-center justify-center p-5 sm:p-8">
            <div className="relative w-full max-w-md">
                {/* okno przeglądarki */}
                <div className="overflow-hidden rounded-lg border border-line-strong bg-bg shadow-[var(--shadow-stage)]">
                    <div className="flex items-center gap-1.5 border-b border-line px-3 py-2.5">
                        <span className="h-2 w-2 rounded-full bg-ink/20" />
                        <span className="h-2 w-2 rounded-full bg-ink/20" />
                        <span className="h-2 w-2 rounded-full bg-ink/20" />
                        <span className="ml-3 flex-1 rounded-full bg-ink/6 px-3 py-1 text-[0.65rem] font-medium text-muted">
                            twojafirma.pl
                        </span>
                    </div>
                    <div className="grid grid-cols-5 gap-4 p-4 sm:p-5">
                        <div className="col-span-3 space-y-2.5">
                            <Bar w="92%" className="h-3.5 bg-ink/80" />
                            <Bar w="64%" className="h-3.5 bg-ink/80" />
                            <Bar w="100%" className="mt-4" />
                            <Bar w="84%" />
                            <span className="mt-4 inline-block rounded bg-accent px-3 py-1.5 text-[0.65rem] font-bold text-on-accent">
                                Zadzwoń teraz
                            </span>
                        </div>
                        <div className="col-span-2 aspect-[4/5] rounded-md bg-[linear-gradient(135deg,var(--bg-sunken),var(--glow))]" />
                    </div>
                </div>

                {/* wskaźnik wydajności */}
                <div className="absolute -bottom-6 -right-2 flex items-center gap-3 rounded-lg border border-line-strong bg-raised px-4 py-3 shadow-[var(--shadow-stage)] sm:-right-5">
                    <svg viewBox="0 0 80 80" className="h-14 w-14 -rotate-90">
                        <circle cx="40" cy="40" r="34" fill="none" stroke="var(--line)" strokeWidth="7" />
                        <circle
                            cx="40"
                            cy="40"
                            r="34"
                            fill="none"
                            stroke="var(--accent)"
                            strokeWidth="7"
                            strokeLinecap="round"
                            strokeDasharray={length}
                            className={`[animation:gauge-fill_1.6s_var(--ease-out-expo)_0.2s_both] ${play}`}
                            style={{ "--gauge-len": length, "--gauge-to": length * 0.04 } as React.CSSProperties}
                        />
                    </svg>
                    <div>
                        <p className="numeral text-3xl text-ink">95+</p>
                        <p className="mt-1 text-[0.7rem] font-semibold text-muted">PageSpeed</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

function ShopArt() {
    return (
        <div className="absolute inset-0 flex items-center justify-center p-5 sm:p-8">
            <div className="w-full max-w-sm space-y-3 rounded-lg border border-line-strong bg-bg p-4 shadow-[var(--shadow-stage)] sm:p-5">
                <div className="flex items-center gap-3">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-md bg-[linear-gradient(135deg,var(--bg-sunken),var(--glow))] text-ink-soft">
                        <ShoppingBag className="h-5 w-5" />
                    </span>
                    <div className="flex-1 space-y-2">
                        <Bar w="70%" className="h-2.5 bg-ink/70" />
                        <Bar w="42%" />
                    </div>
                    <span className="numeral text-2xl text-ink">249 zł</span>
                </div>

                <div className="flex items-center gap-2 rounded-md border border-line px-3 py-2 text-[0.72rem] font-semibold text-ink-soft">
                    <MapPin className="h-3.5 w-3.5 text-accent-ink" />
                    Paczkomat — dostawa jutro
                </div>

                <div className="rounded-md border border-line p-3">
                    <p className="mb-2 text-[0.7rem] font-semibold text-muted">Kod BLIK</p>
                    <div className="flex gap-1.5">
                        {[4, 8, 2, 9, 1, 5].map((digit, index) => (
                            <span
                                key={index}
                                className="grid h-9 flex-1 place-items-center rounded border border-line-strong bg-raised"
                            >
                                <span
                                    className={`numeral text-xl text-ink [animation:fade-in_0.01s_both] ${play}`}
                                    style={{ animationDelay: `${0.4 + index * 0.22}s` }}
                                >
                                    {digit}
                                </span>
                            </span>
                        ))}
                    </div>
                </div>

                <div
                    className={`flex items-center justify-center gap-2 rounded bg-accent px-3 py-2.5 text-[0.75rem] font-bold text-on-accent [animation:fade-up_0.6s_var(--ease-out-expo)_both] ${play}`}
                    style={{ animationDelay: "1.9s" }}
                >
                    <Check className="h-4 w-4" />
                    Zapłacono — zamówienie w drodze
                </div>
            </div>
        </div>
    );
}

function PortalArt() {
    return (
        <div className="absolute inset-0 flex items-center justify-center p-5 sm:p-8">
            <div className="w-full max-w-md overflow-hidden rounded-lg border border-line-strong bg-bg shadow-[var(--shadow-stage)]">
                <div className="flex items-center justify-between border-b border-line px-3 py-2">
                    <div className="flex items-center gap-1 text-ink-soft">
                        {[Bold, Italic, Link2].map((Icon, index) => (
                            <span key={index} className="grid h-7 w-7 place-items-center rounded hover:bg-ink/6">
                                <Icon className="h-3.5 w-3.5" />
                            </span>
                        ))}
                    </div>
                    <div className="flex items-center gap-1 text-[0.65rem] font-bold">
                        <span className="rounded-full bg-ink px-2 py-0.5 text-bg">PL</span>
                        <span className="rounded-full border border-line px-2 py-0.5 text-muted">EN</span>
                        <span className="rounded-full border border-line px-2 py-0.5 text-muted">DE</span>
                    </div>
                </div>
                <div className="space-y-2.5 p-4 sm:p-5">
                    <p className="display text-lg text-ink">
                        Nowy wpis na blogu
                        <span className="ml-0.5 inline-block h-[1em] w-0.5 translate-y-0.5 bg-accent [animation:blink_1s_steps(1)_infinite]" />
                    </p>
                    {["96%", "88%", "93%", "54%"].map((width, index) => (
                        <span key={index} className="block h-2 overflow-hidden rounded-full" style={{ width }}>
                            <span
                                className={`block h-full origin-left rounded-full bg-ink/14 [animation:type-line_0.7s_ease-out_both] ${play}`}
                                style={{ animationDelay: `${0.3 + index * 0.35}s` }}
                            />
                        </span>
                    ))}
                </div>
                <div className="flex items-center justify-between border-t border-line px-4 py-3 text-[0.7rem] font-semibold">
                    <span className="text-muted">Szkic zapisany automatycznie</span>
                    <span
                        className={`flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-on-accent [animation:fade-up_0.6s_var(--ease-out-expo)_both] ${play}`}
                        style={{ animationDelay: "1.9s" }}
                    >
                        <Check className="h-3.5 w-3.5" />
                        Opublikowano
                    </span>
                </div>
            </div>
        </div>
    );
}

function SystemArt() {
    // 1 = zajęty termin, 2 = świeżo zarezerwowany
    const slots = [0, 1, 0, 1, 1, 1, 0, 2, 0, 1, 0, 1, 1, 0, 0];
    const bars = [38, 52, 44, 68, 60, 86, 100];
    return (
        <div className="absolute inset-0 flex items-center justify-center p-5 sm:p-8">
            <div className="relative grid w-full max-w-md grid-cols-5 gap-3">
                <div className="col-span-3 rounded-lg border border-line-strong bg-bg p-3.5 shadow-[var(--shadow-stage)]">
                    <p className="mb-2.5 text-[0.7rem] font-semibold text-muted">Grafik — ten tydzień</p>
                    <div className="grid grid-cols-5 gap-1.5">
                        {slots.map((slot, index) => (
                            <span
                                key={index}
                                className={`h-6 rounded-[3px] ${
                                    slot === 0
                                        ? "border border-dashed border-line-strong"
                                        : slot === 1
                                          ? "bg-ink/75"
                                          : `bg-accent [animation:node-ping_1.8s_ease-in-out_infinite] ${play}`
                                }`}
                            />
                        ))}
                    </div>
                </div>

                <div className="col-span-2 flex flex-col rounded-lg border border-line-strong bg-bg p-3.5 shadow-[var(--shadow-stage)]">
                    <p className="text-[0.7rem] font-semibold text-muted">Przychód</p>
                    <div className="mt-auto flex h-20 items-end gap-1 pt-3">
                        {bars.map((height, index) => (
                            <span
                                key={index}
                                className={`flex-1 origin-bottom rounded-t-[2px] [animation:bar-grow_0.9s_var(--ease-out-expo)_both] ${play} ${
                                    index === bars.length - 1 ? "bg-accent" : "bg-ink/25"
                                }`}
                                style={{ height: `${height}%`, animationDelay: `${0.15 + index * 0.08}s` }}
                            />
                        ))}
                    </div>
                </div>

                <div
                    className={`col-span-5 flex items-center gap-3 rounded-lg border border-line-strong bg-raised px-4 py-3 shadow-[var(--shadow-stage)] [animation:fade-up_0.7s_var(--ease-out-expo)_both] ${play}`}
                    style={{ animationDelay: "0.9s" }}
                >
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-accent text-on-accent">
                        <Check className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                        <p className="truncate text-[0.78rem] font-bold text-ink">Nowa rezerwacja opłacona</p>
                        <p className="truncate text-[0.7rem] text-muted">Potwierdzenie i faktura wysłane automatycznie</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

const arts: Record<ServiceId, () => React.JSX.Element> = {
    strony: WebsiteArt,
    sklepy: ShopArt,
    portale: PortalArt,
    systemy: SystemArt,
};

export default function ServiceArt({ id, playing }: { id: ServiceId; playing: boolean }) {
    const Art = arts[id];
    return (
        <div
            aria-hidden="true"
            data-play={playing}
            className="group/art relative aspect-[4/3] overflow-hidden rounded-xl border border-line bg-sunken sm:aspect-[16/10]"
        >
            <div className="grid-floor absolute inset-0 opacity-70" />
            {/* ukośna smuga w kącie — cytat ze znaku // */}
            <span className="absolute -right-10 top-0 h-full w-40 -skew-x-[29deg] bg-[linear-gradient(to_bottom,var(--glow),transparent)]" />
            <Art />
        </div>
    );
}
