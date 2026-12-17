import { MetadataRoute } from "next";
import { seoCities } from "@/content/seo-cities";
import { orderedProjects } from "@/lib/projects";
import { absoluteUrl, CONTENT_UPDATED } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
    const lastModified = CONTENT_UPDATED;

    return [
        {
            url: absoluteUrl("/"),
            lastModified,
            changeFrequency: "weekly",
            priority: 1,
            images: orderedProjects.map((project) => absoluteUrl(project.imagePath)),
        },
        {
            url: absoluteUrl("/realizacje"),
            lastModified,
            changeFrequency: "weekly",
            priority: 0.9,
            images: orderedProjects.map((project) => absoluteUrl(project.imagePath)),
        },
        ...orderedProjects.map((project) => ({
            url: absoluteUrl(`/realizacje/${project.id}`),
            lastModified,
            changeFrequency: "monthly" as const,
            priority: 0.8,
            images: [...new Set([project.imagePath, ...project.desktopGallery, ...(project.mobileGallery ?? [])])].map((src) =>
                absoluteUrl(src),
            ),
        })),
        ...seoCities.map((city) => ({
            url: absoluteUrl(`/tworzenie-stron/${city.slug}`),
            lastModified,
            changeFrequency: "monthly" as const,
            priority: 0.8,
        })),
        {
            url: absoluteUrl("/polityka-prywatnosci"),
            lastModified,
            changeFrequency: "yearly",
            priority: 0.2,
        },
    ];
}
