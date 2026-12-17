"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import ServiceArt from "@/components/illustrations/ServiceArt";
import { services } from "@/content/Services";
import { useInView, useMediaQuery } from "@/lib/hooks";
import type { IServices } from "@/types/services";

const rowStart = ["lg:row-start-1", "lg:row-start-2", "lg:row-start-3", "lg:row-start-4"];

function ServiceItem({
    service,
    index,
    active,
    desktop,
    onActivate,
}: {
    service: IServices;
    index: number;
    active: boolean;
    desktop: boolean;
    onActivate: () => void;
}) {
    const [panelRef, inView] = useInView<HTMLDivElement>({ once: true });

    return (
        <li className="border-t border-line first:border-t-0 lg:contents">
            <h3 className={`lg:col-span-5 lg:col-start-1 ${rowStart[index]} lg:border-t lg:border-line ${index === 0 ? "lg:border-t-0" : ""}`}>
                <button
                    type="button"
                    onClick={onActivate}
                    onMouseEnter={onActivate}
                    onFocus={onActivate}
                    aria-pressed={desktop ? active : undefined}
                    className={`group relative flex w-full items-center gap-4 pt-8 pb-5 text-left transition-colors duration-300 lg:cursor-pointer lg:py-7 lg:pl-7 ${
                        active ? "text-ink" : "text-ink lg:text-muted lg:hover:text-ink"
                    }`}
                >
                    {/* ukośny znacznik aktywnej pozycji */}
                    <span
                        aria-hidden="true"
                        className={`absolute left-0 top-1/2 hidden h-9 w-2 -translate-y-1/2 -skew-x-[29deg] bg-accent transition-transform duration-500 ease-out-expo lg:block ${
                            active ? "scale-y-100" : "scale-y-0"
                        }`}
                    />
                    <span className="text-accent-ink" aria-hidden="true">
                        {service.icon}
                    </span>
                    <span className="display display-md flex-1">{service.title}</span>
                    <ArrowRight
                        aria-hidden="true"
                        className={`hidden h-5 w-5 shrink-0 transition-all duration-500 ease-out-expo lg:block ${
                            active ? "translate-x-0 opacity-100" : "-translate-x-3 opacity-0"
                        }`}
                    />
                </button>
            </h3>

            <div
                ref={panelRef}
                className={`pb-10 lg:col-span-7 lg:col-start-6 lg:row-span-4 lg:row-start-1 lg:pb-0 lg:transition-[opacity,transform,visibility] lg:duration-500 lg:ease-out-expo ${
                    active ? "lg:visible lg:opacity-100" : "lg:invisible lg:translate-y-3 lg:opacity-0"
                }`}
            >
                <ServiceArt id={service.id} playing={desktop ? active && inView : inView} />
                <p className="lead mt-6 max-w-2xl">{service.description}</p>
                <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${service.title} — co wchodzi w zakres`}>
                    {service.modules.map((module) => (
                        <li key={module} className="chip">
                            {module}
                        </li>
                    ))}
                </ul>
            </div>
        </li>
    );
}

export default function Services() {
    const [active, setActive] = useState(0);
    const desktop = useMediaQuery("(min-width: 64rem)");

    return (
        <section id="oferta" className="section">
            <div className="shell">
                <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-12">
                    <h2 className="display display-lg lg:col-span-7">Co mogę dla Ciebie zbudować?</h2>
                    <p className="lead lg:col-span-5">
                        Nie korzystam z gotowych szablonów. Koduję infrastrukturę na zamówienie, co daje Ci pełną
                        wolność w skalowaniu biznesu.
                    </p>
                </div>

                <ul className="mt-12 lg:mt-20 lg:grid lg:grid-cols-12 lg:gap-x-12">
                    {services.map((service, index) => (
                        <ServiceItem
                            key={service.id}
                            service={service}
                            index={index}
                            active={active === index}
                            desktop={desktop}
                            onActivate={() => setActive(index)}
                        />
                    ))}
                </ul>

                <p className="mt-10 max-w-2xl border-l-2 border-accent pl-5 text-[0.98rem] text-ink-soft lg:mt-16">
                    <strong className="font-bold text-ink">Architektura modułowa.</strong> Systemy można dowolnie
                    łączyć. Możemy zintegrować zaawansowany moduł rezerwacji z Twoją wizytówką.
                </p>
            </div>
        </section>
    );
}
