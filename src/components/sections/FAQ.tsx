import { Plus } from "lucide-react";
import QuoteButton from "@/components/ui/QuoteButton";
import { faqs } from "@/content/faq";

export default function FAQ() {
    return (
        <section id="faq" className="section border-t border-line bg-sunken">
            <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-12">
                <div className="lg:col-span-5">
                    <div className="lg:sticky lg:top-32">
                        <h2 className="display display-lg">Częste pytania.</h2>
                        <p className="lead mt-6 max-w-md">
                            Nie ma tu odpowiedzi na Twoje? Zapytaj wprost — odpisuję w ciągu 24 godzin.
                        </p>
                        <QuoteButton className="btn btn-ghost mt-8">Zadaj pytanie</QuoteButton>
                    </div>
                </div>

                <div className="lg:col-span-7">
                    {faqs.map((faq) => (
                        <details key={faq.question} name="faq" className="faq-item group border-b border-line-strong first:border-t">
                            <summary className="flex cursor-pointer items-start justify-between gap-6 py-6 transition-colors hover:text-accent-ink md:py-7">
                                <h3 className="display-sm">{faq.question}</h3>
                                <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full border border-line-strong transition-[transform,background-color,color,border-color] duration-500 ease-out-expo group-open:rotate-45 group-open:border-accent group-open:bg-accent group-open:text-on-accent">
                                    <Plus className="h-4 w-4" aria-hidden="true" />
                                </span>
                            </summary>
                            <p className="prose-body max-w-2xl pb-7 pr-10">{faq.answer}</p>
                        </details>
                    ))}
                </div>
            </div>
        </section>
    );
}
