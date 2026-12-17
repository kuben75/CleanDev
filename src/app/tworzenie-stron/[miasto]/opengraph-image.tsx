import { seoCities } from "@/content/seo-cities";
import { ogImage, ogSize } from "@/lib/og";

export const alt = "Strony internetowe dla firm — Automatyzuj.it";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
    return seoCities.map((city) => ({ miasto: city.slug }));
}

export default async function Image({ params }: { params: Promise<{ miasto: string }> }) {
    const { miasto } = await params;
    const city = seoCities.find((c) => c.slug === miasto);

    return ogImage({
        kicker: city ? `Lokalnie ${city.preposition} ${city.locative}, zdalnie w całej Polsce` : "Strony, sklepy i systemy dla firm",
        title: city ? `Strony internetowe dla firm ${city.preposition} ${city.locative}` : "Strony internetowe dla firm",
    });
}
