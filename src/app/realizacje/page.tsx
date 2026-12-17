import { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import DeviceStage from "@/components/ui/DeviceStage";
import StatusBadge from "@/components/ui/StatusBadge";
import CtaBand from "@/components/sections/CtaBand";
import JsonLd from "@/components/JsonLd";
import { displayUrl, orderedProjects } from "@/lib/projects";
import { pageMetadata, projectList } from "@/lib/seo";

const title = "Realizacje: strony, sklepy i systemy dla firm";
const description =
    "Przegląd moich projektów B2B, systemów SaaS, sklepów internetowych i zaawansowanych stron wizytówkowych. Zobacz, jak rozwiązuję problemy biznesowe.";

export const metadata: Metadata = pageMetadata({ title, description, path: "/realizacje" });

export default function PortfolioPage() {
    return (
        <main>
            <JsonLd data={projectList("/realizacje")} />

            <section className="border-b border-line pt-32 pb-14 md:pt-40 md:pb-20">
                <div className="shell">
                    <Breadcrumbs items={[{ name: "Realizacje", path: "/realizacje" }]} />
                    <h1 className="display display-lg mt-8 max-w-4xl">Wszystkie realizacje</h1>
                    <p className="lead mt-6 max-w-2xl">
                        Od prostych wizytówek po dedykowane systemy zarządzania (ERP) i sklepy e-commerce. Pełen
                        przekrój rozwiązań technologicznych, które wdrożyłem dla moich klientów.
                    </p>
                </div>
            </section>

            <section className="section">
                <div className="shell grid gap-x-12 gap-y-20 md:grid-cols-2">
                    {orderedProjects.map((project, index) => (
                        <article key={project.id} className="group flex flex-col">
                            <Link
                                href={`/realizacje/${project.id}`}
                                aria-label={`${project.title} — zobacz case study`}
                                className="block"
                            >
                                <DeviceStage
                                    desktopSrc={project.imagePath}
                                    mobileSrc={project.mobileGallery?.[0]}
                                    title={project.title}
                                    url={displayUrl(project)}
                                    eager={index < 2}
                                    sizes="(max-width: 768px) 92vw, 44vw"
                                />
                            </Link>

                            <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2">
                                <StatusBadge status={project.status} />
                                <span className="label">{project.subtitle}</span>
                            </div>
                            <h2 className="display display-md mt-4">
                                <Link href={`/realizacje/${project.id}`} className="link-quiet">
                                    {project.title}
                                </Link>
                            </h2>
                            <p className="prose-body mt-3">{project.description}</p>

                            <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologie">
                                {project.techStack.slice(0, 5).map((tech) => (
                                    <li key={tech} className="chip">
                                        {tech}
                                    </li>
                                ))}
                                {project.techStack.length > 5 && (
                                    <li className="chip">+{project.techStack.length - 5}</li>
                                )}
                            </ul>

                            <Link
                                href={`/realizacje/${project.id}`}
                                className="mt-6 inline-flex items-center gap-2 self-start font-semibold text-ink"
                            >
                                <span className="link">Zobacz case study</span>
                                <ArrowUpRight
                                    className="h-4 w-4 transition-transform duration-500 ease-out-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                    aria-hidden="true"
                                />
                            </Link>
                        </article>
                    ))}
                </div>
            </section>

            <CtaBand
                title="Twój projekt może być następny."
                description="Opowiedz, czym zajmuje się Twoja firma i co chcesz osiągnąć. W ciągu 24 godzin wrócę z propozycją i wstępną wyceną."
            />
        </main>
    );
}
