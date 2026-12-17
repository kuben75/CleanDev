import { Globe, Mail, Phone } from "lucide-react";
import CalButton from "@/components/ui/CalButton";
import CopyButton from "@/components/ui/CopyButton";
import QuoteForm from "@/components/ui/QuoteForm";
import { SlashMark } from "@/components/ui/Logo";
import { mailHref, siteConfig, telHref } from "@/config/site";

export default function Contact() {
    return (
        <section id="kontakt" className="section relative isolate overflow-hidden border-t border-line">
            {/* wielki znak // w tle — domknięcie motywu z hero */}
            <SlashMark
                mono
                className="pointer-events-none absolute -right-[12%] top-1/2 -z-10 h-[130%] w-auto -translate-y-1/2 text-accent/[0.07]"
            />

            <div className="shell grid gap-14 lg:grid-cols-12 lg:gap-12">
                <div className="lg:col-span-6">
                    <h2 className="display display-lg">Rozpocznijmy współpracę.</h2>
                    <p className="lead mt-6 max-w-lg">
                        Opisz krótko swój problem lub wybierz termin rozmowy. Odpowiadam w ciągu 24 godzin z
                        konkretnym planem działania i wstępną wyceną.
                    </p>

                    <dl className="mt-10 border-t border-line-strong">
                        <div className="flex items-center justify-between gap-4 border-b border-line py-5">
                            <div className="flex items-center gap-4">
                                <Phone className="h-5 w-5 shrink-0 text-accent-ink" aria-hidden="true" />
                                <div>
                                    <dt className="label">Telefon</dt>
                                    <dd>
                                        <a href={telHref} className="display-sm link-quiet">
                                            {siteConfig.contact.phone}
                                        </a>
                                    </dd>
                                </div>
                            </div>
                            <CopyButton value={siteConfig.contact.phone.replace(/\s+/g, "")} label="Skopiuj numer telefonu" />
                        </div>

                        <div className="flex items-center justify-between gap-4 border-b border-line py-5">
                            <div className="flex min-w-0 items-center gap-4">
                                <Mail className="h-5 w-5 shrink-0 text-accent-ink" aria-hidden="true" />
                                <div className="min-w-0">
                                    <dt className="label">E-mail</dt>
                                    <dd className="truncate">
                                        <a href={mailHref} className="display-sm link-quiet">
                                            {siteConfig.contact.email}
                                        </a>
                                    </dd>
                                </div>
                            </div>
                            <CopyButton value={siteConfig.contact.email} label="Skopiuj adres e-mail" />
                        </div>

                        <div className="flex items-center gap-4 border-b border-line py-5">
                            <Globe className="h-5 w-5 shrink-0 text-accent-ink" aria-hidden="true" />
                            <div>
                                <dt className="label">Model współpracy</dt>
                                <dd className="display-sm">100% zdalnie, cała Polska</dd>
                            </div>
                        </div>
                    </dl>

                    <div className="mt-8 max-w-md">
                        <CalButton />
                        <p className="mt-3 text-sm text-muted">
                            Wybierasz termin w kalendarzu, a link do Google Meet generuje się automatycznie.
                        </p>
                    </div>
                </div>

                <div className="lg:col-span-6">
                    <div className="rounded-xl border border-line-strong bg-raised p-6 shadow-[var(--shadow-stage)] sm:p-10">
                        <h3 className="display display-md">Napisz, czego potrzebujesz</h3>
                        <p className="prose-body mt-3 mb-8 text-[0.95rem]">
                            Wystarczą dwa zdania. Resztę ustalimy podczas luźnej rozmowy.
                        </p>
                        <QuoteForm variant="full" idPrefix="contact" />
                    </div>
                </div>
            </div>
        </section>
    );
}
