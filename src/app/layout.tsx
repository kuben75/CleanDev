import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import React from "react";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ScrollToTop from "@/components/ui/ScrollToTop";
import CookieBanner from "@/components/ui/CookieBanner";
import QuoteDialog from "@/components/ui/QuoteDialog";
import JsonLd from "@/components/JsonLd";
import { siteConfig } from "@/config/site";
import { siteGraph } from "@/lib/seo";

// Jedna zmienna rodzina: oś szerokości (wdth) rozdziela role — nagłówki, tekst, cyfry.
const archivo = Archivo({
    subsets: ["latin", "latin-ext"],
    axes: ["wdth"],
    display: "swap",
    variable: "--font-archivo",
});

export const metadata: Metadata = {
    metadataBase: new URL(siteConfig.url),
    title: {
        default: siteConfig.name,
        template: `%s | ${siteConfig.shortName}`,
    },
    description: siteConfig.description,
    applicationName: siteConfig.shortName,
    authors: [{ name: siteConfig.founder.name, url: siteConfig.url }],
    creator: siteConfig.founder.name,
    publisher: siteConfig.shortName,
    category: "technology",
    formatDetection: { telephone: true, email: true, address: false },
    openGraph: {
        type: "website",
        locale: siteConfig.locale,
        url: siteConfig.url,
        title: siteConfig.name,
        description: siteConfig.description,
        siteName: siteConfig.shortName,
    },
    twitter: {
        card: "summary_large_image",
        title: siteConfig.name,
        description: siteConfig.description,
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
        },
    },
};

export const viewport: Viewport = {
    width: "device-width",
    initialScale: 1,
    viewportFit: "cover",
    themeColor: [
        { media: "(prefers-color-scheme: light)", color: "#f3f5f4" },
        { media: "(prefers-color-scheme: dark)", color: "#070b16" },
    ],
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="pl" className={archivo.variable} suppressHydrationWarning={true}>
            <body className="antialiased">
                <JsonLd data={siteGraph()} />
                <ThemeProvider attribute="class" defaultTheme="system" enableSystem={true} disableTransitionOnChange={true}>
                    <a
                        href="#tresc"
                        className="btn btn-ink fixed left-3 top-3 z-[100] -translate-y-[200%] focus-visible:translate-y-0"
                    >
                        Przejdź do treści
                    </a>
                    <Navbar />
                    <div id="tresc">{children}</div>
                    <Footer />
                    <ScrollToTop />
                    <QuoteDialog />
                    <CookieBanner />
                    <Analytics />
                    <SpeedInsights />
                </ThemeProvider>
            </body>
        </html>
    );
}
