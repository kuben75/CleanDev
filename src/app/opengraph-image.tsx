import { ogImage, ogSize } from "@/lib/og";

export const alt = "Automatyzuj.it — szybkie strony i systemy, które automatyzują biznes";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
    return ogImage({
        kicker: "Strony, sklepy i systemy dla firm",
        title: "Szybkie strony i systemy, które automatyzują biznes.",
    });
}
