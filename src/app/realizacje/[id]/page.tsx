import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ExternalLink, GitBranch } from "lucide-react";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import DeviceStage from "@/components/ui/DeviceStage";
import ProjectGallery from "@/components/ui/ProjectGallery";
import StatusBadge from "@/components/ui/StatusBadge";
import CtaBand from "@/components/sections/CtaBand";
import JsonLd from "@/components/JsonLd";
import { projects } from "@/content/projects";
import { displayUrl, getProject, neighbours } from "@/lib/projects";
import { pageMetadata, projectWork } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
    return projects.map((project) => ({ id: project.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
    const { id } = await params;
    const project = getProject(id);

    if (!project) return { title: "Projekt nieznaleziony" };

    return pageMetadata({
        title: `${project.title} – ${project.subtitle}`,
        description: project.description,
        path: `/realizacje/${project.id}`,
        type: "article",
    });
}

export default async function ProjectPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const project = getProject(id);

    if (!project) {
        return notFound();
    }

    const { previous, next } = neighbours(project.id);

    return (
        <main>
            <JsonLd data={projectWork(project)} />

            <article>
                <header className="pt-32 md:pt-40">
                    <div className="shell">
                        <Breadcrumbs
                            items={[
                                { name: "Realizacje", path: "/realizacje" },
                                { name: project.title, path: `/realizacje/${project.id}` },
                            ]}
                        />

                        <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
                            <div className="lg:col-span-7">
                                <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                                    <StatusBadge status={project.status} />
                                    <span className="label">{project.subtitle}</span>
                                </div>
                                <h1 className="display mt-6 text-[clamp(2.6rem,7vw,6rem)]">{project.title}</h1>
                            </div>
                            <div className="lg:col-span-5">
                                <p className="lead">{project.description}</p>
                                {(project.liveUrl || project.githubUrl) && (
                                    <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                                        {project.liveUrl && (
                                            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                                                Zobacz na żywo
                                                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                                                <span className="sr-only">(otwiera się w nowej karcie)</span>
                                            </a>
                                        )}
                                        {project.githubUrl && (
                                            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                                                Kod źródłowy
                                                <GitBranch className="h-4 w-4" aria-hidden="true" />
                                                <span className="sr-only">(otwiera się w nowej karcie)</span>
                                            </a>
                                        )}
                                    </div>
                                )}
                            </div>
                        </div>

                        <DeviceStage
                            desktopSrc={project.imagePath}
                            mobileSrc={project.mobileGallery?.[0]}
                            title={project.title}
                            url={displayUrl(project)}
                            eager
                            sizes="(max-width: 1344px) 92vw, 1160px"
                            className="mx-auto mt-14 max-w-6xl md:mt-20"
                        />

                        <dl className="mt-14 grid gap-x-12 gap-y-8 border-y border-line py-8 md:mt-20 lg:grid-cols-12">
                            <div className="lg:col-span-7">
                                <dt className="label">Technologie</dt>
                                <dd className="mt-3">
                                    <ul className="flex flex-wrap gap-2">
                                        {project.techStack.map((tech) => (
                                            <li key={tech} className="chip">
                                                {tech}
                                            </li>
                                        ))}
                                    </ul>
                                </dd>
                            </div>
                            {project.statusMessage && (
                                <div className="lg:col-span-5">
                                    <dt className="label">Status techniczny</dt>
                                    <dd className="mt-3 text-[0.98rem] leading-relaxed text-ink-soft">{project.statusMessage}</dd>
                                </div>
                            )}
                        </dl>
                    </div>
                </header>

                <section className="section" aria-labelledby="historia-title">
                    <div className="shell">
                        <h2 id="historia-title" className="display display-lg max-w-5xl">
                            Technologia ma przede wszystkim zarabiać i oszczędzać czas.
                        </h2>
                        <p className="lead mt-6 max-w-2xl">
                            Zobacz, przed jakim wyzwaniem stał klient i jak to zautomatyzowałem.
                        </p>

                        <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-12">
                            <div className="border-t border-line-strong pt-6 lg:col-span-5">
                                <h3 className="display display-md">Problem biznesowy</h3>
                                <p className="prose-body mt-4 text-[1.05rem]">{project.story.problem}</p>
                            </div>
                            <div className="border-t border-line-strong pt-6 lg:col-span-7">
                                <h3 className="display display-md">Rozwiązanie</h3>
                                <p className="prose-body mt-4 text-[1.05rem]">{project.story.solution}</p>
                            </div>
                        </div>

                        <div className="relative mt-12 overflow-hidden rounded-xl bg-accent p-8 text-on-accent sm:p-12 lg:mt-16">
                            <span
                                aria-hidden="true"
                                className="absolute -right-16 top-0 h-full w-64 -skew-x-[29deg] bg-white/15"
                            />
                            <h3 className="relative text-[0.95rem] font-bold">Rezultat</h3>
                            <p className="display relative mt-4 max-w-4xl text-[clamp(1.3rem,2.4vw,2rem)] leading-[1.2]">
                                {project.story.result}
                            </p>
                            <p className="relative mt-6 max-w-3xl border-t border-black/15 pt-5 font-medium leading-relaxed">
                                {project.businessImpact}
                            </p>
                        </div>
                    </div>
                </section>

                {project.highlights && project.highlights.length > 0 && (
                    <section className="section border-t border-line bg-sunken" aria-labelledby="wdrozenie-title">
                        <div className="shell grid gap-12 lg:grid-cols-12">
                            <div className="lg:col-span-4">
                                <div className="lg:sticky lg:top-32">
                                    <h2 id="wdrozenie-title" className="display display-lg">
                                        Szczegóły wdrożenia
                                    </h2>
                                    <p className="lead mt-5">Kluczowe decyzje technologiczne zastosowane w tym projekcie.</p>
                                </div>
                            </div>
                            <ul className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:col-span-8">
                                {project.highlights.map((highlight) => (
                                    <li key={highlight.title} className="border-t border-line-strong pt-6">
                                        <h3 className="display-sm">{highlight.title}</h3>
                                        <p className="prose-body mt-3 text-[0.98rem]">{highlight.description}</p>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </section>
                )}

                {project.systemModules && project.systemModules.length > 0 && (
                    <section className="section border-t border-line" aria-labelledby="architektura-title">
                        <div className="shell">
                            <h2 id="architektura-title" className="display display-lg">
                                Architektura funkcjonalna
                            </h2>
                            <p className="lead mt-5 max-w-2xl">
                                Szczegółowy podział wdrożonych modułów z perspektywy ról systemowych.
                            </p>
                            <div className="mt-12 grid gap-6 md:grid-cols-2">
                                {project.systemModules.map((module) => (
                                    <div key={module.name} className="rounded-xl border border-line-strong bg-raised p-7 sm:p-9">
                                        <h3 className="display display-md">{module.name}</h3>
                                        <ul className="slash-list mt-6 space-y-3.5 text-ink-soft">
                                            {module.features.map((feature) => (
                                                <li key={feature}>{feature}</li>
                                            ))}
                                        </ul>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>
                )}

                <section className="section border-t border-line" aria-labelledby="galeria-title">
                    <div className="shell">
                        <h2 id="galeria-title" className="display display-lg mb-12">
                            Zrzuty ekranu
                        </h2>
                        <ProjectGallery
                            desktopGallery={project.desktopGallery}
                            mobileGallery={project.mobileGallery}
                            title={project.title}
                        />
                    </div>
                </section>
            </article>

            <nav aria-label="Inne realizacje" className="border-t border-line">
                <div className="shell grid sm:grid-cols-2">
                    <Link
                        href={`/realizacje/${previous.id}`}
                        className="group flex flex-col gap-2 border-b border-line py-10 sm:border-b-0 sm:border-r sm:pr-10"
                    >
                        <span className="label flex items-center gap-2">
                            <ArrowLeft className="h-4 w-4 transition-transform duration-500 ease-out-expo group-hover:-translate-x-1" aria-hidden="true" />
                            Poprzednia realizacja
                        </span>
                        <span className="display display-md">{previous.title}</span>
                    </Link>
                    <Link
                        href={`/realizacje/${next.id}`}
                        className="group flex flex-col gap-2 py-10 sm:items-end sm:pl-10 sm:text-right"
                    >
                        <span className="label flex items-center gap-2">
                            Następna realizacja
                            <ArrowRight className="h-4 w-4 transition-transform duration-500 ease-out-expo group-hover:translate-x-1" aria-hidden="true" />
                        </span>
                        <span className="display display-md">{next.title}</span>
                    </Link>
                </div>
            </nav>

            <CtaBand
                title={project.customCta ? project.customCta.title : "Potrzebujesz solidnego oprogramowania?"}
                description={
                    project.customCta
                        ? project.customCta.description
                        : "Zaprojektuję i wdrożę system dopasowany do specyfiki Twojego biznesu."
                }
            />
        </main>
    );
}
