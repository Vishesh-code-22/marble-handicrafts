// components/admin/CopyButton.tsx
"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";

export default function CopyButton({
    value,
    label,
}: {
    value: string;
    label: string;
}) {
    const [copied, setCopied] = useState(false);

    async function copy() {
        try {
            await navigator.clipboard.writeText(value);
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
        } catch {
            // clipboard blocked (e.g. insecure context), nothing useful to do
        }
    }

    return (
        <button
            type="button"
            onClick={copy}
            title={copied ? "Copied" : label}
            aria-label={copied ? "Copied" : label}
            className="grid size-8 shrink-0 place-items-center rounded text-on-surface-variant transition-colors hover:bg-surface-container-high hover:text-on-surface"
        >
            {copied ? (
                <Check className="size-4 text-secondary" aria-hidden="true" />
            ) : (
                <Copy className="size-4" aria-hidden="true" />
            )}
        </button>
    );
}
