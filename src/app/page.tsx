import type { Metadata } from "next";
import Hero from "@/components/sections/Hero";
import Services from "@/components/sections/Services";
import AutomationFlow from "@/components/sections/AutomationFlow";
import Portfolio from "@/components/sections/Portfolio";
import About from "@/components/sections/About";
import Process from "@/components/sections/Process";
import FAQ from "@/components/sections/FAQ";
import Contact from "@/components/sections/Contact";
import JsonLd from "@/components/JsonLd";
import { siteConfig } from "@/config/site";
import { faqPage, homePage, projectList } from "@/lib/seo";

export const metadata: Metadata = {
    alternates: { canonical: "/" },
    openGraph: {
        type: "website",
        locale: siteConfig.locale,
        siteName: siteConfig.shortName,
        title: siteConfig.name,
        description: siteConfig.description,
        url: "/",
    },
};

export default function Home() {
    return (
        <main>
            <JsonLd data={homePage()} />
            <JsonLd data={faqPage("/")} />
            <JsonLd data={projectList("/")} />
            <Hero />
            <Services />
            <AutomationFlow />
            <Portfolio />
            <About />
            <Process />
            <FAQ />
            <Contact />
        </main>
    );
}
