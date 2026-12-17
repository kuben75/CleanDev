import React from "react";
import { Check, Code2, GraduationCap, MonitorCheck, X } from "lucide-react";

const pillars = [
    {
        icon: Code2,
        title: "Od pasji do wdrożeń",
        text: "Nazywam się Jakub. Programuję od 9 lat. Zaczynałem z pasji, później uczyłem się komercyjnych standardów na stażach, aż w końcu zacząłem budować systemy dla klientów z polecenia. Moim celem jest po prostu pisanie kodu, który automatyzuje nudne zadania i pomaga firmom rosnąć.",
    },
    {
        icon: GraduationCap,
        title: "Techniczne wykształcenie",
        text: "Jestem inżynierem informatyki, w trakcie studiów magisterskich. Doświadczenie zawodowe poparte teorią pozwala mi pisać nowoczesne oprogramowanie, które jest przede wszystkim bezpieczne i nie psuje się pod wpływem większego ruchu.",
    },
    {
        icon: MonitorCheck,
        title: "Kod szyty na miarę",
        text: "Unikam gotowych kreatorów stron. Tworzę aplikacje od zera, więc nie mamy żadnych sztucznych ograniczeń technicznych. Zaprojektuję i wdrożę dokładnie to, czego wymaga Twój biznes – czy to będzie szybka firmowa strona, czy dedykowany system B2B.",
    },
];

// Zestawienie wynika wprost z tego, jak pracuję (patrz FAQ i warunki współpracy)
const comparison = [
    {
        topic: "Szybkość",
        template: "Ciężki motyw i wtyczki, które spowalniają ładowanie",
        custom: "Lekki kod — strona otwiera się błyskawicznie także na telefonie",
    },
    {
        topic: "Koszty po starcie",
        template: "Abonament za platformę i płatne dodatki",
        custom: "Bez ukrytych abonamentów",
    },
    {
        topic: "Własność",
        template: "Strona zostaje na cudzej platformie",
        custom: "Po opłaceniu faktur kod należy do Ciebie",
    },
    {
        topic: "Bezpieczeństwo",
        template: "Ciągłe aktualizacje wtyczek i ryzyko włamań",
        custom: "Brak wtyczek, które trzeba pilnować",
    },
    {
        topic: "Możliwości",
        template: "Tylko to, na co pozwala szablon",
        custom: "Dokładnie to, czego wymaga Twój biznes",
    },
    {
        topic: "Kontakt",
        template: "Infolinia albo pośrednik",
        custom: "Rozmawiasz z osobą, która pisze Twój kod",
    },
];

export default function About() {
    return (
        <section id="o-mnie" className="section border-t border-line">
            <div className="shell">
                <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-12">
                    <h2 className="display display-lg lg:col-span-7">Zamiast agencji. Rozmawiasz z twórcą.</h2>
                    <p className="lead lg:col-span-5">
                        Pracuję samodzielnie. To oznacza bezpośredni kontakt, brak „głuchego telefonu” przez
                        menedżerów projektu i brak opłat za utrzymanie biura agencji. Rozmawiasz z osobą, która
                        faktycznie pisze Twój kod.
                    </p>
                </div>

                <div className="mt-14 grid gap-x-12 gap-y-10 md:grid-cols-3 lg:mt-20">
                    {pillars.map((pillar) => (
                        <div key={pillar.title} className="border-t border-line-strong pt-6">
                            <pillar.icon className="h-6 w-6 text-accent-ink" aria-hidden="true" />
                            <h3 className="display-sm mt-5">{pillar.title}</h3>
                            <p className="prose-body mt-3 text-[0.98rem]">{pillar.text}</p>
                        </div>
                    ))}
                </div>

                <div className="mt-16 overflow-hidden rounded-xl border border-line lg:mt-24">
                    <table className="w-full border-collapse text-left text-[0.95rem]">
                        <caption className="sr-only">
                            Porównanie: gotowy szablon lub kreator stron a kod pisany na zamówienie
                        </caption>
                        <thead className="hidden md:table-header-group">
                            <tr className="bg-sunken">
                                <th scope="col" className="w-[22%] px-6 py-5 font-semibold text-muted">
                                    <span className="sr-only">Obszar</span>
                                </th>
                                <th scope="col" className="w-[39%] px-6 py-5 font-semibold text-muted">
                                    Gotowy szablon lub kreator
                                </th>
                                <th scope="col" className="display-sm w-[39%] bg-raised px-6 py-5 text-ink">
                                    Kod pisany na zamówienie
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {comparison.map((row) => (
                                <tr key={row.topic} className="block border-t border-line first:border-t-0 md:table-row md:first:border-t">
                                    <th scope="row" className="block px-5 pt-5 font-bold text-ink md:table-cell md:px-6 md:py-5 md:align-top">
                                        {row.topic}
                                    </th>
                                    <td className="block px-5 pt-3 text-muted md:table-cell md:px-6 md:py-5 md:align-top">
                                        <span className="flex items-start gap-3">
                                            <X className="mt-1 h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
                                            <span>
                                                <span className="font-semibold md:hidden">Szablon: </span>
                                                {row.template}
                                            </span>
                                        </span>
                                    </td>
                                    <td className="block bg-raised px-5 pt-3 pb-5 font-medium text-ink md:table-cell md:px-6 md:py-5 md:align-top">
                                        <span className="flex items-start gap-3">
                                            <Check className="mt-1 h-4 w-4 shrink-0 text-accent-ink" aria-hidden="true" />
                                            <span>
                                                <span className="font-semibold md:hidden">Na zamówienie: </span>
                                                {row.custom}
                                            </span>
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </section>
    );
}
