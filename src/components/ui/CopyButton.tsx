"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

export default function CopyButton({ value, label }: { value: string; label: string }) {
    const [copied, setCopied] = useState(false);

    async function handleCopy() {
        try {
            await navigator.clipboard.writeText(value);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            /* schowek niedostępny — link obok nadal działa */
        }
    }

    return (
        <button
            type="button"
            onClick={handleCopy}
            aria-label={copied ? "Skopiowano" : label}
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full text-muted transition-colors hover:bg-ink/8 hover:text-ink"
        >
            {copied ? <Check className="h-5 w-5 text-accent-ink" /> : <Copy className="h-5 w-5" />}
            <span className="sr-only" role="status">
                {copied ? "Skopiowano do schowka" : ""}
            </span>
        </button>
    );
}
