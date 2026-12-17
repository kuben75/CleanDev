import Link from "next/link";
import { seoCities } from "@/content/seo-cities";
import { orderedProjects } from "@/lib/projects";
import { siteConfig, telHref, mailHref } from "@/config/site";
import { SlashMark } from "@/components/ui/Logo";

const linkClass = "link-quiet text-ink-soft transition-colors hover:text-ink";

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="relative overflow-hidden border-t border-line bg-sunken pb-24 lg:pb-0">
            <div className="shell pt-16 md:pt-24">
                <div className="grid grid-cols-2 gap-x-8 gap-y-12 md:grid-cols-12">
                    <div className="col-span-2 md:col-span-4">
                        <p className="display display-sm max-w-xs">
                            Niezależny inżynier oprogramowania. Strony, sklepy i systemy pisane na zamówienie.
                        </p>
                        <address className="mt-6 space-y-1.5 text-[0.95rem] not-italic text-muted">
                            <p>
                                {siteConfig.founder.name}, {siteConfig.shortName}
                            </p>
                            <p>{siteConfig.contact.location}</p>
                            <p>
                                <a href={telHref} className={linkClass}>
                                    {siteConfig.contact.phone}
                                </a>
                            </p>
                            <p>
                                <a href={mailHref} className={linkClass}>
                                    {siteConfig.contact.email}
                                </a>
                            </p>
                        </address>
                    </div>

                    <nav aria-label="Stopka — strona" className="md:col-span-2 md:col-start-6">
                        <h2 className="label mb-4">Strona</h2>
                        <ul className="space-y-3 text-[0.95rem]">
                            <li><Link href="/#oferta" className={linkClass}>Oferta</Link></li>
                            <li><Link href="/#proces" className={linkClass}>Proces współpracy</Link></li>
                            <li><Link href="/#o-mnie" className={linkClass}>O mnie</Link></li>
                            <li><Link href="/#faq" className={linkClass}>Częste pytania</Link></li>
                            <li><Link href="/#kontakt" className={linkClass}>Kontakt i wycena</Link></li>
                        </ul>
                    </nav>

                    <nav aria-label="Stopka — realizacje" className="md:col-span-2">
                        <h2 className="label mb-4">Realizacje</h2>
                        <ul className="space-y-3 text-[0.95rem]">
                            {orderedProjects.map((project) => (
                                <li key={project.id}>
                                    <Link href={`/realizacje/${project.id}`} className={linkClass}>
                                        {project.title}
                                    </Link>
                                </li>
                            ))}
                            <li><Link href="/realizacje" className={linkClass}>Wszystkie projekty</Link></li>
                        </ul>
                    </nav>

                    <nav aria-label="Stopka — lokalnie" className="col-span-2 md:col-span-3">
                        <h2 className="label mb-4">Lokalnie i zdalnie w całej Polsce</h2>
                        <ul className="space-y-3 text-[0.95rem]">
                            {seoCities.map((city) => (
                                <li key={city.slug}>
                                    <Link href={`/tworzenie-stron/${city.slug}`} className={linkClass}>
                                        Tworzenie stron {city.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>
                </div>

                <div className="mt-16 flex flex-col-reverse gap-4 border-t border-line py-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
                    <p>&copy; {currentYear} Automatyzuj.it. Wszelkie prawa zastrzeżone.</p>
                    <ul className="flex flex-wrap gap-x-6 gap-y-2">
                        <li><Link href="/polityka-prywatnosci" className={linkClass}>Polityka prywatności</Link></li>
                        <li>
                            <a href={siteConfig.links.github} target="_blank" rel="noopener noreferrer" className={linkClass}>
                                GitHub
                            </a>
                        </li>
                        <li>
                            <a href={siteConfig.links.linkedin} target="_blank" rel="noopener noreferrer" className={linkClass}>
                                LinkedIn
                            </a>
                        </li>
                    </ul>
                </div>
            </div>

            {/* Wielki znak słowny — zamknięcie strony */}
            <div aria-hidden="true" className="pointer-events-none mt-6 flex select-none items-end justify-center gap-[1.6vw] overflow-hidden leading-none">
                <SlashMark className="mb-[0.2vw] h-[7vw] w-auto shrink-0 text-ink/10" />
                <span className="display translate-y-[14%] whitespace-nowrap text-[10.2vw] text-ink/10">
                    Automatyzuj<span className="text-accent/40">.it</span>
                </span>
            </div>
        </footer>
    );
}
