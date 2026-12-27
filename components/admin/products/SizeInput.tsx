// components/admin/products/SizeInput.tsx
"use client";

import { fieldClass } from "@/components/admin/styles";
import { Plus, X } from "lucide-react";
import { type KeyboardEvent, useState } from "react";

const PRESETS = ["12 inch", "18 inch", "24 inch", "36 inch", "48 inch"];
const MAX_SIZES = 12;

type Props = { sizes: string[]; onChange: (sizes: string[]) => void };

export default function SizeInput({ sizes, onChange }: Props) {
    const [draft, setDraft] = useState("");

    function add(raw: string) {
        const value = raw.trim().replace(/\s+/g, " ");
        if (!value || value.length > 30 || sizes.length >= MAX_SIZES) return;
        if (sizes.some((s) => s.toLowerCase() === value.toLowerCase())) return;
        onChange([...sizes, value]);
    }

    function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
        if (e.key !== "Enter") return;
        e.preventDefault(); // don't submit the whole form
        add(draft);
        setDraft("");
    }

    const remainingPresets = PRESETS.filter((p) => !sizes.includes(p));

    return (
        <div className="flex flex-col gap-3">
            {sizes.length > 0 && (
                <ul className="flex flex-wrap gap-2">
                    {sizes.map((size) => (
                        <li
                            key={size}
                            className="inline-flex items-center gap-1 rounded-lg bg-primary-container py-1.5 pl-3 pr-1.5 text-label-md text-on-primary"
                        >
                            {size}
                            <button
                                type="button"
                                aria-label={`Remove ${size}`}
                                onClick={() =>
                                    onChange(sizes.filter((s) => s !== size))
                                }
                                className="grid size-6 place-items-center rounded hover:bg-white/10"
                            >
                                <X className="size-3.5" aria-hidden="true" />
                            </button>
                        </li>
                    ))}
                </ul>
            )}

            {remainingPresets.length > 0 && (
                <div className="flex flex-wrap gap-2">
                    {remainingPresets.map((preset) => (
                        <button
                            key={preset}
                            type="button"
                            onClick={() => add(preset)}
                            className="inline-flex items-center gap-1 rounded-lg bg-surface-container-low px-3 py-1.5 text-label-md text-on-surface-variant transition-colors hover:bg-surface-container-high hover:text-on-surface"
                        >
                            <Plus className="size-3.5" aria-hidden="true" />
                            {preset}
                        </button>
                    ))}
                </div>
            )}

            <div className="flex gap-2">
                <input
                    type="text"
                    value={draft}
                    maxLength={30}
                    onChange={(e) => setDraft(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder='Custom size, e.g. 30 inch or "Made to order"'
                    aria-label="Add a custom size"
                    className={fieldClass}
                />
                <button
                    type="button"
                    onClick={() => {
                        add(draft);
                        setDraft("");
                    }}
                    className="shrink-0 rounded-lg bg-surface-container-high px-4 text-label-md text-on-surface transition-colors hover:bg-surface-container-highest"
                >
                    Add
                </button>
            </div>
        </div>
    );
}
