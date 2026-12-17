import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const ogSize = { width: 1200, height: 630 };

const asset = (path: string) => readFile(join(process.cwd(), "src/assets", path));

// Zasoby nie zależą od żądania — czytane raz, na poziomie modułu
const fonts = Promise.all([
    asset("fonts/archivo-latin-800-normal.woff"),
    asset("fonts/archivo-latin-ext-800-normal.woff"),
    asset("fonts/archivo-latin-500-normal.woff"),
    asset("fonts/archivo-latin-ext-500-normal.woff"),
]);
const render = asset("render/slashes-dark.png").then((buffer) => `data:image/png;base64,${buffer.toString("base64")}`);

/** Wspólny szablon obrazków Open Graph: nagłówek po lewej, render 3D znaku "//" po prawej. */
export async function ogImage({ title, kicker }: { title: string; kicker: string }) {
    const [bold, boldExt, medium, mediumExt] = await fonts;
    const slashes = await render;
    const titleSize = title.length > 42 ? 58 : title.length > 26 ? 70 : 88;

    return new ImageResponse(
        (
            <div
                style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    position: "relative",
                    background: "#070b16",
                    color: "#eef2f6",
                    fontFamily: "Archivo",
                }}
            >
                <div
                    style={{
                        position: "absolute",
                        right: -140,
                        top: -120,
                        width: 880,
                        height: 880,
                        display: "flex",
                        backgroundImage: "radial-gradient(circle at center, rgba(16,185,129,0.34), rgba(16,185,129,0) 62%)",
                    }}
                />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={slashes} alt="" width={640} height={640} style={{ position: "absolute", right: -24, top: -6 }} />

                <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "64px 72px", width: 760 }}>
                    <div style={{ display: "flex", alignItems: "center" }}>
                        <svg width="56" height="39" viewBox="0 0 65 45">
                            <path d="M0 45 25 0h15L15 45Z" fill="#eef2f6" />
                            <path d="M25 45 50 0h15L40 45Z" fill="#10b981" />
                        </svg>
                        <div style={{ display: "flex", marginLeft: 18, fontSize: 38, fontWeight: 800, letterSpacing: -1.6 }}>
                            Automatyzuj<span style={{ color: "#34d399" }}>.it</span>
                        </div>
                    </div>

                    <div style={{ display: "flex", flexDirection: "column" }}>
                        <div style={{ display: "flex", fontSize: 27, fontWeight: 500, color: "#34d399", marginBottom: 20 }}>{kicker}</div>
                        <div style={{ display: "flex", fontSize: titleSize, fontWeight: 800, lineHeight: 1.02, letterSpacing: -2.6 }}>
                            {title}
                        </div>
                    </div>

                    <div style={{ display: "flex", fontSize: 25, fontWeight: 500, color: "#94a3b8" }}>
                        {siteConfig.url.replace("https://", "")}
                        <span style={{ margin: "0 16px", color: "#334155" }}>/</span>
                        {siteConfig.contact.phone}
                    </div>
                </div>
            </div>
        ),
        {
            ...ogSize,
            fonts: [
                { name: "Archivo", data: bold, weight: 800, style: "normal" },
                { name: "Archivo", data: boldExt, weight: 800, style: "normal" },
                { name: "Archivo", data: medium, weight: 500, style: "normal" },
                { name: "Archivo", data: mediumExt, weight: 500, style: "normal" },
            ],
        },
    );
}
