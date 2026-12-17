import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import DeviceStage from "@/components/ui/DeviceStage";
import StatusBadge from "@/components/ui/StatusBadge";
import { projects } from "@/content/projects";
import { displayUrl, featuredProjects } from "@/lib/projects";

export default function Portfolio() {
    return (
        <section id="realizacje" className="section">
            <div className="shell">
                <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-12">
                    <h2 className="display display-lg lg:col-span-7">Wybrane realizacje</h2>
                    <div className="lg:col-span-5">
                        <p className="lead">Flagowe systemy i aplikacje, które rozwiązują realne problemy biznesowe.</p>
                        <Link href="/realizacje" className="link mt-4 inline-block font-semibold text-ink">
                            Zobacz wszystkie projekty ({projects.length})
                        </Link>
                    </div>
                </div>

                <div className="mt-16 space-y-24 lg:mt-24 lg:space-y-40">
                    {featuredProjects.map((project, index) => {
                        const flip = index % 2 === 1;
                        return (
                            <article key={project.id} className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
                                <Link
                                    href={`/realizacje/${project.id}`}
                                    aria-label={`${project.title} — zobacz case study`}
                                    className={`block lg:col-span-7 ${flip ? "lg:order-2" : ""}`}
                                >
                                    <DeviceStage
                                        desktopSrc={project.imagePath}
                                        mobileSrc={project.mobileGallery?.[0]}
                                        title={project.title}
                                        url={displayUrl(project)}
                                        flip={flip}
                                    />
                                </Link>

                                <div className={`lg:col-span-5 ${flip ? "lg:order-1" : ""}`}>
                                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                                        <StatusBadge status={project.status} />
                                        <span className="label">{project.subtitle}</span>
                                    </div>

                                    <h3 className="display display-lg mt-5">{project.title}</h3>
                                    <p className="lead mt-5">{project.description}</p>

                                    <div className="mt-7 border-l-2 border-accent pl-5">
                                        <p className="label">Co to daje</p>
                                        <p className="mt-1.5 font-medium leading-relaxed text-ink">{project.businessImpact}</p>
                                    </div>

                                    <ul className="mt-7 flex flex-wrap gap-2" aria-label="Technologie">
                                        {project.techStack.map((tech) => (
                                            <li key={tech} className="chip">
                                                {tech}
                                            </li>
                                        ))}
                                    </ul>

                                    <Link href={`/realizacje/${project.id}`} className="btn btn-ghost mt-9">
                                        Zobacz szczegóły
                                        <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                                    </Link>
                                </div>
                            </article>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
