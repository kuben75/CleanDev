import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
    return new ImageResponse(
        (
            <div
                style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: "#070b16",
                }}
            >
                <svg width="128" height="88" viewBox="0 0 65 45">
                    <path d="M0 45 25 0h15L15 45Z" fill="#eef2f6" />
                    <path d="M25 45 50 0h15L40 45Z" fill="#10b981" />
                </svg>
            </div>
        ),
        size,
    );
}
