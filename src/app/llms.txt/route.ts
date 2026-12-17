import { siteConfig } from "@/config/site";
import { faqs } from "@/content/faq";
import { seoCities } from "@/content/seo-cities";
import { services } from "@/content/Services";
import { orderedProjects } from "@/lib/projects";
import { absoluteUrl } from "@/lib/seo";

export const dynamic = "force-static";

/**
 * /llms.txt — streszczenie serwisu dla asystentów AI (ChatGPT, Claude, Perplexity),
 * generowane z tych samych danych co strona, więc nigdy się z nią nie rozjeżdża.
 */
export function GET() {
    const lines = [
        `# ${siteConfig.shortName}`,
        "",
        `> ${siteConfig.description}`,
        "",
        `${siteConfig.founder.name} — niezależny inżynier oprogramowania z miejscowości ${siteConfig.contact.locality} (okolice Poznania). Pracuje zdalnie dla firm z całej Polski. Kod pisany na zamówienie w Next.js, React, .NET i PHP, bez WordPressa i gotowych szablonów. Proste strony firmowe od ${siteConfig.priceFrom} zł, systemy i sklepy wyceniane indywidualnie. Rozliczenie fakturą VAT przez Useme.`,
        "",
        "## Kontakt",
        "",
        `- Telefon: ${siteConfig.contact.phone}`,
        `- E-mail: ${siteConfig.contact.email}`,
        `- Formularz wyceny: ${absoluteUrl("/#kontakt")}`,
        "",
        "## Oferta",
        "",
        ...services.map((service) => `- ${service.title}: ${service.description}`),
        "",
        "## Realizacje",
        "",
        ...orderedProjects.map(
            (project) =>
                `- [${project.title} — ${project.subtitle}](${absoluteUrl(`/realizacje/${project.id}`)}): ${project.description}`,
        ),
        "",
        "## Lokalnie",
        "",
        ...seoCities.map(
            (city) => `- [Tworzenie stron ${city.name}](${absoluteUrl(`/tworzenie-stron/${city.slug}`)})`,
        ),
        "",
        "## Częste pytania",
        "",
        ...faqs.flatMap((faq) => [`### ${faq.question}`, "", faq.answer, ""]),
    ];

    return new Response(lines.join("\n"), {
        headers: {
            "Content-Type": "text/plain; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
        },
    });
}
