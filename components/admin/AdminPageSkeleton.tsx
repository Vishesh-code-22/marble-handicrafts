// components/admin/AdminPageSkeleton.tsx
export default function AdminPageSkeleton() {
    return (
        <div
            role="status"
            aria-label="Loading"
            className="flex flex-col gap-space-md"
        >
            <div className="flex flex-col gap-2">
                <div className="h-4 w-40 animate-pulse rounded bg-surface-container-high" />
                <div className="h-10 w-64 max-w-full animate-pulse rounded bg-surface-container-high" />
            </div>
            <div className="h-96 animate-pulse rounded-xl bg-surface-container-high" />
        </div>
    );
}
