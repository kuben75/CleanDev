import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Phone } from "lucide-react";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import DeviceStage from "@/components/ui/DeviceStage";
import QuoteButton from "@/components/ui/QuoteButton";
import FAQ from "@/components/sections/FAQ";
import Contact from "@/components/sections/Contact";
import JsonLd from "@/components/JsonLd";
import { seoCities } from "@/content/seo-cities";
import { services } from "@/content/Services";
import { proof } from "@/content/proof";
import { siteConfig, telHref } from "@/config/site";
import { displayUrl, featuredProjects } from "@/lib/projects";
import { cityService, faqPage, pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
    return seoCities.map((c) => ({ miasto: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ miasto: string }> }): Promise<Metadata> {
    const { miasto } = await params;
    const city = seoCities.find((c) => c.slug === miasto);

    if (!city) return {};

    const title = `Strony internetowe dla firm ${city.preposition} ${city.locative}`;
    const description = `Szukasz wykonawcy strony ${city.preposition} ${city.locative}? Buduję szybkie strony dla małych firm usługowych, systemy rezerwacji online i sklepy internetowe.`;
    const path = `/tworzenie-stron/${city.slug}`;

    return pageMetadata({ title, description, path });
}

export default async function CityPage({ params }: { params: Promise<{ miasto: string }> }) {
    const { miasto } = await params;
    const city = seoCities.find((c) => c.slug === miasto);

    if (!city) return notFound();

    const path = `/tworzenie-stron/${city.slug}`;
    const others = seoCities.filter((c) => c.slug !== city.slug);

    return (
        <main>
            <JsonLd data={cityService(city)} />
            <JsonLd data={faqPage(path)} />

            <section className="relative isolate overflow-hidden border-b border-line pt-32 pb-16 md:pt-40 md:pb-24">
                <div className="grid-floor absolute inset-0 -z-10" aria-hidden="true" />
                <div className="shell">
                    <Breadcrumbs items={[{ name: `Tworzenie stron ${city.name}`, path }]} />

                    <h1 className="display display-lg mt-8 max-w-5xl">
                        Strony internetowe dla firm {city.preposition} {city.locative} i okolicach.
                    </h1>

                    <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:gap-12">
                        <div className="lead space-y-4 lg:col-span-7">
                            <p>{city.intro}</p>
                            <p>
                                Buduję szybkie strony dla warsztatów, gabinetów i firm usługowych. Zapewniam czysty
                                kod bez szablonów, polską fakturę VAT i bezpośredni kontakt z wykonawcą.
                            </p>
                        </div>
                        <ul className="slash-list space-y-3 self-start font-medium text-ink-soft lg:col-span-5 lg:pt-1">
                            {proof.map((item) => (
                                <li key={item}>{item}</li>
                            ))}
                            <li>Proste strony firmowe od {siteConfig.priceFrom} zł</li>
                        </ul>
                    </div>

                    <div className="mt-10 flex flex-col gap-3 sm:flex-row">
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

            <section className="section" aria-labelledby="oferta-lokalna-title">
                <div className="shell">
                    <h2 id="oferta-lokalna-title" className="display display-lg max-w-4xl">
                        Co mogę zbudować dla firmy {city.preposition} {city.locative}?
                    </h2>

                    <div className="mt-12 grid gap-x-12 gap-y-10 md:grid-cols-2 lg:mt-16">
                        {services.map((service) => (
                            <div key={service.id} className="border-t border-line-strong pt-6">
                                <div className="flex items-center gap-4">
                                    <span className="text-accent-ink" aria-hidden="true">
                                        {service.icon}
                                    </span>
                                    <h3 className="display display-md">{service.title}</h3>
                                </div>
                                <p className="prose-body mt-4">{service.description}</p>
                                <ul className="mt-5 flex flex-wrap gap-2">
                                    {service.modules.map((module) => (
                                        <li key={module} className="chip">
                                            {module}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="section border-t border-line bg-sunken" aria-labelledby="realizacje-lokalne-title">
                <div className="shell">
                    <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-12">
                        <h2 id="realizacje-lokalne-title" className="display display-lg lg:col-span-7">
                            Zobacz, co już działa u klientów
                        </h2>
                        <p className="lead lg:col-span-5">
                            Strona firmowa, sklep internetowy i system rezerwacji z płatnościami — każdy projekt
                            napisany od zera.{" "}
                            <Link href="/realizacje" className="link font-semibold text-ink">
                                Wszystkie realizacje
                            </Link>
                        </p>
                    </div>

                    <div className="mt-14 grid gap-x-10 gap-y-14 md:grid-cols-3">
                        {featuredProjects.map((project) => (
                            <article key={project.id}>
                                <Link href={`/realizacje/${project.id}`} aria-label={`${project.title} — zobacz case study`} className="block">
                                    <DeviceStage
                                        desktopSrc={project.imagePath}
                                        mobileSrc={project.mobileGallery?.[0]}
                                        title={project.title}
                                        url={displayUrl(project)}
                                        sizes="(max-width: 768px) 92vw, 30vw"
                                    />
                                </Link>
                                <p className="label mt-6">{project.subtitle}</p>
                                <h3 className="display display-md mt-2">
                                    <Link href={`/realizacje/${project.id}`} className="link-quiet">
                                        {project.title}
                                    </Link>
                                </h3>
                                <p className="prose-body mt-3 text-[0.98rem]">{project.businessImpact}</p>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <FAQ />
            <Contact />

            <nav aria-label="Inne miejscowości" className="border-t border-line">
                <div className="shell flex flex-wrap items-center gap-x-8 gap-y-3 py-8 text-[0.95rem]">
                    <span className="label">Działam też w okolicy:</span>
                    {others.map((other) => (
                        <Link key={other.slug} href={`/tworzenie-stron/${other.slug}`} className="link font-semibold text-ink">
                            Tworzenie stron {other.name}
                        </Link>
                    ))}
                </div>
            </nav>
        </main>
    );
}
