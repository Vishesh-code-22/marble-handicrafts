// lib/admin/pagination.ts
export const PAGE_SIZE = 10;

export function parsePage(value: string | undefined): number {
    const n = Number.parseInt(value ?? "", 10);
    return Number.isSafeInteger(n) && n > 0 ? n : 1;
}

export function getTotalPages(total: number): number {
    return Math.max(1, Math.ceil(total / PAGE_SIZE));
}

export function buildHref(
    basePath: string,
    params: Record<string, string | number | undefined>,
) {
    const search = new URLSearchParams();
    for (const [key, value] of Object.entries(params)) {
        if (value !== undefined && value !== "") search.set(key, String(value));
    }
    const qs = search.toString();
    return qs ? `${basePath}?${qs}` : basePath;
}
