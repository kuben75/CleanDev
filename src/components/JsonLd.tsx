/** Dane strukturalne schema.org. Znak "<" jest eskejpowany, żeby treść nie mogła zamknąć tagu script. */
export default function JsonLd({ data }: { data: unknown }) {
    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
        />
    );
}
