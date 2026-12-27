// components/admin/products/ProductImages.tsx
"use client";

import { uploadImage, validateImageFile } from "@/lib/cloudinary/client";
import { ImagePlus, LoaderCircle, Star, X } from "lucide-react";
import Image from "next/image";
import { type Dispatch, type SetStateAction, useState } from "react";

const MAX_PHOTOS = 8;

type Props = {
    photos: string[];
    setPhotos: Dispatch<SetStateAction<string[]>>;
    uploadingCount: number;
    setUploadingCount: Dispatch<SetStateAction<number>>;
};

export default function ProductImages({
    photos,
    setPhotos,
    uploadingCount,
    setUploadingCount,
}: Props) {
    const [errors, setErrors] = useState<string[]>([]);
    const [dragging, setDragging] = useState(false);

    async function handleFiles(fileList: FileList | null) {
        if (!fileList || fileList.length === 0) return;
        const files = Array.from(fileList); // copy now, the input gets reset right after

        const room = MAX_PHOTOS - photos.length - uploadingCount;
        const accepted: File[] = [];
        const problems: string[] = [];

        for (const file of files) {
            const problem = validateImageFile(file);
            if (problem) problems.push(`${file.name}: ${problem}`);
            else if (accepted.length < room) accepted.push(file);
            else
                problems.push(
                    `${file.name}: you can add up to ${MAX_PHOTOS} photos.`,
                );
        }

        setErrors(problems);
        if (accepted.length === 0) return;

        setUploadingCount((c) => c + accepted.length);
        await Promise.all(
            accepted.map(async (file) => {
                try {
                    const url = await uploadImage(file);
                    setPhotos((prev) => [...prev, url]);
                } catch {
                    setErrors((prev) => [
                        ...prev,
                        `${file.name}: upload failed, please try again.`,
                    ]);
                } finally {
                    setUploadingCount((c) => c - 1);
                }
            }),
        );
    }

    function makeMain(url: string) {
        setPhotos((prev) => [url, ...prev.filter((p) => p !== url)]);
    }

    const atLimit = photos.length + uploadingCount >= MAX_PHOTOS;

    return (
        <div className="flex flex-col gap-3">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {photos.map((url, i) => (
                    <div
                        key={url}
                        className="relative aspect-square overflow-hidden rounded-xl bg-surface-container"
                    >
                        <Image
                            src={url}
                            alt={`Product photo ${i + 1}`}
                            fill
                            sizes="(min-width: 640px) 20vw, 45vw"
                            className="object-cover"
                        />

                        {i === 0 ? (
                            <span className="absolute left-2 top-2 rounded-full bg-secondary-container px-2 py-0.5 text-label-md text-on-secondary-fixed">
                                Main
                            </span>
                        ) : (
                            <button
                                type="button"
                                onClick={() => makeMain(url)}
                                className="absolute bottom-2 left-2 inline-flex items-center gap-1 rounded-full bg-marble/90 px-2 py-1 text-label-md text-on-surface shadow-sm hover:bg-marble"
                            >
                                <Star className="size-3" aria-hidden="true" />
                                Set as main
                            </button>
                        )}

                        <button
                            type="button"
                            aria-label={`Remove photo ${i + 1}`}
                            onClick={() =>
                                setPhotos((prev) =>
                                    prev.filter((p) => p !== url),
                                )
                            }
                            className="absolute right-2 top-2 grid size-8 place-items-center rounded-full bg-primary-container text-on-primary shadow-sm transition-opacity hover:opacity-90"
                        >
                            <X className="size-4" aria-hidden="true" />
                        </button>
                    </div>
                ))}

                {Array.from({ length: uploadingCount }).map((_, i) => (
                    <div
                        key={`uploading-${i}`}
                        role="status"
                        aria-label="Uploading photo"
                        className="grid aspect-square place-items-center rounded-xl bg-surface-container-low"
                    >
                        <LoaderCircle
                            className="size-6 animate-spin text-secondary"
                            aria-hidden="true"
                        />
                    </div>
                ))}

                {!atLimit && (
                    <label
                        onDragOver={(e) => {
                            e.preventDefault();
                            setDragging(true);
                        }}
                        onDragLeave={() => setDragging(false)}
                        onDrop={(e) => {
                            e.preventDefault();
                            setDragging(false);
                            void handleFiles(e.dataTransfer.files);
                        }}
                        className={`col-span-2 flex min-h-32 cursor-pointer flex-col items-center justify-center gap-1.5 rounded-xl px-4 text-center transition-colors focus-within:ring-2 focus-within:ring-secondary ${
                            dragging
                                ? "bg-surface-container-high"
                                : "bg-surface-container-low hover:bg-surface-container"
                        }`}
                    >
                        <ImagePlus
                            className="size-6 text-secondary"
                            aria-hidden="true"
                        />
                        <span className="text-label-md text-on-surface">
                            Tap to upload or drag and drop
                        </span>
                        <span className="text-label-md text-on-surface-variant">
                            JPG, PNG or WEBP, up to 10 MB each
                        </span>
                        <input
                            type="file"
                            multiple
                            accept="image/jpeg,image/png,image/webp"
                            className="sr-only"
                            onChange={(e) => {
                                const input = e.currentTarget;
                                void handleFiles(input.files);
                                input.value = "";
                            }}
                        />
                    </label>
                )}
            </div>

            {errors.length > 0 && (
                <ul
                    role="alert"
                    className="flex flex-col gap-1 text-label-md text-error"
                >
                    {errors.map((message, i) => (
                        <li key={i}>{message}</li>
                    ))}
                </ul>
            )}
        </div>
    );
}
