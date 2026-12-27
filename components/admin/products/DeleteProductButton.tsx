// components/admin/products/DeleteProductButton.tsx
"use client";

import { readErrorMessage } from "@/lib/utils/readErrorMessage";
import { TriangleAlert } from "lucide-react";
import { useRouter } from "next/navigation";
import { type ReactNode, useRef, useState } from "react";

type Props = {
    id: string;
    name: string;
    redirectTo?: string; // where to go after deleting (used by the edit page)
    triggerClassName?: string;
    children: ReactNode;
};

export default function DeleteProductButton({
    id,
    name,
    redirectTo,
    triggerClassName,
    children,
}: Props) {
    const router = useRouter();
    const dialogRef = useRef<HTMLDialogElement>(null);
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState<string | null>(null);

    function openDialog() {
        setError(null);
        dialogRef.current?.showModal();
    }

    async function confirmDelete() {
        setBusy(true);
        setError(null);
        try {
            const res = await fetch(`/api/admin/products/${id}`, {
                method: "DELETE",
            });
            if (!res.ok) {
                setError(await readErrorMessage(res));
                return;
            }
            dialogRef.current?.close();
            if (redirectTo) router.replace(redirectTo);
            router.refresh();
        } catch {
            setError("Could not reach the server. Please try again.");
        } finally {
            setBusy(false);
        }
    }

    return (
        <>
            <button
                type="button"
                onClick={openDialog}
                className={triggerClassName}
            >
                {children}
            </button>

            <dialog
                ref={dialogRef}
                onCancel={(e) => busy && e.preventDefault()}
                aria-labelledby={`delete-title-${id}`}
                className="m-auto w-[calc(100%-2rem)] max-w-md rounded-xl bg-surface-container-lowest p-space-md text-on-surface shadow-lg backdrop:bg-primary/40 backdrop:backdrop-blur-sm"
            >
                <div className="flex items-start gap-3">
                    <div className="grid size-10 shrink-0 place-items-center rounded-full bg-error-container text-on-error-container">
                        <TriangleAlert className="size-5" aria-hidden="true" />
                    </div>
                    <div className="flex min-w-0 flex-col gap-1">
                        <h3
                            id={`delete-title-${id}`}
                            className="text-headline-sm"
                        >
                            Delete Product
                        </h3>
                        <p className="text-body-md text-on-surface-variant">
                            Delete{" "}
                            <strong className="break-words">{name}</strong>?
                            This permanently removes it from the catalog and
                            cannot be undone.
                        </p>
                    </div>
                </div>

                {error && (
                    <p
                        role="alert"
                        className="mt-3 rounded-lg bg-error-container p-space-xs text-body-md text-on-error-container"
                    >
                        {error}
                    </p>
                )}

                <div className="mt-space-md flex items-center justify-end gap-3">
                    <button
                        type="button"
                        onClick={() => dialogRef.current?.close()}
                        disabled={busy}
                        className="rounded-lg bg-surface-container px-4 py-2 text-label-md text-on-surface transition-colors hover:bg-surface-container-high disabled:opacity-60"
                    >
                        Cancel
                    </button>
                    <button
                        type="button"
                        onClick={confirmDelete}
                        disabled={busy}
                        className="rounded-lg bg-error px-4 py-2 text-label-md text-on-error transition-opacity hover:opacity-90 disabled:opacity-60"
                    >
                        {busy ? "Deleting..." : "Delete Product"}
                    </button>
                </div>
            </dialog>
        </>
    );
}
