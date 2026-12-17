import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { faqs } from "@/content/faq";
import { projects } from "@/content/projects";
import { seoCities } from "@/content/seo-cities";
import { services } from "@/content/Services";
import type { IProject } from "@/types/project";

type City = (typeof seoCities)[number];

export const ids = {
    organization: `${siteConfig.url}/#organization`,
    website: `${siteConfig.url}/#website`,
    person: `${siteConfig.url}/#jakub-lawniczak`,
};

export function absoluteUrl(path = "/") {
    if (path.startsWith("http")) return path;
    return `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;
}

/** Komplet metadanych podstrony: kanoniczny adres + spójne Open Graph / Twitter. */
export function pageMetadata({
    title,
    description,
    path,
    type = "website",
}: {
    title: string;
    description: string;
    path: string;
    type?: "website" | "article";
}): Metadata {
    return {
        title,
        description,
        alternates: { canonical: path },
        openGraph: {
            type,
            locale: siteConfig.locale,
            siteName: siteConfig.shortName,
            title,
            description,
            url: path,
        },
        twitter: {
            card: "summary_large_image",
            title,
            description,
        },
    };
}

/** Stała data ostatniej istotnej zmiany treści — używana w mapie strony i danych strukturalnych. */
export const CONTENT_UPDATED = "2026-12-08";

const person = {
    "@type": "Person",
    "@id": ids.person,
    name: siteConfig.founder.name,
    jobTitle: siteConfig.founder.jobTitle,
    url: siteConfig.url,
    worksFor: { "@id": ids.organization },
    sameAs: [siteConfig.links.github, siteConfig.links.linkedin],
    knowsAbout: ["Next.js", "React", "TypeScript", ".NET", "PHP", "PostgreSQL", "E-commerce", "Automatyzacja procesów biznesowych"],
    address: {
        "@type": "PostalAddress",
        addressLocality: siteConfig.contact.locality,
        addressRegion: siteConfig.contact.region,
        addressCountry: siteConfig.contact.country,
    },
};

const organization = {
    "@type": "ProfessionalService",
    "@id": ids.organization,
    name: siteConfig.shortName,
    url: siteConfig.url,
    description: siteConfig.description,
    slogan: "Szybkie strony i systemy, które automatyzują biznes.",
    logo: {
        "@type": "ImageObject",
        url: absoluteUrl("/logo.png"),
    },
    image: absoluteUrl("/opengraph-image"),
    email: siteConfig.contact.email,
    telephone: siteConfig.contact.phone,
    priceRange: `od ${siteConfig.priceFrom} zł`,
    currenciesAccepted: "PLN",
    address: {
        "@type": "PostalAddress",
        addressLocality: siteConfig.contact.locality,
        addressRegion: siteConfig.contact.region,
        addressCountry: siteConfig.contact.country,
    },
    areaServed: [
        { "@type": "Country", name: "Polska" },
        ...seoCities.map((city) => ({ "@type": "City", name: city.name })),
    ],
    founder: { "@id": ids.person },
    sameAs: [siteConfig.links.github, siteConfig.links.linkedin],
    contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        telephone: siteConfig.contact.phone,
        email: siteConfig.contact.email,
        availableLanguage: ["pl"],
        areaServed: "PL",
    },
    hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Oferta",
        itemListElement: services.map((service) => ({
            "@type": "Offer",
            itemOffered: {
                "@type": "Service",
                name: service.title,
                description: service.description,
                provider: { "@id": ids.organization },
            },
        })),
    },
};

const website = {
    "@type": "WebSite",
    "@id": ids.website,
    url: siteConfig.url,
    name: siteConfig.shortName,
    description: siteConfig.description,
    inLanguage: "pl-PL",
    publisher: { "@id": ids.organization },
};

export function siteGraph() {
    return {
        "@context": "https://schema.org",
        "@graph": [organization, website, person],
    };
}

export function breadcrumbs(items: { name: string; path: string }[]) {
    return {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: items.map((item, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: item.name,
            item: absoluteUrl(item.path),
        })),
    };
}

export function faqPage(path: string) {
    return {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "@id": `${absoluteUrl(path)}#faq`,
        inLanguage: "pl-PL",
        mainEntity: faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
                "@type": "Answer",
                text: faq.answer,
            },
        })),
    };
}

export function homePage() {
    return {
        "@context": "https://schema.org",
        "@type": "WebPage",
        "@id": `${siteConfig.url}/#webpage`,
        url: siteConfig.url,
        name: siteConfig.name,
        description: siteConfig.description,
        inLanguage: "pl-PL",
        isPartOf: { "@id": ids.website },
        about: { "@id": ids.organization },
        dateModified: CONTENT_UPDATED,
        primaryImageOfPage: absoluteUrl("/opengraph-image"),
    };
}

export function projectList(path: string) {
    return {
        "@context": "https://schema.org",
        "@type": "ItemList",
        "@id": `${absoluteUrl(path)}#realizacje`,
        name: "Realizacje",
        numberOfItems: projects.length,
        itemListElement: projects.map((project, index) => ({
            "@type": "ListItem",
            position: index + 1,
            url: absoluteUrl(`/realizacje/${project.id}`),
            name: `${project.title} — ${project.subtitle}`,
        })),
    };
}

export function projectWork(project: IProject) {
    const url = absoluteUrl(`/realizacje/${project.id}`);
    return {
        "@context": "https://schema.org",
        "@type": "CreativeWork",
        "@id": `${url}#case-study`,
        url,
        name: project.title,
        headline: `${project.title} — ${project.subtitle}`,
        description: project.description,
        abstract: project.businessImpact,
        inLanguage: "pl-PL",
        genre: project.subtitle,
        keywords: project.techStack.join(", "),
        image: [project.imagePath, ...project.desktopGallery.slice(0, 5)].map((src) => absoluteUrl(src)),
        creator: { "@id": ids.person },
        publisher: { "@id": ids.organization },
        dateModified: CONTENT_UPDATED,
        mainEntityOfPage: url,
        ...(project.liveUrl ? { sameAs: project.liveUrl } : {}),
    };
}

export function cityService(city: City) {
    const url = absoluteUrl(`/tworzenie-stron/${city.slug}`);
    return {
        "@context": "https://schema.org",
        "@type": "Service",
        "@id": `${url}#service`,
        url,
        name: `Tworzenie stron internetowych ${city.preposition} ${city.locative}`,
        serviceType: "Tworzenie stron internetowych",
        description: `Strony internetowe, sklepy online i systemy rezerwacji dla firm ${city.preposition} ${city.locative} i okolicach.`,
        provider: { "@id": ids.organization },
        areaServed: { "@type": "City", name: city.name },
        offers: {
            "@type": "Offer",
            priceCurrency: "PLN",
            priceSpecification: {
                "@type": "PriceSpecification",
                minPrice: siteConfig.priceFrom,
                priceCurrency: "PLN",
            },
        },
    };
}
