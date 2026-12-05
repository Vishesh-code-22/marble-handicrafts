"use client";

import Image from "next/image";
import { useState } from "react";

type ProductGalleryProps = {
    photos: string[];
    name: string;
};

export default function ProductGallery({ photos, name }: ProductGalleryProps) {
    const [active, setActive] = useState(0);
    const current = photos[active];

    return (
        <div className="flex flex-col gap-space-sm">
            <div className="relative aspect-4/5 w-full overflow-hidden rounded-xl bg-primary-container shadow-md">
                {current && (
                    <Image
                        src={current}
                        alt={`${name} - photo ${active + 1}`}
                        fill
                        priority
                        sizes="(min-width: 1024px) 50vw, 100vw"
                        className="object-cover"
                    />
                )}
                <span className="absolute left-4 top-4 rounded-full bg-marble/90 px-3 py-1.5 text-label-md uppercase tracking-wider text-on-surface shadow-sm backdrop-blur-md">
                    Hand-Carved · Jaipur
                </span>
            </div>

            {photos.length > 1 && (
                <div className="grid grid-cols-4 gap-space-xs md:gap-space-sm">
                    {photos.map((photo, i) => (
                        <button
                            key={photo}
                            type="button"
                            onClick={() => setActive(i)}
                            aria-label={`Show photo ${i + 1}`}
                            aria-current={i === active}
                            className={`relative aspect-square overflow-hidden rounded-lg bg-primary-container shadow-sm transition-all duration-200 hover:scale-[1.02] hover:opacity-100 ${
                                i === active ? "opacity-100" : "opacity-70"
                            }`}
                        >
                            <Image
                                src={photo}
                                alt=""
                                fill
                                sizes="(min-width: 1024px) 12vw, 25vw"
                                className="object-cover"
                            />
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}
