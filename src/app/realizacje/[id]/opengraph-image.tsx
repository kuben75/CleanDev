import { projects } from "@/content/projects";
import { getProject } from "@/lib/projects";
import { ogImage, ogSize } from "@/lib/og";

export const alt = "Realizacja — Automatyzuj.it";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
    return projects.map((project) => ({ id: project.id }));
}

export default async function Image({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const project = getProject(id);

    return ogImage({
        kicker: project ? `Realizacja: ${project.subtitle}` : "Realizacje",
        title: project ? project.title : "Strony, sklepy i systemy dla firm",
    });
}
