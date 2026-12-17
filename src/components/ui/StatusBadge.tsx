import type { IProject } from "@/types/project";

const tone: Record<IProject["status"], { dot: string; label: string }> = {
    Live: { dot: "bg-accent", label: "Działa na żywo" },
    Wdrożenie: { dot: "bg-sky-500", label: "W trakcie wdrożenia" },
    "Środowisko testowe": { dot: "bg-amber-500", label: "Środowisko testowe" },
};

export default function StatusBadge({ status }: { status: IProject["status"] }) {
    const { dot, label } = tone[status];
    return (
        <span className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-raised px-3 py-1 text-[0.8rem] font-semibold text-ink-soft">
            <span className="relative flex h-2 w-2">
                {status === "Live" && (
                    <span className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-60 ${dot}`} />
                )}
                <span className={`relative inline-flex h-2 w-2 rounded-full ${dot}`} />
            </span>
            {label}
        </span>
    );
}
