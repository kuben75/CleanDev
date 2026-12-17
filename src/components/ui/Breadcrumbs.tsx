import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { breadcrumbs } from "@/lib/seo";

export interface Crumb {
    name: string;
    path: string;
}

/** Okruszki: widoczna nawigacja + BreadcrumbList dla wyszukiwarek. Ostatni element to bieżąca strona. */
export default function Breadcrumbs({ items }: { items: Crumb[] }) {
    const trail = [{ name: "Strona główna", path: "/" }, ...items];

    return (
        <>
            <JsonLd data={breadcrumbs(trail)} />
            <nav aria-label="Okruszki" className="text-[0.9rem] font-medium text-muted">
                <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    {trail.map((item, index) => {
                        const last = index === trail.length - 1;
                        return (
                            <li key={item.path} className="flex items-center gap-2">
                                {index > 0 && (
                                    <span aria-hidden="true" className="h-3 w-1 -skew-x-[29deg] bg-line-strong" />
                                )}
                                {last ? (
                                    <span aria-current="page" className="text-ink-soft">
                                        {item.name}
                                    </span>
                                ) : (
                                    <Link href={item.path} className="link-quiet transition-colors hover:text-ink">
                                        {item.name}
                                    </Link>
                                )}
                            </li>
                        );
                    })}
                </ol>
            </nav>
        </>
    );
}
