"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const noopSubscribe = () => () => {};

/** true dopiero po hydracji — bez setState w efekcie. */
export function useMounted() {
    return useSyncExternalStore(
        noopSubscribe,
        () => true,
        () => false,
    );
}

function subscribeMedia(query: string) {
    return (onChange: () => void) => {
        const mql = window.matchMedia(query);
        mql.addEventListener("change", onChange);
        return () => mql.removeEventListener("change", onChange);
    };
}

export function useMediaQuery(query: string, serverValue = false) {
    return useSyncExternalStore(
        subscribeMedia(query),
        () => window.matchMedia(query).matches,
        () => serverValue,
    );
}

export function usePrefersReducedMotion() {
    return useMediaQuery("(prefers-reduced-motion: reduce)");
}

/** Jednorazowo (lub na bieżąco) informuje, czy element jest w kadrze. */
export function useInView<T extends Element>(options?: { once?: boolean; rootMargin?: string; threshold?: number }) {
    const { once = true, rootMargin = "0px 0px -12% 0px", threshold = 0.15 } = options ?? {};
    const ref = useRef<T | null>(null);
    const [inView, setInView] = useState(false);

    useEffect(() => {
        const node = ref.current;
        if (!node) return;
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setInView(true);
                    if (once) observer.disconnect();
                } else if (!once) {
                    setInView(false);
                }
            },
            { rootMargin, threshold },
        );
        observer.observe(node);
        return () => observer.disconnect();
    }, [once, rootMargin, threshold]);

    return [ref, inView] as const;
}

/* ——— Zgoda na cookies (localStorage jako zewnętrzny store) ——— */

const CONSENT_KEY = "cookieConsent";
const consentListeners = new Set<() => void>();

function readConsent() {
    try {
        return localStorage.getItem(CONSENT_KEY) === "true";
    } catch {
        return true;
    }
}

export function acceptCookies() {
    try {
        localStorage.setItem(CONSENT_KEY, "true");
    } catch {
        /* tryb prywatny — nic nie zapisujemy */
    }
    consentListeners.forEach((listener) => listener());
}

export function useCookieConsent() {
    return useSyncExternalStore(
        (onChange) => {
            consentListeners.add(onChange);
            window.addEventListener("storage", onChange);
            return () => {
                consentListeners.delete(onChange);
                window.removeEventListener("storage", onChange);
            };
        },
        readConsent,
        () => true,
    );
}
