import { ArrowUpRight, Phone } from "lucide-react";
import QuoteButton from "@/components/ui/QuoteButton";
import { SlashMark } from "@/components/ui/Logo";
import { siteConfig, telHref } from "@/config/site";

/** Zamykające wezwanie do kontaktu na podstronach. */
export default function CtaBand({ title, description }: { title: string; description: string }) {
    return (
        <section className="section relative isolate overflow-hidden border-t border-line bg-sunken">
            <SlashMark
                mono
                className="pointer-events-none absolute -right-[6%] top-1/2 -z-10 h-[150%] w-auto -translate-y-1/2 text-accent/[0.08]"
            />
            <div className="shell">
                <h2 className="display display-lg max-w-3xl">{title}</h2>
                <p className="lead mt-6 max-w-2xl">{description}</p>
                <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                    <QuoteButton>
                        Porozmawiajmy o projekcie
                        <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                    </QuoteButton>
                    <a href={telHref} className="btn btn-ghost">
                        <Phone className="h-4 w-4" aria-hidden="true" />
                        {siteConfig.contact.phone}
                    </a>
                </div>
            </div>
        </section>
    );
}
