// components/admin/Pagination.tsx
import { buildHref } from "@/lib/admin/pagination";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";

type PaginationProps = {
    basePath: string;
    page: number;
    totalPages: number;
    total: number;
    pageSize: number;
    params?: Record<string, string | undefined>;
};

const buttonClass =
    "inline-flex items-center gap-1 rounded-lg bg-surface-container-low px-3 py-2 text-label-md text-on-surface transition-colors";

export default function Pagination({
    basePath,
    page,
    totalPages,
    total,
    pageSize,
    params = {},
}: PaginationProps) {
    if (total === 0) return null;

    const from = (page - 1) * pageSize + 1;
    const to = Math.min(page * pageSize, total);
    const hrefFor = (p: number) =>
        buildHref(basePath, { ...params, page: p > 1 ? p : undefined });

    return (
        <nav
            aria-label="Pagination"
            className="flex flex-col items-center justify-between gap-space-sm pt-space-md sm:flex-row"
        >
            <p className="text-label-md text-on-surface-variant">
                Showing {from}–{to} of {total}
            </p>

            {totalPages > 1 && (
                <div className="flex items-center gap-2">
                    {page > 1 ? (
                        <Link
                            href={hrefFor(page - 1)}
                            className={`${buttonClass} hover:bg-surface-container-high`}
                        >
                            <ChevronLeft
                                className="size-4"
                                aria-hidden="true"
                            />
                            Previous
                        </Link>
                    ) : (
                        <span
                            aria-disabled="true"
                            className={`${buttonClass} opacity-40`}
                        >
                            <ChevronLeft
                                className="size-4"
                                aria-hidden="true"
                            />
                            Previous
                        </span>
                    )}

                    <span className="px-2 text-label-md text-on-surface-variant">
                        Page {page} of {totalPages}
                    </span>

                    {page < totalPages ? (
                        <Link
                            href={hrefFor(page + 1)}
                            className={`${buttonClass} hover:bg-surface-container-high`}
                        >
                            Next
                            <ChevronRight
                                className="size-4"
                                aria-hidden="true"
                            />
                        </Link>
                    ) : (
                        <span
                            aria-disabled="true"
                            className={`${buttonClass} opacity-40`}
                        >
                            Next
                            <ChevronRight
                                className="size-4"
                                aria-hidden="true"
                            />
                        </span>
                    )}
                </div>
            )}
        </nav>
    );
}
