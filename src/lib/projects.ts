import { projects } from "@/content/projects";
import type { IProject } from "@/types/project";

// Kolejność prezentacji: najpierw wdrożenia komercyjne, na końcu projekt inżynierski
const order = ["mindcare", "cleandaw", "hatsumi", "medisure"];

export const orderedProjects: IProject[] = [...projects].sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));

export const featuredProjects = orderedProjects.slice(0, 3);

export function getProject(id: string) {
    return projects.find((project) => project.id === id);
}

/** Domena do pokazania w pasku okna przeglądarki. */
export function displayUrl(project: IProject) {
    if (!project.liveUrl) return undefined;
    try {
        return new URL(project.liveUrl).hostname.replace(/^www\./, "");
    } catch {
        return undefined;
    }
}

export function neighbours(id: string) {
    const index = orderedProjects.findIndex((project) => project.id === id);
    const count = orderedProjects.length;
    return {
        previous: orderedProjects[(index - 1 + count) % count],
        next: orderedProjects[(index + 1) % count],
    };
}
