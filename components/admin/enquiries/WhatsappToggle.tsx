// components/admin/enquiries/WhatsappToggle.tsx
"use client";

import { readErrorMessage } from "@/lib/utils/readErrorMessage";
import { type ChangeEvent, useState } from "react";

type Props = { id: string; initial: boolean; showLabel?: boolean };

export default function WhatsappToggle({
    id,
    initial,
    showLabel = false,
}: Props) {
    const [checked, setChecked] = useState(initial);
    const [error, setError] = useState<string | null>(null);

    async function handleChange(e: ChangeEvent<HTMLInputElement>) {
        const next = e.target.checked;
        setChecked(next); // optimistic
        setError(null);

        try {
            const res = await fetch(`/api/admin/enquiries/${id}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ onWhatsapp: next }),
            });
            if (!res.ok) {
                setChecked(!next);
                setError(await readErrorMessage(res));
            }
        } catch {
            setChecked(!next);
            setError("Network error");
        }
    }

    return (
        <div className="inline-flex flex-col items-end gap-1">
            <label className="inline-flex cursor-pointer items-center gap-2">
                <input
                    type="checkbox"
                    checked={checked}
                    onChange={handleChange}
                    aria-label="Mark as contacted on WhatsApp"
                    className="size-5 cursor-pointer rounded accent-primary"
                />
                {showLabel && (
                    <span className="text-label-md text-on-surface-variant">
                        On WhatsApp
                    </span>
                )}
            </label>
            {error && (
                <span role="alert" className="text-label-md text-error">
                    {error}
                </span>
            )}
        </div>
    );
}
