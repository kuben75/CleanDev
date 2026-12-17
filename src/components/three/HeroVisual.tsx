"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { useTheme } from "next-themes";
import { useInView, useMediaQuery, useMounted, usePrefersReducedMotion } from "@/lib/hooks";

const SlashScene = dynamic(() => import("@/components/three/SlashScene"), { ssr: false });

function supportsWebGL() {
    try {
        const canvas = document.createElement("canvas");
        return Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"));
    } catch {
        return false;
    }
}

class SceneBoundary extends React.Component<{ children: React.ReactNode; onError: () => void }, { failed: boolean }> {
    state = { failed: false };
    static getDerivedStateFromError() {
        return { failed: true };
    }
    componentDidCatch() {
        this.props.onError();
    }
    render() {
        return this.state.failed ? null : this.props.children;
    }
}

/**
 * Plakat: wyrenderowany kadr tej samej sceny 3D, widoczny od pierwszej klatki.
 * Scena WebGL doładowuje się w tle i płynnie go zastępuje; bez WebGL plakat zostaje.
 */
export default function HeroVisual({ className = "" }: { className?: string }) {
    const [containerRef, inView] = useInView<HTMLDivElement>({ once: false, rootMargin: "120px", threshold: 0 });
    const [load, setLoad] = useState(false);
    const [ready, setReady] = useState(false);
    const [failed, setFailed] = useState(false);
    const [tabVisible, setTabVisible] = useState(true);
    const { resolvedTheme } = useTheme();
    const mounted = useMounted();
    const reducedMotion = usePrefersReducedMotion();
    const lite = useMediaQuery("(max-width: 63.99rem), (pointer: coarse)");

    useEffect(() => {
        if (!supportsWebGL()) return;
        // Scena startuje dopiero, gdy przeglądarka skończy pierwsze malowanie treści
        let idleId: number | undefined;
        let timeoutId: ReturnType<typeof setTimeout> | undefined;
        const start = () => setLoad(true);
        if ("requestIdleCallback" in window) idleId = window.requestIdleCallback(start, { timeout: 1500 });
        else timeoutId = setTimeout(start, 500);

        const onVisibility = () => setTabVisible(document.visibilityState === "visible");
        document.addEventListener("visibilitychange", onVisibility);
        return () => {
            if (idleId !== undefined) window.cancelIdleCallback(idleId);
            if (timeoutId !== undefined) clearTimeout(timeoutId);
            document.removeEventListener("visibilitychange", onVisibility);
        };
    }, []);

    const showScene = load && mounted && !failed;

    return (
        <div ref={containerRef} className={`[container-type:size] ${className}`} aria-hidden="true">
            <div
                className={`hero-poster absolute inset-0 m-auto transition-opacity duration-1000 ${
                    ready ? "opacity-0" : "opacity-100"
                }`}
            />
            {showScene && (
                <div className={`absolute inset-0 transition-opacity duration-1000 ${ready ? "opacity-100" : "opacity-0"}`}>
                    <SceneBoundary onError={() => setFailed(true)}>
                        <SlashScene
                            dark={resolvedTheme === "dark"}
                            active={inView && tabVisible}
                            lite={lite}
                            reducedMotion={reducedMotion}
                            onReady={() => setReady(true)}
                        />
                    </SceneBoundary>
                </div>
            )}
        </div>
    );
}
