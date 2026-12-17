"use client";

import { useEffect, useRef, useState } from "react";
import { Video } from "lucide-react";
import { siteConfig } from "@/config/site";

export default function CalButton({ className = "btn btn-ghost w-full" }: { className?: string }) {
    const [isLoaded, setIsLoaded] = useState(false);
    const buttonRef = useRef<HTMLButtonElement | null>(null);

    useEffect(() => {
        if (typeof window === "undefined" || isLoaded) return;

        const node = buttonRef.current;
        if (!node) return;

        // Skrypt Cal.com ładuje się dopiero, gdy przycisk zbliża się do kadru
        const observer = new IntersectionObserver(
            (entries) => {
                const [entry] = entries;
                if (!entry?.isIntersecting) return;

                setIsLoaded(true);
                observer.disconnect();

                // Biblioteka Cal.com trafia do przeglądarki dopiero tutaj — nie obciąża pierwszego ładowania
                import("@calcom/embed-react")
                    .then(({ getCalApi }) => getCalApi({}))
                    .then((cal) => {
                        cal("ui", {
                            styles: { branding: { brandColor: "#10b981" } },
                            hideEventTypeDetails: false,
                            layout: "month_view",
                        });
                    })
                    .catch((error) => {
                        console.error("Failed to initialize Cal.com", error);
                    });
            },
            { rootMargin: "200px" },
        );

        observer.observe(node);

        return () => observer.disconnect();
    }, [isLoaded]);

    return (
        <button
            ref={buttonRef}
            type="button"
            data-cal-link={siteConfig.calLink}
            data-cal-config='{"layout":"month_view"}'
            className={className}
        >
            <Video className="h-5 w-5" aria-hidden="true" />
            Zarezerwuj wideo-rozmowę
        </button>
    );
}
