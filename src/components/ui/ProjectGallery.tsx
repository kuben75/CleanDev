"use client";

import { useState } from "react";
import Image from "next/image";
import { Maximize2 } from "lucide-react";
import Lightbox from "yet-another-react-lightbox";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import "yet-another-react-lightbox/styles.css";
import { IProjectGalleryProps } from "@/types/project.gallery";

export default function ProjectGallery({ desktopGallery, mobileGallery = [], title }: IProjectGalleryProps) {
    const [index, setIndex] = useState(-1);

    const slides = [...desktopGallery, ...mobileGallery].map((src) => ({ src }));

    return (
        <div className="space-y-16">
            {desktopGallery.length > 0 && (
                <div>
                    <h3 className="display-sm mb-6">Widoki na komputerze</h3>
                    <ul className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-7">
                        {desktopGallery.map((src, idx) => (
                            <li key={src}>
                                <button
                                    type="button"
                                    onClick={() => setIndex(idx)}
                                    aria-label={`Powiększ zrzut ekranu ${idx + 1} z ${desktopGallery.length} — ${title}, komputer`}
                                    className="group relative block aspect-[16/10] w-full cursor-zoom-in overflow-hidden rounded-lg border border-line-strong bg-sunken"
                                >
                                    <Image
                                        src={src}
                                        alt={`${title} — zrzut ekranu ${idx + 1}, widok na komputerze`}
                                        fill
                                        quality={90}
                                        sizes="(max-width: 768px) 92vw, 44vw"
                                        className="object-cover object-top transition-transform duration-700 ease-out-expo group-hover:scale-[1.03]"
                                    />
                                    <span className="absolute bottom-3 right-3 grid h-10 w-10 place-items-center rounded-full bg-[#070b16]/80 text-white opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                                        <Maximize2 className="h-4 w-4" aria-hidden="true" />
                                    </span>
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
            )}

            {mobileGallery.length > 0 && (
                <div>
                    <h3 className="display-sm mb-6">Widoki na telefonie</h3>
                    <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 md:gap-6 lg:grid-cols-6">
                        {mobileGallery.map((src, idx) => (
                            <li key={src}>
                                <button
                                    type="button"
                                    onClick={() => setIndex(desktopGallery.length + idx)}
                                    aria-label={`Powiększ zrzut ekranu ${idx + 1} z ${mobileGallery.length} — ${title}, telefon`}
                                    className="group relative block aspect-[9/19.4] w-full cursor-zoom-in overflow-hidden rounded-[1.4rem] border-[5px] border-[#0b101c] bg-[#0b101c] shadow-[var(--shadow-stage)]"
                                >
                                    <Image
                                        src={src}
                                        alt={`${title} — zrzut ekranu ${idx + 1}, widok na telefonie`}
                                        fill
                                        quality={90}
                                        sizes="(max-width: 768px) 44vw, 16vw"
                                        className="rounded-[1rem] object-cover object-top transition-transform duration-700 ease-out-expo group-hover:scale-[1.03]"
                                    />
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
            )}

            <Lightbox
                open={index >= 0}
                index={index}
                close={() => setIndex(-1)}
                slides={slides}
                plugins={[Zoom]}
                animation={{ swipe: 250 }}
            />
        </div>
    );
}
